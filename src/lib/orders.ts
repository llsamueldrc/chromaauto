import { randomUUID } from "node:crypto";
import { consultar, consultarUno } from "./db";
import { DEMO_MODE } from "./demo-config";
import * as demo from "./demo-store";
import { generarCodigoOrden } from "./tracking";
import type {
  EstadoOrden,
  EventoSeguridadAdmin,
  LeadAdmin,
  OrdenAdmin,
  OrdenPublica,
} from "./types";
import type { LeadValidado, OrdenActualizada, OrdenNueva } from "./validation";

interface OrdenRow {
  id: string;
  codigo: string;
  placa: string;
  vehiculo: string;
  etapa: number;
  ingreso: string;
  entrega_estimada: string;
  servicios: string[];
  tecnico: string;
  actualizado: string;
}

interface OrdenPublicaRow {
  codigo: string;
  placa: string;
  vehiculo: string;
  etapa: number;
  ingreso: string;
  entrega_estimada: string;
  servicios: string[];
}

interface LeadRow {
  id: string;
  nombre: string;
  telefono: string;
  correo: string | null;
  sede: string;
  vehiculo: string | null;
  mensaje: string;
  creado: string;
  atendido: boolean;
}

interface EventoRow {
  id: string;
  ts: string;
  nivel: string;
  tipo: string;
  ip: string | null;
  ruta: string | null;
  usuario: string | null;
  detalle: unknown;
}

const CAMPOS_ORDEN = `id, codigo, placa, vehiculo, etapa,
  ingreso::text AS ingreso,
  entrega_estimada::text AS entrega_estimada,
  servicios, tecnico,
  to_char(actualizado AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI') AS actualizado`;

function mapearOrden(fila: OrdenRow): OrdenAdmin {
  return {
    id: fila.id,
    codigo: fila.codigo,
    placa: fila.placa,
    vehiculo: fila.vehiculo,
    etapa: fila.etapa as EstadoOrden,
    ingreso: fila.ingreso,
    entregaEstimada: fila.entrega_estimada,
    servicios: fila.servicios,
    tecnico: fila.tecnico,
    actualizado: fila.actualizado,
  };
}

export async function listarOrdenes(filtros: {
  etapa?: number;
  busqueda?: string;
}): Promise<OrdenAdmin[]> {
  if (DEMO_MODE) return demo.listarOrdenes(filtros);

  const etapa = filtros.etapa ?? null;
  const busqueda = filtros.busqueda?.trim() || null;

  const filas = await consultar<OrdenRow>(
    `SELECT ${CAMPOS_ORDEN}
     FROM orders
     WHERE ($1::smallint IS NULL OR etapa = $1)
       AND (
         $2::text IS NULL
         OR placa ILIKE '%' || $2 || '%'
         OR codigo ILIKE '%' || $2 || '%'
         OR vehiculo ILIKE '%' || $2 || '%'
       )
     ORDER BY actualizado DESC
     LIMIT 100`,
    [etapa, busqueda],
  );

  return filas.map(mapearOrden);
}

export async function obtenerOrden(id: string): Promise<OrdenAdmin | null> {
  if (DEMO_MODE) return demo.obtenerOrden(id);

  const fila = await consultarUno<OrdenRow>(
    `SELECT ${CAMPOS_ORDEN} FROM orders WHERE id = $1 LIMIT 1`,
    [id],
  );
  return fila ? mapearOrden(fila) : null;
}

export async function buscarOrdenPublica(
  placa: string,
  codigo: string,
): Promise<OrdenPublica | null> {
  if (DEMO_MODE) return demo.buscarOrdenPublica(placa, codigo);

  const fila = await consultarUno<OrdenPublicaRow>(
    `SELECT codigo, placa, vehiculo, etapa,
       ingreso::text AS ingreso,
       entrega_estimada::text AS entrega_estimada,
       servicios
     FROM orders
     WHERE placa = $1 AND codigo = $2
     LIMIT 1`,
    [placa, codigo],
  );

  if (!fila) return null;

  return {
    codigo: fila.codigo,
    placa: fila.placa,
    vehiculo: fila.vehiculo,
    etapa: fila.etapa as EstadoOrden,
    ingreso: fila.ingreso,
    entregaEstimada: fila.entrega_estimada,
    servicios: fila.servicios,
  };
}

export async function crearOrden(datos: OrdenNueva): Promise<OrdenAdmin> {
  if (DEMO_MODE) return demo.crearOrden(datos);

  for (let intento = 0; intento < 5; intento += 1) {
    const codigo = generarCodigoOrden();
    try {
      const fila = await consultarUno<OrdenRow>(
        `INSERT INTO orders
           (id, codigo, placa, vehiculo, etapa, ingreso, entrega_estimada, servicios, tecnico)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         RETURNING ${CAMPOS_ORDEN}`,
        [
          randomUUID(),
          codigo,
          datos.placa,
          datos.vehiculo,
          datos.etapa,
          datos.ingreso,
          datos.entregaEstimada,
          datos.servicios,
          datos.tecnico,
        ],
      );
      if (fila) return mapearOrden(fila);
    } catch (error) {
      if ((error as { code?: string }).code === "23505") continue;
      throw error;
    }
  }

  throw new Error("No se pudo generar un código de orden único.");
}

export async function actualizarOrden(
  id: string,
  cambios: OrdenActualizada,
): Promise<OrdenAdmin | null> {
  if (DEMO_MODE) return demo.actualizarOrden(id, cambios);

  const campos: string[] = [];
  const valores: unknown[] = [];

  const agregar = (columna: string, valor: unknown) => {
    valores.push(valor);
    campos.push(`${columna} = $${valores.length}`);
  };

  if (cambios.etapa !== undefined) agregar("etapa", cambios.etapa);
  if (cambios.tecnico !== undefined) agregar("tecnico", cambios.tecnico);
  if (cambios.entregaEstimada !== undefined) {
    agregar("entrega_estimada", cambios.entregaEstimada);
  }
  if (cambios.servicios !== undefined) agregar("servicios", cambios.servicios);

  if (campos.length === 0) return obtenerOrden(id);

  campos.push("actualizado = now()");
  valores.push(id);

  const fila = await consultarUno<OrdenRow>(
    `UPDATE orders
     SET ${campos.join(", ")}
     WHERE id = $${valores.length}
     RETURNING ${CAMPOS_ORDEN}`,
    valores,
  );

  return fila ? mapearOrden(fila) : null;
}

export async function crearLead(
  datos: LeadValidado,
  ip: string,
): Promise<void> {
  if (DEMO_MODE) {
    demo.crearLead(datos, ip);
    return;
  }

  await consultar(
    `INSERT INTO leads
       (id, nombre, telefono, correo, sede, vehiculo, mensaje, ip)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      randomUUID(),
      datos.nombre,
      datos.telefono,
      datos.correo ?? null,
      datos.sede,
      datos.vehiculo ?? null,
      datos.mensaje,
      ip,
    ],
  );
}

export async function contarResumen(): Promise<{
  total: number;
  enProceso: number;
  entregadas: number;
  leadsHoy: number;
}> {
  if (DEMO_MODE) return demo.contarResumen();

  const fila = await consultarUno<{
    total: number;
    en_proceso: number;
    entregadas: number;
    leads_hoy: number;
  }>(
    `SELECT
       (SELECT count(*)::int FROM orders) AS total,
       (SELECT count(*)::int FROM orders WHERE etapa < 5) AS en_proceso,
       (SELECT count(*)::int FROM orders WHERE etapa = 5) AS entregadas,
       (SELECT count(*)::int FROM leads
        WHERE creado > now() - interval '1 day') AS leads_hoy`,
  );

  return {
    total: fila?.total ?? 0,
    enProceso: fila?.en_proceso ?? 0,
    entregadas: fila?.entregadas ?? 0,
    leadsHoy: fila?.leads_hoy ?? 0,
  };
}

export async function listarLeads(): Promise<LeadAdmin[]> {
  if (DEMO_MODE) return demo.listarLeads();

  const filas = await consultar<LeadRow>(
    `SELECT id, nombre, telefono, correo, sede, vehiculo, mensaje,
       to_char(creado AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI') AS creado,
       atendido
     FROM leads
     ORDER BY creado DESC
     LIMIT 200`,
  );

  return filas.map((fila) => ({
    ...fila,
    correo: fila.correo ?? undefined,
    vehiculo: fila.vehiculo ?? undefined,
  }));
}

export async function marcarLeadAtendido(
  id: string,
  atendido: boolean,
): Promise<void> {
  if (DEMO_MODE) {
    demo.marcarLeadAtendido(id, atendido);
    return;
  }

  await consultar(`UPDATE leads SET atendido = $2 WHERE id = $1`, [
    id,
    atendido,
  ]);
}

export async function listarEventos(): Promise<EventoSeguridadAdmin[]> {
  if (DEMO_MODE) return demo.listarEventos();

  const filas = await consultar<EventoRow>(
    `SELECT id::text AS id,
       to_char(ts AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI:SS') AS ts,
       nivel, tipo, ip, ruta, usuario, detalle
     FROM security_events
     ORDER BY ts DESC
     LIMIT 200`,
  );

  return filas.map((fila) => ({
    ...fila,
    ip: fila.ip ?? undefined,
    ruta: fila.ruta ?? undefined,
    usuario: fila.usuario ?? undefined,
  }));
}
