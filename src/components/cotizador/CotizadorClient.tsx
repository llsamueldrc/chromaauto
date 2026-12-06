"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Car,
  Check,
  CircleCheck,
  Copy,
  CreditCard,
  Info,
  MessageCircle,
  Paintbrush,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import {
  CATEGORIA_LABEL,
  MULTIPLICADOR_DANO,
  PIEZAS,
  TARIFAS_PINTURA,
  calcularCotizacion,
  formatearUSD,
} from "@/lib/pricing";
import { generarId } from "@/lib/id";
import { generarCodigoCotizacion } from "@/lib/tracking";
import { guardarCotizacion, guardarUltimoVehiculo } from "@/lib/storage";
import type {
  CotizacionGuardada,
  PiezaId,
  TipoDano,
  TipoPintura,
  VehiculoResumen,
} from "@/lib/types";

const PASOS = [
  { id: 1, label: "Vehículo" },
  { id: 2, label: "Acabado" },
  { id: 3, label: "Alcance" },
  { id: 4, label: "Resultado" },
];

const TITULOS = [
  "¿Qué vehículo vamos a pintar?",
  "Elige el acabado",
  "Define el daño y el alcance",
  "Tu cotización",
];

const CATEGORIAS_VEHICULO = [
  { id: "estandar-sedan", etiqueta: "Sedán", icono: Car },
  { id: "estandar-coupe", etiqueta: "Coupé", icono: Car },
  { id: "estandar-suv", etiqueta: "SUV", icono: Car },
  { id: "estandar-pickup", etiqueta: "Pickup", icono: Truck },
  { id: "estandar-camion", etiqueta: "Camión", icono: Truck },
];

function normalizar(valor: string) {
  return valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

export function CotizadorClient({
  vehiculos,
}: {
  vehiculos: VehiculoResumen[];
}) {
  const [paso, setPaso] = useState(1);
  const [vehiculo, setVehiculo] = useState<VehiculoResumen | null>(null);
  const [tipoPintura, setTipoPintura] = useState<TipoPintura>("bicapa");
  const [tipoDano, setTipoDano] = useState<TipoDano>("pintura");
  const [modo, setModo] = useState<"paquete" | "piezas">("paquete");
  const [piezas, setPiezas] = useState<PiezaId[]>(["parachoques-delantero"]);
  const [busqueda, setBusqueda] = useState("");
  const [marcaFiltro, setMarcaFiltro] = useState("Todas");
  const [guardada, setGuardada] = useState<CotizacionGuardada | null>(null);
  const [copiado, setCopiado] = useState(false);

  const estandares = useMemo(() => {
    const mapa = new Map(vehiculos.map((item) => [item.id, item]));
    return CATEGORIAS_VEHICULO.map((item) => ({
      ...item,
      vehiculo: mapa.get(item.id),
    }));
  }, [vehiculos]);

  const marcas = useMemo(() => {
    const conteo = new Map<string, number>();
    for (const item of vehiculos) {
      conteo.set(item.marca, (conteo.get(item.marca) ?? 0) + 1);
    }
    return [
      "Todas",
      ...[...conteo.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 14)
        .map(([marca]) => marca),
    ];
  }, [vehiculos]);

  const filtrados = useMemo(() => {
    const query = normalizar(busqueda);
    return vehiculos
      .filter((item) => marcaFiltro === "Todas" || item.marca === marcaFiltro)
      .filter(
        (item) =>
          !query ||
          normalizar(`${item.marca} ${item.modelo} ${item.anio}`).includes(
            query,
          ),
      )
      .sort(
        (a, b) =>
          Number(b.popular) - Number(a.popular) ||
          a.marca.localeCompare(b.marca) ||
          b.anio - a.anio,
      )
      .slice(0, 60);
  }, [busqueda, marcaFiltro, vehiculos]);

  const resultado = useMemo(() => {
    if (!vehiculo) return null;
    return calcularCotizacion({
      vehiculo,
      tipoPintura,
      tipoDano,
      piezas: piezas.map((id) => ({ id, cantidad: 1 })),
      paqueteCompleto: modo === "paquete",
    });
  }, [vehiculo, tipoPintura, tipoDano, piezas, modo]);

  const total = resultado?.total ?? 0;
  const puedeAvanzar = paso === 1 ? Boolean(vehiculo) : total > 0;

  function irA(n: number) {
    if (n === 1) {
      setPaso(1);
      return;
    }
    if (!vehiculo) return;
    if (n === 4 && total <= 0) return;
    setPaso(n);
  }

  function continuar() {
    if (!puedeAvanzar) return;
    setPaso(Math.min(4, paso + 1));
  }

  function elegir(item: VehiculoResumen) {
    setVehiculo(item);
    setGuardada(null);
    guardarUltimoVehiculo(item);
    setPaso(2);
  }

  function alternarPieza(id: PiezaId) {
    setGuardada(null);
    setPiezas((actual) =>
      actual.includes(id)
        ? actual.filter((pieza) => pieza !== id)
        : [...actual, id],
    );
  }

  function precioPieza(id: PiezaId) {
    if (!vehiculo) return 0;
    return calcularCotizacion({
      vehiculo,
      tipoPintura,
      tipoDano,
      piezas: [{ id, cantidad: 1 }],
      paqueteCompleto: false,
    }).total;
  }

  function guardar() {
    if (!resultado || !vehiculo || total <= 0) return;
    const cotizacion: CotizacionGuardada = {
      id: generarId(),
      codigo: generarCodigoCotizacion(),
      creado: new Date().toISOString(),
      vehiculo: `${vehiculo.marca} ${vehiculo.modelo} ${vehiculo.anio}`,
      tipoPintura,
      tipoDano,
      total,
      casheaInicial: resultado.cashea.inicial,
      paqueteCompleto: modo === "paquete",
    };
    guardarCotizacion(cotizacion);
    setGuardada(cotizacion);
  }

  async function copiarResumen() {
    if (!resultado || !vehiculo) return;
    const cuotas = resultado.cashea.cuotas.join(" / ");
    const texto = [
      `Cotización ChromaAuto ${guardada?.codigo ?? ""}`.trim(),
      `${vehiculo.marca} ${vehiculo.modelo} ${vehiculo.anio}`,
      `Acabado: ${TARIFAS_PINTURA[tipoPintura].nombre}`,
      `Daño: ${MULTIPLICADOR_DANO[tipoDano].nombre}`,
      `Alcance: ${modo === "paquete" ? "Paquete completo" : `${piezas.length} pieza(s)`}`,
      `Total estimado: ${formatearUSD(total)}`,
      `Cashea: ${formatearUSD(resultado.cashea.inicial)} inicial + 3 cuotas (${cuotas})`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  }

  function reiniciar() {
    setPaso(1);
    setVehiculo(null);
    setTipoPintura("bicapa");
    setTipoDano("pintura");
    setModo("paquete");
    setPiezas(["parachoques-delantero"]);
    setBusqueda("");
    setMarcaFiltro("Todas");
    setGuardada(null);
    setCopiado(false);
  }

  const whatsapp = useMemo(() => {
    if (!resultado || !vehiculo) return "https://wa.me/584121234567";
    const texto = `Hola ChromaAuto, quiero cotizar ${vehiculo.marca} ${vehiculo.modelo} ${vehiculo.anio}. Acabado ${TARIFAS_PINTURA[tipoPintura].nombre}, ${MULTIPLICADOR_DANO[tipoDano].nombre}, ${modo === "paquete" ? "pintura completa" : `${piezas.length} pieza(s)`}. Total estimado ${formatearUSD(total)}.${guardada ? ` Código ${guardada.codigo}.` : ""}`;
    return `https://wa.me/584121234567?text=${encodeURIComponent(texto)}`;
  }, [resultado, vehiculo, tipoPintura, tipoDano, modo, piezas.length, total, guardada]);

  return (
    <>
      <div className="border-b border-line-dark">
        <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow text-steel-bright">Cotizador instantáneo</p>
              <h1 className="display mt-3 max-w-2xl text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold">
                Tu pintura,
                <br />
                en números claros.
              </h1>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-cream/50">
              Selecciona el vehículo, el acabado y el alcance. Calculamos con la
              superficie pintable real, no con “ojímetro”.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-8 lg:pt-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <div className="mb-5 flex items-center gap-1 overflow-x-auto pb-1">
              {PASOS.map((item, index) => {
                const activo = paso === item.id;
                const completado = paso > item.id;
                const habilitado =
                  item.id === 1 ||
                  (Boolean(vehiculo) && (item.id !== 4 || total > 0));
                return (
                  <div
                    key={item.id}
                    className="flex shrink-0 items-center gap-1.5 sm:flex-1"
                  >
                    <button
                      type="button"
                      onClick={() => irA(item.id)}
                      disabled={!habilitado}
                      className={`flex items-center gap-2 border px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.13em] transition-colors ${
                        activo
                          ? "border-steel-bright bg-steel text-cream"
                          : completado
                            ? "border-line-dark bg-dark-3 text-cream/70 hover:border-cream/40"
                            : "border-line-dark bg-dark text-cream/35 hover:border-cream/30"
                      } disabled:cursor-not-allowed disabled:opacity-40`}
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center border text-[8px] ${
                          activo
                            ? "border-cream/40"
                            : completado
                              ? "border-steel-bright text-steel-bright"
                              : "border-line-dark"
                        }`}
                      >
                        {completado ? (
                          <Check size={11} strokeWidth={3} aria-hidden />
                        ) : (
                          `0${item.id}`
                        )}
                      </span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </button>
                    {index < PASOS.length - 1 ? (
                      <span
                        aria-hidden
                        className={`h-px w-3 shrink-0 sm:w-auto sm:flex-1 ${
                          paso > item.id ? "bg-steel-bright" : "bg-line-dark"
                        }`}
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="border border-line-dark bg-dark-2">
              <div className="flex items-center justify-between gap-3 border-b border-line-dark px-5 py-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cream/35">
                    Paso 0{paso} / 04
                  </p>
                  <h2 className="display mt-1 text-xl font-bold sm:text-2xl">
                    {TITULOS[paso - 1]}
                  </h2>
                </div>
                <span className="hidden items-center gap-2 border border-line-dark px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/40 sm:flex">
                  <span className="h-1.5 w-1.5 bg-steel-bright" aria-hidden />
                  {PASOS[paso - 1].label}
                </span>
              </div>

              <div className="min-h-[480px] p-4 sm:p-6">
                {paso === 1 ? (
                  <div className="space-y-5">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                      {estandares.map((item) => {
                        const Icono = item.icono;
                        const activo = vehiculo?.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => item.vehiculo && elegir(item.vehiculo)}
                            disabled={!item.vehiculo}
                            className={`group border p-3 text-left transition-colors disabled:opacity-40 ${
                              activo
                                ? "border-steel-bright bg-steel/20"
                                : "border-line-dark bg-dark hover:border-steel-bright"
                            }`}
                          >
                            <span
                              className={`flex h-8 w-8 items-center justify-center border ${
                                activo
                                  ? "border-steel-bright bg-steel text-cream"
                                  : "border-line-dark bg-dark-3 text-steel-bright group-hover:bg-steel group-hover:text-cream"
                              }`}
                            >
                              <Icono size={16} aria-hidden />
                            </span>
                            <span className="mt-3 block text-xs font-semibold">
                              {item.etiqueta}
                            </span>
                            <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.12em] text-cream/35">
                              {item.vehiculo
                                ? `${item.vehiculo.areaPintable} m²`
                                : "—"}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-3">
                      <span aria-hidden className="h-px flex-1 bg-line-dark" />
                      <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-cream/30">
                        o busca tu modelo
                      </span>
                      <span aria-hidden className="h-px flex-1 bg-line-dark" />
                    </div>

                    <div className="relative">
                      <Search
                        size={16}
                        aria-hidden
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-cream/40"
                      />
                      <input
                        type="text"
                        value={busqueda}
                        onChange={(event) => setBusqueda(event.target.value)}
                        placeholder="Ej. Toyota Corolla, F-150, Tucson…"
                        className="w-full border border-line-dark bg-dark py-3 pl-10 pr-10 text-sm text-cream placeholder:text-cream/30 focus:border-steel-bright focus:outline-none"
                      />
                      {busqueda ? (
                        <button
                          type="button"
                          onClick={() => setBusqueda("")}
                          aria-label="Limpiar búsqueda"
                          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center text-cream/40 hover:text-cream"
                        >
                          <X size={14} aria-hidden />
                        </button>
                      ) : null}
                    </div>

                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                      {marcas.map((marca) => (
                        <button
                          key={marca}
                          type="button"
                          onClick={() => setMarcaFiltro(marca)}
                          className={`shrink-0 border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                            marcaFiltro === marca
                              ? "border-steel-bright bg-steel text-cream"
                              : "border-line-dark bg-dark text-cream/50 hover:border-cream/40 hover:text-cream"
                          }`}
                        >
                          {marca}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.14em] text-cream/30">
                      <span>{filtrados.length} modelos</span>
                      <span>
                        {marcaFiltro === "Todas"
                          ? "Más buscados primero"
                          : marcaFiltro}
                      </span>
                    </div>

                    <div className="max-h-[380px] overflow-y-auto pr-1">
                      <div className="grid gap-2 sm:grid-cols-2">
                        {filtrados.map((item) => {
                          const activo = vehiculo?.id === item.id;
                          return (
                            <button
                              key={`${item.id}-${item.anio}`}
                              type="button"
                              onClick={() => elegir(item)}
                              className={`group flex items-center justify-between gap-3 border p-3 text-left transition-colors ${
                                activo
                                  ? "border-steel-bright bg-steel/20"
                                  : "border-line-dark bg-dark hover:border-cream/40"
                              }`}
                            >
                              <span className="min-w-0">
                                <span className="block truncate font-display text-sm font-semibold">
                                  {item.marca} {item.modelo}
                                </span>
                                <span className="mt-0.5 block truncate font-mono text-[8px] uppercase tracking-[0.1em] text-cream/35">
                                  {item.anio} · {CATEGORIA_LABEL[item.categoria]} ·{" "}
                                  {item.areaPintable} m²
                                </span>
                              </span>
                              {activo ? (
                                <CircleCheck
                                  size={16}
                                  aria-hidden
                                  className="shrink-0 text-steel-bright"
                                />
                              ) : (
                                <ArrowRight
                                  size={14}
                                  aria-hidden
                                  className="shrink-0 text-cream/25 transition-transform group-hover:translate-x-0.5 group-hover:text-cream"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {filtrados.length === 0 ? (
                        <div className="border border-line-dark bg-dark p-6 text-center">
                          <p className="font-display text-sm font-semibold">
                            No encontramos ese modelo
                          </p>
                          <p className="mt-1 text-xs text-cream/45">
                            Usa una de las medidas estándar de arriba o escríbenos
                            para cotizar a medida.
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                {paso === 2 ? (
                  <div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(Object.keys(TARIFAS_PINTURA) as TipoPintura[]).map(
                        (id) => {
                          const info = TARIFAS_PINTURA[id];
                          const activo = tipoPintura === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => {
                                setTipoPintura(id);
                                setGuardada(null);
                              }}
                              className={`group flex flex-col justify-between border p-4 text-left transition-colors ${
                                activo
                                  ? "border-steel-bright bg-steel/20"
                                  : "border-line-dark bg-dark hover:border-cream/40"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <span
                                  className={`flex h-10 w-10 items-center justify-center border ${
                                    activo
                                      ? "border-steel-bright bg-steel text-cream"
                                      : "border-line-dark text-steel-bright"
                                  }`}
                                >
                                  <Paintbrush size={18} aria-hidden />
                                </span>
                                {activo ? (
                                  <CircleCheck
                                    size={16}
                                    aria-hidden
                                    className="text-steel-bright"
                                  />
                                ) : null}
                              </div>
                              <div className="mt-5">
                                <p className="display text-xl font-bold">
                                  {info.nombre}
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-cream/45">
                                  {info.descripcion}
                                </p>
                              </div>
                              <div className="mt-4 flex items-baseline justify-between border-t border-line-dark pt-3">
                                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/35">
                                  {info.acabado}
                                </span>
                                <span className="display text-lg font-bold text-steel-bright">
                                  ${info.precio}
                                  <span className="font-mono text-[8px] font-medium text-cream/35">
                                    /m²
                                  </span>
                                </span>
                              </div>
                            </button>
                          );
                        },
                      )}
                    </div>
                    <div className="mt-5 flex items-start gap-2 border border-line-dark bg-dark p-4 text-xs leading-relaxed text-cream/45">
                      <Info size={15} aria-hidden className="mt-0.5 shrink-0 text-steel-bright" />
                      El tipo de pintura define materiales, capas y tiempo de
                      cabina. La tricapa y el mate requieren más manos y control
                      de proceso.
                    </div>
                  </div>
                ) : null}

                {paso === 3 ? (
                  <div>
                    <p className="eyebrow text-cream/35">Nivel de daño</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-3">
                      {(Object.keys(MULTIPLICADOR_DANO) as TipoDano[]).map(
                        (id) => {
                          const info = MULTIPLICADOR_DANO[id];
                          const activo = tipoDano === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => {
                                setTipoDano(id);
                                setGuardada(null);
                              }}
                              className={`border p-4 text-left transition-colors ${
                                activo
                                  ? "border-steel-bright bg-steel/20"
                                  : "border-line-dark bg-dark hover:border-cream/40"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <Wrench
                                  size={16}
                                  aria-hidden
                                  className={
                                    activo ? "text-steel-bright" : "text-cream/40"
                                  }
                                />
                                <span className="font-mono text-[9px] text-cream/35">
                                  ×{info.factor.toFixed(2)}
                                </span>
                              </div>
                              <p className="mt-3 text-sm font-semibold">
                                {info.nombre}
                              </p>
                              <p className="mt-1 text-[11px] leading-relaxed text-cream/40">
                                {info.descripcion}
                              </p>
                            </button>
                          );
                        },
                      )}
                    </div>

                    <p className="eyebrow mt-6 text-cream/35">Alcance</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => {
                          setModo("paquete");
                          setGuardada(null);
                        }}
                        className={`border p-4 text-left transition-colors ${
                          modo === "paquete"
                            ? "border-steel-bright bg-steel/20"
                            : "border-line-dark bg-dark hover:border-cream/40"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <Sparkles size={16} aria-hidden className="text-steel-bright" />
                          {modo === "paquete" ? (
                            <Check size={14} aria-hidden className="text-steel-bright" />
                          ) : null}
                        </div>
                        <p className="mt-3 text-sm font-semibold">
                          Paquete completo
                        </p>
                        <p className="mt-1 text-[11px] text-cream/40">
                          11 piezas + preparación. Mejor precio por volumen.
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setModo("piezas");
                          setGuardada(null);
                        }}
                        className={`border p-4 text-left transition-colors ${
                          modo === "piezas"
                            ? "border-steel-bright bg-steel/20"
                            : "border-line-dark bg-dark hover:border-cream/40"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <Wrench size={16} aria-hidden className="text-steel-bright" />
                          {modo === "piezas" ? (
                            <Check size={14} aria-hidden className="text-steel-bright" />
                          ) : null}
                        </div>
                        <p className="mt-3 text-sm font-semibold">Por pieza</p>
                        <p className="mt-1 text-[11px] text-cream/40">
                          Elige solo los paneles que necesitas pintar.
                        </p>
                      </button>
                    </div>

                    {modo === "paquete" ? (
                      <div className="mt-4 border border-steel-bright bg-steel/15 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-semibold">
                            Incluye las 11 piezas + preparación
                          </p>
                          <span className="border border-steel-bright px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-steel-bright">
                            Ahorras {resultado?.paquete.ahorroPorcentaje ?? 0}%
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-cream/45">
                          Capó, techo, maleta, parachoques, 4 puertas y 2
                          guardafangos.
                        </p>
                        <div className="mt-3 flex items-baseline justify-between border-t border-steel-bright/40 pt-3">
                          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/40">
                            Precio del paquete
                          </span>
                          <span className="display text-2xl font-extrabold text-cream">
                            {resultado
                              ? formatearUSD(resultado.paquete.total)
                              : "—"}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4">
                        <div className="mb-2 flex items-center justify-between">
                          <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/35">
                            {piezas.length} de {PIEZAS.length} piezas
                          </p>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setPiezas(PIEZAS.map((pieza) => pieza.id))
                              }
                              className="font-mono text-[8px] uppercase tracking-[0.12em] text-steel-bright hover:text-cream"
                            >
                              Todas
                            </button>
                            <button
                              type="button"
                              onClick={() => setPiezas([])}
                              className="font-mono text-[8px] uppercase tracking-[0.12em] text-cream/35 hover:text-cream"
                            >
                              Limpiar
                            </button>
                          </div>
                        </div>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {PIEZAS.map((pieza) => {
                            const activa = piezas.includes(pieza.id);
                            return (
                              <button
                                key={pieza.id}
                                type="button"
                                onClick={() => alternarPieza(pieza.id)}
                                className={`flex items-center gap-3 border p-3 text-left transition-colors ${
                                  activa
                                    ? "border-steel-bright bg-steel/20"
                                    : "border-line-dark bg-dark hover:border-cream/40"
                                }`}
                              >
                                <span
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                                    activa
                                      ? "border-steel-bright bg-steel text-cream"
                                      : "border-cream/30"
                                  }`}
                                >
                                  {activa ? (
                                    <Check size={10} strokeWidth={3} aria-hidden />
                                  ) : null}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-xs font-semibold">
                                    {pieza.nombre}
                                  </span>
                                  <span className="block font-mono text-[8px] uppercase tracking-[0.1em] text-cream/35">
                                    {(pieza.factor * 100).toFixed(1)}% del área
                                  </span>
                                </span>
                                <span className="shrink-0 font-mono text-[10px] text-cream/70">
                                  {formatearUSD(precioPieza(pieza.id))}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}

                {paso === 4 && resultado && vehiculo ? (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="eyebrow text-cream/35">Total estimado</p>
                        <p className="display mt-1 text-5xl font-extrabold sm:text-6xl">
                          {formatearUSD(total)}
                        </p>
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/35">
                          Rango {formatearUSD(resultado.rango.min)} –{" "}
                          {formatearUSD(resultado.rango.max)}
                        </p>
                      </div>
                      <div className="border border-line-dark bg-dark px-4 py-3">
                        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/35">
                          Vehículo
                        </p>
                        <p className="mt-1 font-display text-sm font-bold">
                          {vehiculo.marca} {vehiculo.modelo}
                        </p>
                        <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-cream/35">
                          {vehiculo.anio} · {CATEGORIA_LABEL[vehiculo.categoria]} ·{" "}
                          {resultado.area} m²
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
                      <div className="border border-line-dark bg-dark">
                        <div className="flex items-center justify-between border-b border-line-dark px-4 py-3">
                          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/35">
                            Desglose
                          </span>
                          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-steel-bright">
                            {modo === "paquete" ? "Paquete" : "Por pieza"}
                          </span>
                        </div>
                        <div className="divide-y divide-line-dark">
                          {modo === "paquete" ? (
                            <>
                              <Fila
                                etiqueta={`Materiales · ${resultado.area} m² × $${TARIFAS_PINTURA[tipoPintura].precio}`}
                                valor={formatearUSD(resultado.paquete.material)}
                              />
                              <Fila
                                etiqueta="Mano de obra y preparación"
                                valor={formatearUSD(resultado.paquete.manoObra)}
                              />
                              <Fila
                                etiqueta="Insumos y consumibles"
                                valor={formatearUSD(resultado.paquete.insumos)}
                              />
                              <Fila
                                etiqueta="Sumando las 11 piezas"
                                valor={formatearUSD(
                                  resultado.paquete.referenciaPiezas,
                                )}
                                tenue
                              />
                              <Fila
                                etiqueta="Ahorro por paquete"
                                valor={`−${resultado.paquete.ahorroPorcentaje}%`}
                                acento
                              />
                            </>
                          ) : (
                            <>
                              {resultado.lineas.map((linea) => (
                                <Fila
                                  key={linea.id}
                                  etiqueta={`${linea.nombre} ×${linea.cantidad}`}
                                  valor={formatearUSD(linea.total)}
                                />
                              ))}
                              <Fila
                                etiqueta="Subtotal piezas"
                                valor={formatearUSD(resultado.subtotalPiezas)}
                                acento
                              />
                            </>
                          )}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="border border-steel-bright bg-steel/15 p-4">
                          <div className="flex items-center gap-2">
                            <CreditCard
                              size={15}
                              aria-hidden
                              className="text-steel-bright"
                            />
                            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-steel-bright">
                              Plan Cashea
                            </p>
                          </div>
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            <div>
                              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-cream/40">
                                Inicial 30%
                              </p>
                              <p className="display text-lg font-bold">
                                {formatearUSD(resultado.cashea.inicial)}
                              </p>
                            </div>
                            <div>
                              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-cream/40">
                                3 cuotas de
                              </p>
                              <p className="display text-lg font-bold">
                                {formatearUSD(resultado.cashea.cuotas[0])}
                              </p>
                            </div>
                          </div>
                          <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.1em] text-cream/35">
                            {resultado.cashea.cuotas
                              .map((cuota) => formatearUSD(cuota))
                              .join(" · ")}
                          </p>
                          <p className="mt-2 text-[10px] leading-relaxed text-cream/40">
                            Sujeto a aprobación de Cashea. Sin intereses.
                          </p>
                        </div>

                        {guardada ? (
                          <div className="border border-emerald-500/60 bg-emerald-500/10 p-4">
                            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                              <BadgeCheck size={16} aria-hidden />
                              Cotización guardada
                            </p>
                            <p className="mt-2 font-mono text-lg font-bold tracking-[0.08em] text-cream">
                              {guardada.codigo}
                            </p>
                            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-emerald-200/60">
                              Guardada en este navegador
                            </p>
                            <button
                              type="button"
                              onClick={copiarResumen}
                              className="mt-2 inline-flex items-center gap-1.5 border border-emerald-500/50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-200 hover:bg-emerald-500/10"
                            >
                              <Copy size={12} aria-hidden />
                              {copiado ? "Copiado" : "Copiar resumen"}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={guardar}
                            className="flex w-full items-center justify-center gap-2 border-[1.5px] border-cream bg-cream px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink shadow-[4px_4px_0_0_#1E3A8A] transition-all hover:bg-paper active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                          >
                            <ShieldCheck size={15} aria-hidden />
                            Guardar cotización
                          </button>
                        )}

                        <a
                          href={whatsapp}
                          target="_blank"
                          rel="noreferrer"
                          className="flex w-full items-center justify-center gap-2 border border-line-dark bg-dark px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cream/80 transition-colors hover:border-cream hover:text-cream"
                        >
                          <MessageCircle size={15} aria-hidden />
                          Enviar por WhatsApp
                        </a>

                        <button
                          type="button"
                          onClick={reiniciar}
                          className="flex w-full items-center justify-center gap-2 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/40 transition-colors hover:text-cream"
                        >
                          <RotateCcw size={12} aria-hidden />
                          Nueva cotización
                        </button>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 border border-line-dark bg-dark p-4 text-[11px] leading-relaxed text-cream/40">
                      <ShieldCheck
                        size={15}
                        aria-hidden
                        className="mt-0.5 shrink-0 text-steel-bright"
                      />
                      Estimado referencial en USD. El monto final se confirma
                      después de la inspección física. Incluye garantía escrita de
                      12 meses en mano de obra y acabado.
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-line-dark px-5 py-4">
                <button
                  type="button"
                  onClick={() => setPaso(Math.max(1, paso - 1))}
                  disabled={paso === 1}
                  className="inline-flex items-center gap-1.5 border border-line-dark px-4 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-cream/60 transition-colors hover:border-cream hover:text-cream disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowLeft size={13} aria-hidden />
                  Atrás
                </button>
                {paso < 4 ? (
                  <button
                    type="button"
                    onClick={continuar}
                    disabled={!puedeAvanzar}
                    className="inline-flex items-center gap-1.5 border-[1.5px] border-cream bg-cream px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink shadow-[3px_3px_0_0_#1E3A8A] transition-all hover:bg-paper active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Continuar
                    <ArrowRight size={14} aria-hidden />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-steel-bright">
                    <CircleCheck size={13} aria-hidden />
                    Listo para guardar
                  </span>
                )}
              </div>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 border border-line-dark bg-dark-2">
              <div className="flex items-center justify-between border-b border-line-dark px-4 py-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/50">
                  Resumen
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-cream/35">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 animate-blink bg-steel-bright"
                  />
                  En vivo
                </span>
              </div>

              <div className="p-4">
                {vehiculo ? (
                  <div className="border border-line-dark bg-dark p-3">
                    <p className="font-display text-sm font-bold">
                      {vehiculo.marca} {vehiculo.modelo}
                    </p>
                    <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-cream/35">
                      {vehiculo.anio} · {CATEGORIA_LABEL[vehiculo.categoria]}
                    </p>
                  </div>
                ) : (
                  <div className="border border-dashed border-line-dark bg-dark p-4 text-center">
                    <Car
                      size={22}
                      aria-hidden
                      className="mx-auto text-cream/25"
                    />
                    <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-cream/35">
                      Sin vehículo seleccionado
                    </p>
                  </div>
                )}

                <div className="mt-4 space-y-2.5">
                  <ResumenFila
                    etiqueta="Acabado"
                    valor={TARIFAS_PINTURA[tipoPintura].nombre}
                  />
                  <ResumenFila
                    etiqueta="Daño"
                    valor={MULTIPLICADOR_DANO[tipoDano].nombre}
                  />
                  <ResumenFila
                    etiqueta="Alcance"
                    valor={
                      modo === "paquete"
                        ? "Paquete completo"
                        : `${piezas.length} pieza(s)`
                    }
                  />
                  <ResumenFila
                    etiqueta="Superficie"
                    valor={resultado ? `${resultado.area} m²` : "—"}
                  />
                </div>

                <div className="mt-4 border-t border-line-dark pt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cream/40">
                      Total estimado
                    </span>
                    <span className="display text-3xl font-extrabold">
                      {formatearUSD(total)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-right font-mono text-[8px] uppercase tracking-[0.1em] text-cream/30">
                    {resultado
                      ? `${formatearUSD(resultado.rango.min)} – ${formatearUSD(resultado.rango.max)}`
                      : "Selecciona un vehículo"}
                  </p>
                </div>

                <div className="mt-4 border border-steel-bright/40 bg-steel/15 p-3">
                  <div className="flex items-center gap-2 text-steel-bright">
                    <CreditCard size={13} aria-hidden />
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em]">
                      Cashea
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-cream/55">
                    {resultado
                      ? `${formatearUSD(resultado.cashea.inicial)} inicial + 3× ${formatearUSD(resultado.cashea.cuotas[0])}`
                      : "30% inicial + 3 cuotas"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={paso < 4 ? continuar : guardar}
                  disabled={!puedeAvanzar}
                  className="mt-4 flex w-full items-center justify-center gap-2 border-[1.5px] border-cream bg-cream px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink shadow-[3px_3px_0_0_#1E3A8A] transition-all hover:bg-paper active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {paso < 4 ? (
                    <>
                      Continuar
                      <ArrowRight size={14} aria-hidden />
                    </>
                  ) : guardada ? (
                    <>
                      <BadgeCheck size={14} aria-hidden />
                      {guardada.codigo}
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={14} aria-hidden />
                      Guardar
                    </>
                  )}
                </button>

                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 flex w-full items-center justify-center gap-2 border border-line-dark px-4 py-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-cream/60 transition-colors hover:border-cream hover:text-cream"
                >
                  <MessageCircle size={13} aria-hidden />
                  WhatsApp
                </a>

                <p className="mt-3 text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-cream/25">
                  Precios referenciales · No incluye IVA
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-dark bg-dark/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/40">
              Total estimado
            </p>
            <p className="display text-2xl font-extrabold leading-tight">
              {formatearUSD(total)}
            </p>
          </div>
          <button
            type="button"
            onClick={paso < 4 ? continuar : guardar}
            disabled={!puedeAvanzar}
            className="inline-flex items-center gap-2 border-[1.5px] border-cream bg-cream px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink shadow-[3px_3px_0_0_#1E3A8A] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-30"
          >
            {paso < 4 ? "Continuar" : guardada ? "Guardada" : "Guardar"}
            <ArrowRight size={14} aria-hidden />
          </button>
        </div>
      </div>
    </>
  );
}

function Fila({
  etiqueta,
  valor,
  tenue = false,
  acento = false,
}: {
  etiqueta: string;
  valor: string;
  tenue?: boolean;
  acento?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2.5">
      <span
        className={`text-[11px] ${
          tenue
            ? "text-cream/30 line-through"
            : acento
              ? "font-semibold text-steel-bright"
              : "text-cream/60"
        }`}
      >
        {etiqueta}
      </span>
      <span
        className={`shrink-0 font-mono text-[11px] ${
          acento ? "text-steel-bright" : tenue ? "text-cream/30" : "text-cream/80"
        }`}
      >
        {valor}
      </span>
    </div>
  );
}

function ResumenFila({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-cream/35">
        {etiqueta}
      </span>
      <span className="text-right text-[11px] text-cream/70">{valor}</span>
    </div>
  );
}
