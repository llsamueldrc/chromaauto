import { describe, expect, it } from "vitest";
import {
  ETAPAS,
  etapaActual,
  generarCodigoCotizacion,
  generarCodigoOrden,
  normalizarPlaca,
  progreso,
} from "../src/lib/tracking";

describe("normalizarPlaca", () => {
  it("limpia espacios, guiones y tildes", () => {
    expect(normalizarPlaca(" ab-123 cd ")).toBe("AB123CD");
    expect(normalizarPlaca("áéí-54")).toBe("AEI54");
  });
});

describe("códigos", () => {
  it("genera códigos de orden con el formato esperado", () => {
    for (let i = 0; i < 20; i += 1) {
      expect(generarCodigoOrden()).toMatch(/^CA-\d{4}-[A-Z0-9]{6}$/);
    }
  });

  it("genera códigos de cotización con el formato esperado", () => {
    for (let i = 0; i < 20; i += 1) {
      expect(generarCodigoCotizacion()).toMatch(/^COT-\d{4}-[A-Z0-9]{6}$/);
    }
  });

  it("no repite códigos en una muestra", () => {
    const codigos = new Set(
      Array.from({ length: 50 }, () => generarCodigoOrden()),
    );
    expect(codigos.size).toBe(50);
  });
});

describe("etapas", () => {
  it("tiene las cinco etapas del proceso", () => {
    expect(ETAPAS).toHaveLength(5);
    expect(ETAPAS[2].nombre).toContain("Cabina de Pintura");
    expect(ETAPAS[4].nombre).toContain("Listo para Retiro");
  });

  it("calcula el progreso sobre cinco etapas", () => {
    expect(progreso(1)).toBe(20);
    expect(progreso(3)).toBe(60);
    expect(progreso(5)).toBe(100);
  });

  it("resuelve la etapa actual", () => {
    expect(etapaActual(3).nombre).toContain("Cabina");
  });
});
