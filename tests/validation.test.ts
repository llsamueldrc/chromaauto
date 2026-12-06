import { describe, expect, it } from "vitest";
import {
  esUuid,
  validarCreacionOrden,
  validarLead,
  validarPasswordFuerte,
  validarRastreo,
} from "../src/lib/validation";

describe("validarLead", () => {
  const base = {
    nombre: "Daniela Martínez",
    telefono: "+58 412 000 0000",
    correo: "daniela@correo.com",
    sede: "Caracas · Los Ruices",
    vehiculo: "Toyota Corolla 2022",
    mensaje: "Necesito pintura completa del vehículo.",
  };

  it("acepta un lead válido y normaliza el teléfono", () => {
    const resultado = validarLead(base);
    expect(resultado.ok).toBe(true);
    if (resultado.ok) {
      expect(resultado.value.telefono).toBe("584120000000");
      expect(resultado.value.correo).toBe("daniela@correo.com");
    }
  });

  it("rechaza teléfonos demasiado cortos", () => {
    const resultado = validarLead({ ...base, telefono: "123" });
    expect(resultado.ok).toBe(false);
  });

  it("rechaza correos inválidos", () => {
    const resultado = validarLead({ ...base, correo: "sin-arroba" });
    expect(resultado.ok).toBe(false);
  });

  it("convierte sedes desconocidas en la opción neutra", () => {
    const resultado = validarLead({ ...base, sede: "Sede inventada" });
    expect(resultado.ok).toBe(true);
    if (resultado.ok) expect(resultado.value.sede).toBe("Aún no lo sé");
  });
});

describe("validarRastreo", () => {
  it("exige placa y código", () => {
    expect(validarRastreo({ placa: "AB123CD" }).ok).toBe(false);
    expect(validarRastreo({ codigo: "CA-2026-7K4M2P" }).ok).toBe(false);
  });

  it("acepta placa y código válidos", () => {
    const resultado = validarRastreo({
      placa: "ab-123-cd",
      codigo: "ca-2026-7k4m2p",
    });
    expect(resultado.ok).toBe(true);
    if (resultado.ok) {
      expect(resultado.value).toEqual({
        placa: "AB123CD",
        codigo: "CA-2026-7K4M2P",
      });
    }
  });

  it("rechaza códigos con formato antiguo", () => {
    expect(
      validarRastreo({ placa: "AB123CD", codigo: "CA-2026-014" }).ok,
    ).toBe(false);
  });
});

describe("validarCreacionOrden", () => {
  const base = {
    placa: "ab123cd",
    vehiculo: "Toyota Corolla 2022",
    etapa: 3,
    ingreso: "2026-12-01",
    entregaEstimada: "2026-12-10",
    servicios: ["Pintura completa", "Pulitura espejo", "Pintura completa"],
    tecnico: "Jesús M.",
  };

  it("normaliza y deduplica los servicios", () => {
    const resultado = validarCreacionOrden(base);
    expect(resultado.ok).toBe(true);
    if (resultado.ok) {
      expect(resultado.value.placa).toBe("AB123CD");
      expect(resultado.value.servicios).toEqual([
        "Pintura completa",
        "Pulitura espejo",
      ]);
    }
  });

  it("rechaza etapas fuera de rango", () => {
    expect(validarCreacionOrden({ ...base, etapa: 6 }).ok).toBe(false);
    expect(validarCreacionOrden({ ...base, etapa: 0 }).ok).toBe(false);
  });

  it("rechaza fechas inválidas", () => {
    expect(
      validarCreacionOrden({ ...base, ingreso: "2026-13-40" }).ok,
    ).toBe(false);
  });
});

describe("validarPasswordFuerte", () => {
  it("acepta una contraseña robusta", () => {
    expect(validarPasswordFuerte("ClaveSegura#2026").ok).toBe(true);
  });

  it("rechaza contraseñas débiles", () => {
    expect(validarPasswordFuerte("corta").ok).toBe(false);
    expect(validarPasswordFuerte("sinmayusculas#2026").ok).toBe(false);
    expect(validarPasswordFuerte("SinNumeros#Clave").ok).toBe(false);
    expect(validarPasswordFuerte("SinSimbolos2026Aa").ok).toBe(false);
  });
});

describe("esUuid", () => {
  it("valida UUIDs v4", () => {
    expect(esUuid("3f1d2c9a-1b2c-4d5e-8f90-123456789abc")).toBe(true);
    expect(esUuid("no-es-uuid")).toBe(false);
    expect(esUuid("")).toBe(false);
  });
});
