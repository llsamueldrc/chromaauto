import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const N = 16384;
const R = 8;
const P = 1;
const KEYLEN = 64;

interface ParametrosScrypt {
  N: number;
  r: number;
  p: number;
}

function derivar(
  password: string,
  salt: string,
  keylen: number,
  opciones: ParametrosScrypt,
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keylen, opciones, (error, clave) => {
      if (error) reject(error);
      else resolve(clave);
    });
  });
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const hash = await derivar(password, salt, KEYLEN, { N, r: R, p: P });
  return `scrypt$${N}$${R}$${P}$${salt}$${hash.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  almacenado: string,
): Promise<boolean> {
  const partes = almacenado.split("$");
  if (partes.length !== 6 || partes[0] !== "scrypt") return false;

  const [, nTexto, rTexto, pTexto, salt, hashHex] = partes;
  const n = Number(nTexto);
  const r = Number(rTexto);
  const p = Number(pTexto);

  if (!Number.isInteger(n) || !Number.isInteger(r) || !Number.isInteger(p)) {
    return false;
  }
  if (n < 2 || n > 1_048_576 || r < 1 || r > 32 || p < 1 || p > 16) {
    return false;
  }
  if (!/^[0-9a-f]+$/i.test(hashHex) || hashHex.length % 2 !== 0) {
    return false;
  }

  const esperado = Buffer.from(hashHex, "hex");
  if (esperado.length === 0) return false;

  try {
    const calculado = await derivar(password, salt, esperado.length, {
      N: n,
      r,
      p,
    });
    return (
      esperado.length === calculado.length &&
      timingSafeEqual(esperado, calculado)
    );
  } catch {
    return false;
  }
}
