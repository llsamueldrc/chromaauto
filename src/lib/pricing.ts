import type {
  Categoria,
  LineaCotizacion,
  PiezaDefinicion,
  PiezaId,
  PiezaSeleccionada,
  PlanCashea,
  ResultadoCotizacion,
  TipoDano,
  TipoPintura,
  Vehiculo,
} from "./types";

export const TARIFAS_PINTURA: Record<
  TipoPintura,
  { nombre: string; precio: number; descripcion: string; acabado: string }
> = {
  bicapa: {
    nombre: "Bicapa",
    precio: 42,
    descripcion: "Base color + barniz de alto brillo. El estándar del taller.",
    acabado: "Brillo profundo",
  },
  tricapa: {
    nombre: "Tricapa",
    precio: 62,
    descripcion: "Perla o metalizado en tres capas para colores especiales.",
    acabado: "Perlado / camaleón",
  },
  mate: {
    nombre: "Mate",
    precio: 58,
    descripcion: "Barniz mate satinado con protección UV. Muy demandado.",
    acabado: "Satinado",
  },
  poliuretano: {
    nombre: "Poliuretano",
    precio: 38,
    descripcion: "Monocapa industrial de secado rápido para flotas y trabajo.",
    acabado: "Sólido",
  },
};

export const MULTIPLICADOR_DANO: Record<
  TipoDano,
  { nombre: string; factor: number; descripcion: string }
> = {
  pintura: {
    nombre: "Solo pintura",
    factor: 0.35,
    descripcion: "La pieza está sana: lijado fino, aparejo y color.",
  },
  latoneria: {
    nombre: "Latonería + pintura",
    factor: 1,
    descripcion: "Golpe medio: masilla, enderezado y acabado.",
  },
  reemplazo: {
    nombre: "Reemplazo + pintura",
    factor: 1.3,
    descripcion: "Pieza nueva: calce, ajuste y pintura completa.",
  },
};

export const PIEZAS: PiezaDefinicion[] = [
  {
    id: "parachoques-delantero",
    nombre: "Parachoques delantero",
    factor: 0.055,
    manoObra: 90,
    max: 1,
    grupo: "frontal",
  },
  {
    id: "capo",
    nombre: "Capó",
    factor: 0.09,
    manoObra: 150,
    max: 1,
    grupo: "frontal",
  },
  {
    id: "guardafango-1",
    nombre: "Guardafango izquierdo",
    factor: 0.05,
    manoObra: 80,
    max: 1,
    grupo: "frontal",
  },
  {
    id: "guardafango-2",
    nombre: "Guardafango derecho",
    factor: 0.05,
    manoObra: 80,
    max: 1,
    grupo: "frontal",
  },
  {
    id: "techo",
    nombre: "Techo",
    factor: 0.11,
    manoObra: 170,
    max: 1,
    grupo: "superior",
  },
  {
    id: "puerta-1",
    nombre: "Puerta delantera izquierda",
    factor: 0.07,
    manoObra: 95,
    max: 1,
    grupo: "lateral",
  },
  {
    id: "puerta-2",
    nombre: "Puerta trasera izquierda",
    factor: 0.07,
    manoObra: 95,
    max: 1,
    grupo: "lateral",
  },
  {
    id: "puerta-3",
    nombre: "Puerta delantera derecha",
    factor: 0.07,
    manoObra: 95,
    max: 1,
    grupo: "lateral",
  },
  {
    id: "puerta-4",
    nombre: "Puerta trasera derecha",
    factor: 0.07,
    manoObra: 95,
    max: 1,
    grupo: "lateral",
  },
  {
    id: "maleta",
    nombre: "Maleta / compuerta",
    factor: 0.075,
    manoObra: 120,
    max: 1,
    grupo: "trasera",
  },
  {
    id: "parachoques-trasero",
    nombre: "Parachoques trasero",
    factor: 0.06,
    manoObra: 90,
    max: 1,
    grupo: "trasera",
  },
];

export const PIEZAS_POR_ID = Object.fromEntries(
  PIEZAS.map((pieza) => [pieza.id, pieza]),
) as Record<PiezaId, PiezaDefinicion>;

export const AREA_REFERENCIA = 13;
export const FACTOR_MINIMO = 0.85;
export const FACTOR_MAXIMO = 1.8;

const MANO_OBRA_PAQUETE_M2 = 14;
const INSUMOS_PAQUETE_M2 = 3;

export const CATEGORIA_LABEL: Record<Categoria, string> = {
  sedan: "Sedán",
  coupe: "Coupé",
  suv: "Camioneta / SUV",
  pickup: "Pickup",
  camion: "Camión",
};

export function limitar(valor: number, min: number, max: number) {
  return Math.min(Math.max(valor, min), max);
}

export function factorTamano(area: number) {
  return limitar(area / AREA_REFERENCIA, FACTOR_MINIMO, FACTOR_MAXIMO);
}

export function calcularCashea(total: number): PlanCashea {
  const inicial = Math.round(total * 0.3);
  const saldo = Math.max(total - inicial, 0);
  const cuota = Math.round(saldo / 3);
  const cuotas = [cuota, cuota, saldo - cuota * 2].map((valor) =>
    Math.max(valor, 0),
  );

  return { inicial, cuotas, total };
}

function redondear(valor: number) {
  return Math.max(Math.round(valor), 0);
}

function redondear5(valor: number) {
  return Math.max(Math.round(valor / 5) * 5, 0);
}

function calcularLinea(
  pieza: PiezaDefinicion,
  cantidad: number,
  area: number,
  tarifa: number,
  factorDano: number,
  sizeFactor: number,
): LineaCotizacion {
  const qty = limitar(Math.round(cantidad), 0, pieza.max);
  const areaPieza = area * pieza.factor * qty;
  const material = areaPieza * tarifa;
  const manoObra = pieza.manoObra * qty * sizeFactor * factorDano;

  return {
    id: pieza.id,
    nombre: pieza.nombre,
    cantidad: qty,
    area: Number(areaPieza.toFixed(2)),
    material: redondear(material),
    manoObra: redondear(manoObra),
    total: redondear(material + manoObra),
  };
}

export interface CotizacionInput {
  vehiculo: Pick<Vehiculo, "marca" | "modelo" | "anio" | "categoria"> & {
    areaPintable: number;
  };
  tipoPintura: TipoPintura;
  tipoDano: TipoDano;
  piezas: PiezaSeleccionada[];
  paqueteCompleto: boolean;
}

export function calcularCotizacion({
  vehiculo,
  tipoPintura,
  tipoDano,
  piezas,
  paqueteCompleto,
}: CotizacionInput): ResultadoCotizacion {
  const area = limitar(vehiculo.areaPintable || AREA_REFERENCIA, 6, 30);
  const sizeFactor = factorTamano(area);
  const tarifa = TARIFAS_PINTURA[tipoPintura].precio;
  const factorDano = MULTIPLICADOR_DANO[tipoDano].factor;

  const seleccion = new Map<PiezaId, number>();
  for (const pieza of piezas) {
    if (!PIEZAS_POR_ID[pieza.id]) continue;
    seleccion.set(
      pieza.id,
      (seleccion.get(pieza.id) ?? 0) + Math.max(pieza.cantidad, 0),
    );
  }

  const lineas = PIEZAS.filter((pieza) => seleccion.has(pieza.id)).map((pieza) =>
    calcularLinea(
      pieza,
      seleccion.get(pieza.id) ?? 0,
      area,
      tarifa,
      factorDano,
      sizeFactor,
    ),
  );

  const subtotalPiezas = lineas.reduce((total, linea) => total + linea.total, 0);

  const referenciaLineas = PIEZAS.map((pieza) =>
    calcularLinea(
      pieza,
      pieza.max,
      area,
      tarifa,
      factorDano,
      sizeFactor,
    ),
  );
  const referenciaPiezas = referenciaLineas.reduce(
    (total, linea) => total + linea.total,
    0,
  );

  const material = redondear(area * tarifa);
  const manoObra = redondear(area * MANO_OBRA_PAQUETE_M2 * factorDano);
  const insumos = redondear(area * INSUMOS_PAQUETE_M2);
  const totalPaquete = redondear5(material + manoObra + insumos);
  const ahorro =
    referenciaPiezas > 0
      ? Math.max(
          Math.round((1 - totalPaquete / referenciaPiezas) * 100),
          0,
        )
      : 0;

  const total = paqueteCompleto ? totalPaquete : subtotalPiezas;
  const rango = {
    min: redondear5(total * 0.92),
    max: redondear5(total * 1.08),
  };

  return {
    vehiculo: {
      marca: vehiculo.marca,
      modelo: vehiculo.modelo,
      anio: vehiculo.anio,
      categoria: vehiculo.categoria,
    },
    tipoPintura,
    tipoDano,
    area: Number(area.toFixed(1)),
    sizeFactor: Number(sizeFactor.toFixed(2)),
    lineas,
    subtotalPiezas,
    paquete: {
      material,
      manoObra,
      insumos,
      total: totalPaquete,
      referenciaPiezas,
      ahorroPorcentaje: ahorro,
    },
    total,
    rango,
    cashea: calcularCashea(total),
  };
}

export function formatearUSD(valor: number) {
  return `$${Math.round(valor)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}
