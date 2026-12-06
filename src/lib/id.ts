export function generarId(): string {
  const cripto = globalThis.crypto;
  if (!cripto || typeof cripto.getRandomValues !== "function") {
    throw new Error(
      "Este navegador no soporta la generación segura de identificadores.",
    );
  }
  const bytes = new Uint8Array(16);
  cripto.getRandomValues(bytes);
  return Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}
