"use client";

import { useState } from "react";
import {
  Calendar,
  Car,
  Check,
  CircleAlert,
  Clock,
  MapPin,
  MessageCircle,
  ScanLine,
  Search,
  Wrench,
} from "lucide-react";
import {
  ETAPAS,
  etapaActual,
  normalizarPlaca,
  progreso,
} from "@/lib/tracking";
import type { OrdenPublica } from "@/lib/types";

const DEMOS = [
  { placa: "AB123CD", codigo: "CA-2026-7K4M2P" },
  { placa: "XY987ZW", codigo: "CA-2026-9QX8RT" },
  { placa: "TR456KL", codigo: "CA-2026-3HN6WZ" },
];

export function RastreoClient() {
  const [placa, setPlaca] = useState("");
  const [codigo, setCodigo] = useState("");
  const [orden, setOrden] = useState<OrdenPublica | null>(null);
  const [error, setError] = useState("");
  const [buscado, setBuscado] = useState(false);
  const [cargando, setCargando] = useState(false);

  async function buscar(placaValor: string, codigoValor: string) {
    const placaLimpia = normalizarPlaca(placaValor);
    const codigoLimpio = codigoValor.trim().toUpperCase();

    if (!placaLimpia || !codigoLimpio) {
      setError("Ingresa la placa y el código de orden.");
      setOrden(null);
      setBuscado(true);
      return;
    }

    setCargando(true);
    setError("");

    try {
      const respuesta = await fetch("/api/tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ placa: placaLimpia, codigo: codigoLimpio }),
      });
      const cuerpo = (await respuesta.json().catch(() => ({}))) as {
        orden?: OrdenPublica;
        error?: string;
      };

      setBuscado(true);

      if (!respuesta.ok || !cuerpo.orden) {
        setOrden(null);
        setError(
          cuerpo.error ??
            "No encontramos una orden activa con esa placa y código.",
        );
        return;
      }

      setOrden(cuerpo.orden);
      setPlaca(cuerpo.orden.placa);
      setCodigo(cuerpo.orden.codigo);
    } catch {
      setBuscado(true);
      setOrden(null);
      setError(
        "No pudimos consultar la orden. Revisa tu conexión e intenta de nuevo.",
      );
    } finally {
      setCargando(false);
    }
  }

  const etapa = orden ? etapaActual(orden.etapa) : null;
  const avance = orden ? progreso(orden.etapa) : 0;

  return (
    <section className="relative border-b border-ink bg-cream-2 py-12 sm:py-16 lg:py-20">
      <div aria-hidden className="absolute inset-0 surface-grid opacity-60" />
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="border-[1.5px] border-ink bg-paper p-6 shadow-[6px_6px_0_0_#141414] sm:p-8">
            <p className="eyebrow flex items-center gap-2 text-muted">
              <ScanLine size={14} aria-hidden className="text-steel" />
              Consulta de orden
            </p>
            <h2 className="display mt-4 text-2xl font-extrabold sm:text-3xl">
              ¿Dónde está tu carro?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Ingresa la placa y el código de orden que te entregamos al recibir
              el vehículo.
            </p>

            <form
              className="mt-6 space-y-3"
              onSubmit={(event) => {
                event.preventDefault();
                buscar(placa, codigo);
              }}
            >
              <div>
                <label
                  htmlFor="placa"
                  className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted"
                >
                  Placa
                </label>
                <input
                  id="placa"
                  value={placa}
                  onChange={(event) =>
                    setPlaca(event.target.value.toUpperCase())
                  }
                  placeholder="AB123CD"
                  autoComplete="off"
                  className="mt-2 w-full border-[1.5px] border-ink bg-cream px-4 py-3 font-mono text-lg font-bold uppercase tracking-[0.18em] text-ink placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-steel"
                />
              </div>
              <div>
                <label
                  htmlFor="codigo"
                  className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted"
                >
                  Código de orden
                </label>
                <input
                  id="codigo"
                  value={codigo}
                  onChange={(event) =>
                    setCodigo(event.target.value.toUpperCase())
                  }
                  placeholder="CA-2026-7K4M2P"
                  autoComplete="off"
                  className="mt-2 w-full border-[1.5px] border-ink bg-cream px-4 py-3 font-mono text-sm font-bold uppercase tracking-[0.14em] text-ink placeholder:text-muted/40 focus:outline-none focus:ring-2 focus:ring-steel"
                />
              </div>
              <button
                type="submit"
                disabled={cargando}
                className="inline-flex w-full items-center justify-center gap-2 border-[1.5px] border-ink bg-steel px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow-[3px_3px_0_0_#141414] transition-transform hover:bg-steel-bright active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Search size={15} strokeWidth={2.5} aria-hidden />
                {cargando ? "Consultando…" : "Rastrear"}
              </button>
            </form>

            <div className="mt-6 border-t border-line pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                Datos de demostración
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DEMOS.map((item) => (
                  <button
                    key={item.codigo}
                    type="button"
                    onClick={() => {
                      setPlaca(item.placa);
                      setCodigo(item.codigo);
                      buscar(item.placa, item.codigo);
                    }}
                    className="border border-ink bg-cream px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.14em] transition-colors hover:bg-steel hover:text-cream"
                  >
                    {item.placa}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                Las órdenes nuevas pueden tardar hasta 24 horas en aparecer. Si
                no encuentras la tuya, escríbenos por WhatsApp.
              </p>
            </div>

            <div className="mt-5 flex items-start gap-2 border border-line bg-cream-2 p-3 text-[11px] leading-relaxed text-ink-soft">
              <CircleAlert size={14} aria-hidden className="mt-0.5 shrink-0 text-steel" />
              Por privacidad solo mostramos el vehículo, la etapa y los servicios
              de la orden.
            </div>
          </div>

          <div className="relative border-[1.5px] border-ink bg-dark text-cream shadow-[6px_6px_0_0_#1E3A8A]">
            {!buscado ? (
              <div className="flex h-full min-h-[440px] flex-col items-center justify-center p-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center border border-line-dark bg-dark-2 text-steel-bright">
                  <Car size={30} strokeWidth={1.5} aria-hidden />
                </span>
                <p className="display mt-5 max-w-sm text-xl font-bold">
                  Tu vehículo, visible en cada etapa.
                </p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/50">
                  Consulta el avance real del taller: recepción, latonería,
                  cabina, pulitura y entrega.
                </p>
                <div className="mt-6 flex gap-1">
                  {ETAPAS.map((item) => (
                    <span
                      key={item.id}
                      aria-hidden
                      className="h-1.5 w-8 bg-line-dark"
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {buscado && !orden && error ? (
              <div className="flex h-full min-h-[440px] flex-col items-center justify-center p-8 text-center">
                <span className="flex h-14 w-14 items-center justify-center border border-red/50 bg-red/10 text-red">
                  <CircleAlert size={26} strokeWidth={1.8} aria-hidden />
                </span>
                <p className="display mt-5 text-xl font-bold">
                  No encontramos esa orden
                </p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/50">
                  {error}
                </p>
                <a
                  href="https://wa.me/584121234567"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border border-cream/30 px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:border-cream"
                >
                  <MessageCircle size={14} aria-hidden />
                  Consultar por WhatsApp
                </a>
              </div>
            ) : null}

            {orden && etapa ? (
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cream/40">
                      {orden.codigo}
                    </p>
                    <p className="display mt-1 text-2xl font-extrabold sm:text-3xl">
                      {orden.vehiculo}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/40">
                      Placa {orden.placa}
                    </p>
                  </div>
                  <span className="border border-steel-bright bg-steel px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-cream">
                    Etapa {orden.etapa} de 5
                  </span>
                </div>

                <div className="mt-6 border border-line-dark bg-dark-2 p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-display text-lg font-bold text-steel-bright">
                      {etapa.nombre}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-cream/40">
                      {avance}% del proceso
                    </p>
                  </div>
                  <div className="mt-3 flex gap-1" aria-hidden>
                    {ETAPAS.map((item) => (
                      <span
                        key={item.id}
                        className={`h-1.5 flex-1 ${
                          item.id <= orden.etapa
                            ? "bg-steel-bright"
                            : "bg-line-dark"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-cream/50">
                    {etapa.descripcion}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="flex items-start gap-2 border border-line-dark bg-dark p-3">
                    <Calendar size={14} aria-hidden className="mt-0.5 text-steel-bright" />
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-cream/35">
                        Ingreso
                      </p>
                      <p className="text-xs font-semibold">{orden.ingreso}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 border border-line-dark bg-dark p-3">
                    <Clock size={14} aria-hidden className="mt-0.5 text-steel-bright" />
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-cream/35">
                        Entrega estimada
                      </p>
                      <p className="text-xs font-semibold">
                        {orden.entregaEstimada}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/40">
                    Línea de proceso
                  </p>
                  <ol className="mt-3">
                    {ETAPAS.map((item, index) => {
                      const completada = orden.etapa > item.id;
                      const actual = orden.etapa === item.id;
                      return (
                        <li key={item.id} className="relative flex gap-4 pb-5 last:pb-0">
                          {index < ETAPAS.length - 1 ? (
                            <span
                              aria-hidden
                              className={`absolute left-[13px] top-7 h-[calc(100%-1.25rem)] w-px ${
                                completada ? "bg-steel-bright" : "bg-line-dark"
                              }`}
                            />
                          ) : null}
                          <span
                            className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[9px] ${
                              completada
                                ? "border-steel-bright bg-steel text-cream"
                                : actual
                                  ? "border-cream bg-cream text-ink"
                                  : "border-line-dark bg-dark text-cream/30"
                            }`}
                          >
                            {completada ? (
                              <Check size={12} strokeWidth={3} aria-hidden />
                            ) : (
                              String(item.id).padStart(2, "0")
                            )}
                          </span>
                          <div className="pt-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <p
                                className={`text-sm font-semibold ${
                                  actual
                                    ? "text-cream"
                                    : completada
                                      ? "text-cream/80"
                                      : "text-cream/35"
                                }`}
                              >
                                {item.nombre}
                              </p>
                              {actual ? (
                                <span className="flex items-center gap-1 border border-steel-bright px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-steel-bright">
                                  <span
                                    aria-hidden
                                    className="h-1 w-1 animate-blink bg-steel-bright"
                                  />
                                  En curso
                                </span>
                              ) : null}
                            </div>
                            {actual ? (
                              <p className="mt-1 max-w-md text-[11px] leading-relaxed text-cream/45">
                                {item.descripcion}
                              </p>
                            ) : null}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="mt-5 border-t border-line-dark pt-4">
                  <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/40">
                    <Wrench size={12} aria-hidden />
                    Servicios de la orden
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {orden.servicios.map((servicio) => (
                      <span
                        key={servicio}
                        className="border border-line-dark bg-dark px-2 py-1 text-[10px] text-cream/60"
                      >
                        {servicio}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-cream/35">
                    <MapPin size={12} aria-hidden />
                    Sede Los Ruices, Caracas
                  </span>
                  <a
                    href={`https://wa.me/584121234567?text=${encodeURIComponent(
                      `Hola ChromaAuto, quiero consultar la orden ${orden.codigo} del vehículo ${orden.placa}.`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-cream/30 px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-cream transition-colors hover:border-cream"
                  >
                    <MessageCircle size={13} aria-hidden />
                    Consultar
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              titulo: "¿No aparece tu orden?",
              texto:
                "Puede tardar hasta 24 horas en activarse. Si es urgente, escríbenos por WhatsApp con tu placa y código.",
            },
            {
              titulo: "¿Cómo se actualiza?",
              texto:
                "Cada etapa se marca cuando el técnico cierra el checklist de esa fase. Sin atajos.",
            },
            {
              titulo: "¿Puedo cambiar la entrega?",
              texto:
                "Coordina con tu asesor asignado. La fecha estimada puede ajustarse por repuestos.",
            },
          ].map((item) => (
            <div
              key={item.titulo}
              className="border-[1.5px] border-ink bg-paper p-5 shadow-[4px_4px_0_0_#141414]"
            >
              <h3 className="font-display text-sm font-bold">{item.titulo}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {item.texto}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
