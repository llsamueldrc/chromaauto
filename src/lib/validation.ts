export type Resultado<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

const CARACTERES_CONTROL = /[\u0000-\u001f\u007f]/g;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CODIGO_ORDEN = /^CA-\d{4}-[A-Z0-9]{6}$/;
const PLACA = /^[A-Z0-9]{5,8}$/;
const FECHA_ISO = /^\d{4}-\d{2}-\d{2}$/;
const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const SEDES = new Set([
  "Caracas · Los Ruices",
  "Valencia · San Diego",
  "Maracaibo · Cecilio Acosta",
  "Aún no lo sé",
]);

export interface LeadValidado {
  nombre: string;
  telefono: string;
  correo?: string;
  sede: string;
  vehiculo?: string;
  mensaje: string;
}

export interface RastreoValidado {
  placa: string;
  codigo: string;
}

export interface LoginValidado {
  email: string;
  password: string;
}

export interface OrdenActualizada {
  etapa?: number;
  tecnico?: string;
  entregaEstimada?: string;
  servicios?: string[];
}

export interface OrdenNueva {
  placa: string;
  vehiculo: string;
  etapa: number;
  ingreso: string;
  entregaEstimada: string;
  servicios: string[];
  tecnico: string;
}

export function limpiarTexto(valor: unknown, max: number): string {
  if (typeof valor !== "string") return "";
  return valor
    .replace(CARACTERES_CONTROL, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function soloDigitos(valor: unknown): string {
  if (typeof valor !== "string") return "";
  return valor.replace(/\D/g, "").slice(0, 20);
}

export function normalizarPlaca(valor: unknown): string {
  if (typeof valor !== "string") return "";
  return valor
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 8);
}

export function normalizarCodigo(valor: unknown): string {
  if (typeof valor !== "string") return "";
  return valor.trim().toUpperCase().replace(/\s+/g, "");
}

export function esEmail(valor: string): boolean {
  return valor.length <= 254 && EMAIL.test(valor);
}

export function esUuid(valor: string): boolean {
  return UUID.test(valor);
}

export function validarLead(
  datos: Record<string, unknown>,
): Resultado<LeadValidado> {
  const nombre = limpiarTexto(datos.nombre, 80);
  if (nombre.length < 2) {
    return { ok: false, error: "El nombre debe tener al menos 2 caracteres." };
  }

  const telefono = soloDigitos(datos.telefono);
  if (telefono.length < 7) {
    return {
      ok: false,
      error: "El teléfono debe tener al menos 7 dígitos.",
    };
  }

  const correo = limpiarTexto(datos.correo, 254);
  if (correo && !esEmail(correo)) {
    return { ok: false, error: "El correo no es válido." };
  }

  const sedeRaw = limpiarTexto(datos.sede, 60);
  const sede = SEDES.has(sedeRaw) ? sedeRaw : "Aún no lo sé";

  const vehiculo = limpiarTexto(datos.vehiculo, 80) || undefined;

  const mensaje = limpiarTexto(datos.mensaje, 1000);
  if (mensaje.length < 5) {
    return { ok: false, error: "El mensaje debe tener al menos 5 caracteres." };
  }

  return {
    ok: true,
    value: {
      nombre,
      telefono,
      correo: correo || undefined,
      sede,
      vehiculo,
      mensaje,
    },
  };
}

export function validarRastreo(
  datos: Record<string, unknown>,
): Resultado<RastreoValidado> {
  const placa = normalizarPlaca(datos.placa);
  const codigo = normalizarCodigo(datos.codigo);

  if (!placa || !codigo) {
    return {
      ok: false,
      error: "Ingresa la placa y el código de orden.",
    };
  }
  if (!PLACA.test(placa)) {
    return { ok: false, error: "La placa no es válida." };
  }
  if (!CODIGO_ORDEN.test(codigo)) {
    return { ok: false, error: "El código no es válido." };
  }

  return { ok: true, value: { placa, codigo } };
}

export function validarLogin(
  datos: Record<string, unknown>,
): Resultado<LoginValidado> {
  const email = limpiarTexto(datos.email, 254).toLowerCase();
  const password = typeof datos.password === "string" ? datos.password : "";

  if (!esEmail(email) || password.length < 8 || password.length > 200) {
    return { ok: false, error: "Correo o contraseña incorrectos." };
  }

  return { ok: true, value: { email, password } };
}

export function validarOrdenActualizada(
  datos: Record<string, unknown>,
): Resultado<OrdenActualizada> {
  const resultado: OrdenActualizada = {};

  if (datos.etapa !== undefined) {
    const etapa = Number(datos.etapa);
    if (!Number.isInteger(etapa) || etapa < 1 || etapa > 5) {
      return { ok: false, error: "La etapa debe estar entre 1 y 5." };
    }
    resultado.etapa = etapa;
  }

  if (datos.tecnico !== undefined) {
    const tecnico = limpiarTexto(datos.tecnico, 60);
    if (tecnico.length < 2) {
      return {
        ok: false,
        error: "El técnico debe tener al menos 2 caracteres.",
      };
    }
    resultado.tecnico = tecnico;
  }

  if (datos.entregaEstimada !== undefined) {
    const fecha = limpiarTexto(datos.entregaEstimada, 10);
    if (!FECHA_ISO.test(fecha) || Number.isNaN(Date.parse(fecha))) {
      return { ok: false, error: "La fecha de entrega no es válida." };
    }
    resultado.entregaEstimada = fecha;
  }

  if (datos.servicios !== undefined) {
    if (!Array.isArray(datos.servicios) || datos.servicios.length > 20) {
      return { ok: false, error: "La lista de servicios no es válida." };
    }
    const servicios = [
      ...new Set(
        datos.servicios
          .map((item) => limpiarTexto(item, 80))
          .filter(Boolean),
      ),
    ];
    if (servicios.some((item) => item.length < 2)) {
      return {
        ok: false,
        error: "Cada servicio debe tener al menos 2 caracteres.",
      };
    }
    resultado.servicios = servicios;
  }

  if (Object.keys(resultado).length === 0) {
    return { ok: false, error: "No hay cambios para aplicar." };
  }

  return { ok: true, value: resultado };
}

export function validarCreacionOrden(
  datos: Record<string, unknown>,
): Resultado<OrdenNueva> {
  const placa = normalizarPlaca(datos.placa);
  if (!PLACA.test(placa)) {
    return { ok: false, error: "La placa no es válida." };
  }

  const vehiculo = limpiarTexto(datos.vehiculo, 120);
  if (vehiculo.length < 3) {
    return {
      ok: false,
      error: "El vehículo debe tener al menos 3 caracteres.",
    };
  }

  const etapa = Number(datos.etapa);
  if (!Number.isInteger(etapa) || etapa < 1 || etapa > 5) {
    return { ok: false, error: "La etapa debe estar entre 1 y 5." };
  }

  const ingreso = limpiarTexto(datos.ingreso, 10);
  if (!FECHA_ISO.test(ingreso) || Number.isNaN(Date.parse(ingreso))) {
    return { ok: false, error: "La fecha de ingreso no es válida." };
  }

  const entregaEstimada = limpiarTexto(datos.entregaEstimada, 10);
  if (
    !FECHA_ISO.test(entregaEstimada) ||
    Number.isNaN(Date.parse(entregaEstimada))
  ) {
    return { ok: false, error: "La fecha de entrega no es válida." };
  }

  const tecnico = limpiarTexto(datos.tecnico, 60);
  if (tecnico.length < 2) {
    return {
      ok: false,
      error: "El técnico debe tener al menos 2 caracteres.",
    };
  }

  const serviciosRaw = Array.isArray(datos.servicios) ? datos.servicios : [];
  if (serviciosRaw.length > 20) {
    return { ok: false, error: "Máximo 20 servicios por orden." };
  }
  const servicios = [
    ...new Set(
      serviciosRaw
        .map((item) => limpiarTexto(item, 80))
        .filter((item) => item.length >= 2),
    ),
  ];

  return {
    ok: true,
    value: {
      placa,
      vehiculo,
      etapa,
      ingreso,
      entregaEstimada,
      servicios,
      tecnico,
    },
  };
}

export function validarPasswordFuerte(password: string): Resultado<string> {
  if (password.length < 12 || password.length > 200) {
    return {
      ok: false,
      error: "La contraseña debe tener entre 12 y 200 caracteres.",
    };
  }
  if (!/[a-z]/.test(password)) {
    return { ok: false, error: "Debe incluir al menos una minúscula." };
  }
  if (!/[A-Z]/.test(password)) {
    return { ok: false, error: "Debe incluir al menos una mayúscula." };
  }
  if (!/\d/.test(password)) {
    return { ok: false, error: "Debe incluir al menos un número." };
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return { ok: false, error: "Debe incluir al menos un símbolo." };
  }
  return { ok: true, value: password };
}
