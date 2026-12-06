import { consultar, consultarUno } from "./db";
import { DEMO_MODE } from "./demo-config";
import * as demo from "./demo-store";

export interface HeaderLike {
  get(nombre: string): string | null;
}

export interface RateLimitOptions {
  limit: number;
  windowMs: number;
  scope?: string;
}

export interface RateLimitResult {
  limited: boolean;
  remaining: number;
  retryAfter: number;
  resetAt: number;
}

interface FilaRateLimit {
  contador: number;
  ventana: Date;
}

export function ipDe(headers: HeaderLike): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "desconocida";
  return headers.get("x-real-ip") ?? "desconocida";
}

export async function limitar(
  clave: string,
  opciones: RateLimitOptions,
): Promise<RateLimitResult> {
  const { limit, windowMs } = opciones;

  if (DEMO_MODE) {
    const { contador, resetAt } = demo.limitarRateLimit(clave, windowMs);
    const retryAfter = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
    return {
      limited: contador > limit,
      remaining: Math.max(0, limit - contador),
      retryAfter: contador > limit ? retryAfter : 0,
      resetAt,
    };
  }

  const segundos = Math.max(1, Math.ceil(windowMs / 1000));

  if (Math.random() < 0.01) {
    await consultar(
      `DELETE FROM rate_limits WHERE ventana < now() - interval '1 day'`,
    ).catch(() => undefined);
  }

  const fila = await consultarUno<FilaRateLimit>(
    `INSERT INTO rate_limits (clave, ventana, contador)
     VALUES (
       $1,
       to_timestamp(
         (floor(extract(epoch from now()) / $2::numeric) * $2::numeric)::double precision
       )::timestamptz,
       1
     )
     ON CONFLICT (clave, ventana)
     DO UPDATE SET contador = rate_limits.contador + 1
     RETURNING contador, ventana`,
    [clave, segundos],
  );

  const contador = fila?.contador ?? 1;
  const resetAt = fila
    ? fila.ventana.getTime() + windowMs
    : Date.now() + windowMs;
  const retryAfter = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));

  return {
    limited: contador > limit,
    remaining: Math.max(0, limit - contador),
    retryAfter: contador > limit ? retryAfter : 0,
    resetAt,
  };
}

export async function limitarPorIp(
  headers: HeaderLike,
  opciones: RateLimitOptions,
): Promise<RateLimitResult> {
  const scope = opciones.scope ?? "global";
  return limitar(`${scope}:${ipDe(headers)}`, opciones);
}

export async function resetRateLimit(clave: string): Promise<void> {
  if (DEMO_MODE) {
    demo.resetRateLimit(clave);
    return;
  }
  await consultar(`DELETE FROM rate_limits WHERE clave = $1`, [clave]);
}
