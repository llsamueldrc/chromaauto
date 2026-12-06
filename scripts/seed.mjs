import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import pg from "pg";

const { Client } = pg;

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("Falta DATABASE_URL. Copia .env.example a .env.local.");
  process.exit(1);
}

const ordenes = JSON.parse(
  await readFile(new URL("../data/ordenes-demo.json", import.meta.url), "utf8"),
);

const client = new Client({ connectionString });
await client.connect();
try {
  for (const orden of ordenes) {
    await client.query(
      `INSERT INTO orders (id, codigo, placa, vehiculo, etapa, ingreso, entrega_estimada, servicios, tecnico)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (codigo) DO UPDATE SET
         placa = EXCLUDED.placa,
         vehiculo = EXCLUDED.vehiculo,
         etapa = EXCLUDED.etapa,
         ingreso = EXCLUDED.ingreso,
         entrega_estimada = EXCLUDED.entrega_estimada,
         servicios = EXCLUDED.servicios,
         tecnico = EXCLUDED.tecnico,
         actualizado = now()`,
      [
        randomUUID(),
        orden.codigo,
        orden.placa,
        orden.vehiculo,
        orden.etapa,
        orden.ingreso,
        orden.entregaEstimada,
        orden.servicios,
        orden.tecnico,
      ],
    );
  }
  console.log(`Sembradas ${ordenes.length} órdenes de demostración.`);
} finally {
  await client.end();
}
