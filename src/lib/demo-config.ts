export const DEMO_MODE = !process.env.DATABASE_URL;

export const DEMO_ADMIN = {
  id: "11111111-1111-4111-8111-111111111111",
  email: "admin@chromaauto.com",
  nombre: "Administrador Demo",
  role: "admin",
  password: "demo1234",
} as const;

export const DEMO_SECRET =
  process.env.AUTH_SECRET ?? "chromaauto-demo-secret-no-usar-en-produccion";
