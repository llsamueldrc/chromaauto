import { Pool, type QueryResultRow } from "pg";

const globalParaDb = globalThis as unknown as { chromaPool?: Pool };

export function getPool(): Pool {
  if (!globalParaDb.chromaPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("Falta la variable de entorno DATABASE_URL.");
    }
    globalParaDb.chromaPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      allowExitOnIdle: true,
    });
  }
  return globalParaDb.chromaPool;
}

export async function consultar<T extends QueryResultRow>(
  texto: string,
  parametros: unknown[] = [],
): Promise<T[]> {
  const resultado = await getPool().query<T>(texto, parametros);
  return resultado.rows;
}

export async function consultarUno<T extends QueryResultRow>(
  texto: string,
  parametros: unknown[] = [],
): Promise<T | null> {
  const filas = await consultar<T>(texto, parametros);
  return filas[0] ?? null;
}
