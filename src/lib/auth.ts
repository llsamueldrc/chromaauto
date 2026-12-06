import {
  createHash,
  createHmac,
  randomBytes,
  randomUUID,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { consultar, consultarUno } from "./db";
import { DEMO_ADMIN, DEMO_MODE, DEMO_SECRET } from "./demo-config";
import { hashPassword, verifyPassword } from "./password";
import { registrarEvento } from "./security-log";
import { SESSION_COOKIE, SESSION_DURATION_DAYS } from "./auth-constants";
import type { Rol, UsuarioSesion } from "./types";

interface UsuarioRow {
  id: string;
  email: string;
  nombre: string;
  role: Rol;
}

interface UsuarioAuthRow extends UsuarioRow {
  password_hash: string;
  activo: boolean;
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function igualSeguro(a: string, b: string): boolean {
  const primero = Buffer.from(a);
  const segundo = Buffer.from(b);
  if (primero.length !== segundo.length) return false;
  return timingSafeEqual(primero, segundo);
}

function firmarDemo(payload: string): string {
  return createHmac("sha256", DEMO_SECRET).update(payload).digest("base64url");
}

function crearTokenDemo(expira: Date): string {
  const payload = `${DEMO_ADMIN.id}.${expira.getTime()}`;
  return `${Buffer.from(payload).toString("base64url")}.${firmarDemo(payload)}`;
}

function tokenDemoValido(token: string): boolean {
  const [codificado, firma] = token.split(".");
  if (!codificado || !firma) return false;

  const payload = Buffer.from(codificado, "base64url").toString("utf8");
  if (!igualSeguro(firma, firmarDemo(payload))) return false;

  const [id, expTexto] = payload.split(".");
  if (id !== DEMO_ADMIN.id) return false;
  const expira = Number(expTexto);
  return Number.isFinite(expira) && expira > Date.now();
}

export async function crearSesion(
  userId: string,
  ip: string,
  userAgent: string,
): Promise<{ token: string; expira: Date }> {
  const expira = new Date(
    Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000,
  );
  if (DEMO_MODE) {
    return { token: crearTokenDemo(expira), expira };
  }

  const token = randomBytes(32).toString("base64url");
  await consultar(
    `INSERT INTO sessions (id, token_hash, user_id, expires_at, ip, user_agent)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      randomUUID(),
      hashToken(token),
      userId,
      expira,
      ip.slice(0, 100),
      userAgent.slice(0, 300),
    ],
  );
  return { token, expira };
}

export async function establecerCookieSesion(
  token: string,
  expira: Date,
): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expira,
  });
}

export const getSessionUser = cache(
  async (): Promise<UsuarioSesion | null> => {
    const store = await cookies();
    const token = store.get(SESSION_COOKIE)?.value;
    if (!token) return null;

    if (DEMO_MODE) {
      if (!tokenDemoValido(token)) return null;
      return {
        id: DEMO_ADMIN.id,
        email: DEMO_ADMIN.email,
        nombre: DEMO_ADMIN.nombre,
        role: DEMO_ADMIN.role,
      };
    }

    const fila = await consultarUno<UsuarioRow>(
      `SELECT u.id, u.email, u.nombre, u.role
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1
         AND s.expires_at > now()
         AND u.activo = TRUE
       LIMIT 1`,
      [hashToken(token)],
    );

    return fila ?? null;
  },
);

export async function requireUser(roles?: Rol[]): Promise<UsuarioSesion> {
  const usuario = await getSessionUser();
  if (!usuario) redirect("/admin/login");

  if (roles && !roles.includes(usuario.role)) {
    await registrarEvento({
      tipo: "acceso_denegado",
      nivel: "warning",
      usuario: usuario.email,
      ruta: "admin",
      detalle: { roles },
    });
    redirect("/admin");
  }

  return usuario;
}

export async function cerrarSesion(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token && !DEMO_MODE) {
    await consultar(`DELETE FROM sessions WHERE token_hash = $1`, [
      hashToken(token),
    ]);
  }
  store.delete(SESSION_COOKIE);
}

export async function autenticar(
  email: string,
  password: string,
): Promise<UsuarioSesion | null> {
  if (DEMO_MODE) {
    const correoValido = igualSeguro(
      email.toLowerCase(),
      DEMO_ADMIN.email.toLowerCase(),
    );
    const claveValida = igualSeguro(password, DEMO_ADMIN.password);
    if (!correoValido || !claveValida) return null;
    return {
      id: DEMO_ADMIN.id,
      email: DEMO_ADMIN.email,
      nombre: DEMO_ADMIN.nombre,
      role: DEMO_ADMIN.role,
    };
  }

  const fila = await consultarUno<UsuarioAuthRow>(
    `SELECT id, email, nombre, role, password_hash, activo
     FROM users
     WHERE email = $1
     LIMIT 1`,
    [email],
  );

  if (!fila) {
    // Mantener un costo similar a scrypt para no filtrar si el correo existe.
    await hashPassword(password);
    return null;
  }

  const valida = await verifyPassword(password, fila.password_hash);
  if (!valida || !fila.activo) return null;

  return {
    id: fila.id,
    email: fila.email,
    nombre: fila.nombre,
    role: fila.role,
  };
}

export async function limpiarSesionesExpiradas(): Promise<void> {
  if (DEMO_MODE) return;
  await consultar(`DELETE FROM sessions WHERE expires_at < now()`);
}
