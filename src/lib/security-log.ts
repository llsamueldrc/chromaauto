import { consultar, consultarUno } from "./db";
import { DEMO_MODE } from "./demo-config";
import * as demo from "./demo-store";

export type NivelSeguridad = "info" | "warning" | "critical";

export interface EventoSeguridad {
  tipo: string;
  nivel?: NivelSeguridad;
  ip?: string;
  ruta?: string;
  usuario?: string;
  detalle?: Record<string, unknown>;
}

const CLAVES_SENSIBLES = /pass|token|secret|authorization|cookie|session/i;

function redactar(valor: unknown): unknown {
  if (Array.isArray(valor)) return valor.map(redactar);
  if (valor && typeof valor === "object") {
    return Object.fromEntries(
      Object.entries(valor as Record<string, unknown>).map(([clave, item]) => [
        clave,
        CLAVES_SENSIBLES.test(clave) ? "[redactado]" : redactar(item),
      ]),
    );
  }
  return valor;
}

export async function registrarEvento(
  evento: EventoSeguridad,
): Promise<void> {
  const registro = {
    nivel: evento.nivel ?? "info",
    tipo: evento.tipo,
    ip: evento.ip,
    ruta: evento.ruta,
    usuario: evento.usuario,
    detalle: evento.detalle ? redactar(evento.detalle) : undefined,
  };

  if (process.env.NODE_ENV !== "production") {
    console.warn(`[seguridad] ${JSON.stringify(registro)}`);
  }

  if (DEMO_MODE) {
    demo.registrarEvento(registro);
    return;
  }

  try {
    await consultar(
      `INSERT INTO security_events (nivel, tipo, ip, ruta, usuario, detalle)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        registro.nivel,
        registro.tipo,
        registro.ip ?? null,
        registro.ruta ?? null,
        registro.usuario ?? null,
        registro.detalle ? JSON.stringify(registro.detalle) : null,
      ],
    );
  } catch (error) {
    console.error("[seguridad] no se pudo persistir el evento", error);
  }
}

export async function contarEventos(
  tipo: string,
  ip: string,
  minutos: number,
): Promise<number> {
  if (DEMO_MODE) return demo.contarEventos(tipo, ip, minutos);

  const fila = await consultarUno<{ total: number }>(
    `SELECT count(*)::int AS total
     FROM security_events
     WHERE tipo = $1 AND ip = $2 AND ts > now() - make_interval(mins => $3)`,
    [tipo, ip, minutos],
  );
  return fila?.total ?? 0;
}
