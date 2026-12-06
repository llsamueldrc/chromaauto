import { randomBytes, randomUUID, scrypt } from "node:crypto";
import { createInterface } from "node:readline";
import pg from "pg";

const { Client } = pg;

const N = 16384;
const R = 8;
const P = 1;
const KEYLEN = 64;

function derivar(password, salt, keylen, opciones) {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keylen, opciones, (error, clave) => {
      if (error) reject(error);
      else resolve(clave);
    });
  });
}

async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = await derivar(password, salt, KEYLEN, { N, r: R, p: P });
  return `scrypt$${N}$${R}$${P}$${salt}$${hash.toString("hex")}`;
}

function pregunta(texto) {
  return new Promise((resolve) => {
    const rl = createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    rl.question(texto, (respuesta) => {
      rl.close();
      resolve(respuesta);
    });
  });
}

function preguntaOculta(texto) {
  return new Promise((resolve) => {
    const rl = createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    });
    const escribirOriginal = rl._writeToOutput.bind(rl);
    rl._writeToOutput = (valor) => {
      if (valor.includes(texto)) escribirOriginal(valor);
    };
    rl.question(texto, (respuesta) => {
      rl.close();
      process.stdout.write("\n");
      resolve(respuesta);
    });
  });
}

function passwordFuerte(password) {
  return (
    password.length >= 12 &&
    password.length <= 200 &&
    /[a-z]/.test(password) &&
    /[A-Z]/.test(password) &&
    /\d/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("Falta DATABASE_URL. Copia .env.example a .env.local.");
    process.exit(1);
  }

  const email = (
    process.env.ADMIN_EMAIL || (await pregunta("Correo del administrador: "))
  )
    .trim()
    .toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    console.error("El correo no es válido.");
    process.exit(1);
  }

  const nombre =
    (process.env.ADMIN_NOMBRE || (await pregunta("Nombre del administrador: ")))
      .trim() || "Administrador";

  const password =
    process.env.ADMIN_PASSWORD ||
    (await preguntaOculta(
      "Contraseña (mín. 12, mayúscula, minúscula, número y símbolo): ",
    ));

  if (!passwordFuerte(password)) {
    console.error(
      "Contraseña débil: usa al menos 12 caracteres con mayúscula, minúscula, número y símbolo.",
    );
    process.exit(1);
  }

  const hash = await hashPassword(password);
  const client = new Client({ connectionString });
  await client.connect();

  try {
    await client.query(
      `INSERT INTO users (id, email, password_hash, role, nombre, activo)
       VALUES ($1, $2, $3, 'admin', $4, TRUE)
       ON CONFLICT (email) DO UPDATE SET
         password_hash = EXCLUDED.password_hash,
         role = 'admin',
         nombre = EXCLUDED.nombre,
         activo = TRUE`,
      [randomUUID(), email, hash, nombre],
    );
    console.log(`Administrador ${email} creado o actualizado.`);
  } catch (error) {
    if (error?.code === "42P01") {
      console.error("La tabla users no existe. Ejecuta primero: npm run db:migrate");
    }
    throw error;
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
