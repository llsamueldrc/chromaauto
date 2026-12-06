import type { EtapaRastreo, EstadoOrden } from "./types";

export const ETAPAS: EtapaRastreo[] = [
  {
    id: 1,
    nombre: "Recepción e Inspección",
    descripcion:
      "Recibimos el vehículo, fotografiamos cada panel y levantamos el diagnóstico junto al cliente.",
  },
  {
    id: 2,
    nombre: "Latonería y Preparación",
    descripcion:
      "Enderezado, masilla, lijado y aparejo. La base que define el resultado final.",
  },
  {
    id: 3,
    nombre: "Cabina de Pintura y Horno (60°C)",
    descripcion:
      "Color en cabina presurizada y curado a 60°C para un acabado uniforme y durable.",
  },
  {
    id: 4,
    nombre: "Pulitura Espejo",
    descripcion:
      "Pulido técnico de tres pasos para eliminar micro-rayas y nivelar el brillo.",
  },
  {
    id: 5,
    nombre: "Control de Calidad y Listo para Retiro",
    descripcion:
      "Revisión bajo luz calibrada, montaje de accesorios y entrega con garantía.",
  },
];

export function normalizarPlaca(placa: string) {
  return placa
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Z0-9]/g, "");
}

export function etapaActual(etapa: EstadoOrden) {
  return ETAPAS.find((item) => item.id === etapa) ?? ETAPAS[0];
}

export function progreso(etapa: EstadoOrden) {
  return Math.round((etapa / ETAPAS.length) * 100);
}

const ALFABETO_CODIGO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function codigoSeguro(longitud: number) {
  const cripto = globalThis.crypto;
  if (!cripto || typeof cripto.getRandomValues !== "function") {
    throw new Error("No hay una fuente criptográfica disponible.");
  }
  const bytes = new Uint8Array(longitud);
  cripto.getRandomValues(bytes);
  return Array.from(
    bytes,
    (byte) => ALFABETO_CODIGO[byte % ALFABETO_CODIGO.length],
  ).join("");
}

export function generarCodigoOrden() {
  return `CA-${new Date().getFullYear()}-${codigoSeguro(6)}`;
}

export function generarCodigoCotizacion() {
  return `COT-${new Date().getFullYear()}-${codigoSeguro(6)}`;
}
