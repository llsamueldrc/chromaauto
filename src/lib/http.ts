export class SolicitudInvalida extends Error {}

const MAX_BYTES_DEFECTO = 10_000;

export async function leerJson(
  request: Request,
  maxBytes = MAX_BYTES_DEFECTO,
): Promise<Record<string, unknown>> {
  const tipo = request.headers.get("content-type") ?? "";
  if (!tipo.toLowerCase().includes("application/json")) {
    throw new SolicitudInvalida("El formato de la solicitud no es válido.");
  }

  const declarado = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declarado) && declarado > maxBytes) {
    throw new SolicitudInvalida("La solicitud es demasiado grande.");
  }

  const texto = await request.text();
  if (new TextEncoder().encode(texto).length > maxBytes) {
    throw new SolicitudInvalida("La solicitud es demasiado grande.");
  }

  let crudo: unknown;
  try {
    crudo = JSON.parse(texto);
  } catch {
    throw new SolicitudInvalida("El cuerpo no es JSON válido.");
  }

  if (!crudo || typeof crudo !== "object" || Array.isArray(crudo)) {
    throw new SolicitudInvalida("El cuerpo debe ser un objeto JSON.");
  }

  return crudo as Record<string, unknown>;
}
