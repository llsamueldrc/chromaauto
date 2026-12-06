import { readFile } from "node:fs/promises";
import pg from "pg";

const { Client } = pg;

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("Falta DATABASE_URL. Copia .env.example a .env.local.");
  process.exit(1);
}

const sql = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");
const client = new Client({ connectionString });

await client.connect();
try {
  await client.query(sql);
  console.log("Esquema aplicado correctamente.");
} finally {
  await client.end();
}
