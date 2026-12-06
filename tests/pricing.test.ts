import { describe, expect, it } from "vitest";
import {
  calcularCashea,
  calcularCotizacion,
  factorTamano,
  formatearUSD,
} from "../src/lib/pricing";
import type { CotizacionInput } from "../src/lib/pricing";

const sedán = {
  marca: "Genérico",
  modelo: "Modelo Estándar",
  anio: 2026,
  categoria: "sedan" as const,
  areaPintable: 13,
};

function base(overrides: Partial<CotizacionInput> = {}): CotizacionInput {
  return {
    vehiculo: sedán,
    tipoPintura: "bicapa",
    tipoDano: "pintura",
    piezas: [],
    paqueteCompleto: false,
    ...overrides,
  };
}

describe("factorTamano", () => {
  it("limita el factor entre 0.85 y 1.8", () => {
    expect(factorTamano(2)).toBe(0.85);
    expect(factorTamano(40)).toBe(1.8);
    expect(factorTamano(13)).toBe(1);
  });
});

describe("calcularCashea", () => {
  it("reparte 30% inicial y 3 cuotas que suman el total", () => {
    const plan = calcularCashea(1000);
    expect(plan.inicial).toBe(300);
    expect(plan.cuotas).toHaveLength(3);
    expect(plan.cuotas.reduce((a, b) => a + b, 0)).toBe(700);
  });

  it("no devuelve cuotas negativas con totales pequeños", () => {
    const plan = calcularCashea(10);
    expect(plan.inicial).toBe(3);
    expect(plan.cuotas.every((cuota) => cuota >= 0)).toBe(true);
  });
});

describe("calcularCotizacion", () => {
  it("calcula el paquete completo de un sedán bicapa", () => {
    const resultado = calcularCotizacion(base({ paqueteCompleto: true }));

    expect(resultado.area).toBe(13);
    expect(resultado.paquete.material).toBe(546);
    expect(resultado.paquete.manoObra).toBe(64);
    expect(resultado.paquete.insumos).toBe(39);
    expect(resultado.paquete.total).toBe(650);
    expect(resultado.total).toBe(650);
    expect(resultado.paquete.ahorroPorcentaje).toBeGreaterThan(0);
    expect(resultado.cashea.inicial).toBe(195);
    expect(resultado.cashea.cuotas.reduce((a, b) => a + b, 0)).toBe(455);
  });

  it("calcula una pieza suelta con daño de solo pintura", () => {
    const resultado = calcularCotizacion(
      base({ piezas: [{ id: "parachoques-delantero", cantidad: 1 }] }),
    );

    expect(resultado.lineas).toHaveLength(1);
    expect(resultado.lineas[0].area).toBe(0.71);
    expect(resultado.lineas[0].material).toBe(30);
    expect(resultado.lineas[0].manoObra).toBe(31);
    expect(resultado.lineas[0].total).toBe(62);
    expect(resultado.total).toBe(62);
  });

  it("aplica tarifa tricapa y multiplicador de latonería", () => {
    const resultado = calcularCotizacion(
      base({
        tipoPintura: "tricapa",
        tipoDano: "latoneria",
        piezas: [{ id: "capo", cantidad: 1 }],
      }),
    );

    expect(resultado.lineas[0].material).toBe(73);
    expect(resultado.lineas[0].manoObra).toBe(150);
    expect(resultado.lineas[0].total).toBe(223);
  });

  it("no cobra piezas cuando no hay selección ni paquete", () => {
    const resultado = calcularCotizacion(base());
    expect(resultado.total).toBe(0);
    expect(resultado.rango.min).toBe(0);
  });

  it("limita la cantidad de piezas al máximo permitido", () => {
    const resultado = calcularCotizacion(
      base({ piezas: [{ id: "capo", cantidad: 5 }] }),
    );
    expect(resultado.lineas[0].cantidad).toBe(1);
  });

  it("acepta vehículos grandes sin desbordar el factor", () => {
    const resultado = calcularCotizacion(
      base({
        vehiculo: { ...sedán, categoria: "camion", areaPintable: 38 },
        paqueteCompleto: true,
      }),
    );
    expect(resultado.area).toBe(30);
    expect(resultado.sizeFactor).toBe(1.8);
    expect(resultado.total).toBeGreaterThan(1000);
  });

  it("formatea dólares sin decimales", () => {
    expect(formatearUSD(1250)).toContain("1.250");
  });
});
