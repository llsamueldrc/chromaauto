import { ArrowUpRight, CreditCard, MessageCircle, Ruler } from "lucide-react";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { SectionTag } from "@/components/shared/SectionTag";
import { TARIFAS_PINTURA } from "@/lib/pricing";

const tarifas = [
  TARIFAS_PINTURA.bicapa,
  TARIFAS_PINTURA.tricapa,
  TARIFAS_PINTURA.mate,
  TARIFAS_PINTURA.poliuretano,
];

export function PricingTeaser() {
  return (
    <section className="border-b border-ink py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-16 lg:px-12">
        <div>
          <SectionTag>Precios claros</SectionTag>
          <h2 className="display mt-5 max-w-xl text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold">
            Sabes cuánto cuesta
            <br />
            antes de dejarlo.
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">
            El cotizador calcula según la superficie pintable del vehículo, el
            tipo de pintura y el nivel de daño. Sin llamadas, sin vueltas y sin
            sorpresas al final.
          </p>

          <div className="mt-8 divide-y divide-line border-y border-ink">
            {tarifas.map((tarifa) => (
              <div
                key={tarifa.nombre}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {tarifa.nombre}
                  </p>
                  <p className="text-xs text-muted">{tarifa.acabado}</p>
                </div>
                <p className="font-display text-lg font-bold text-steel">
                  ${tarifa.precio}
                  <span className="font-mono text-[10px] font-medium text-muted">
                    /m²
                  </span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ButtonLink href="/cotizador" tamano="lg">
              Abrir el cotizador
              <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden />
            </ButtonLink>
            <ButtonLink href="/contacto" variante="outline" tamano="lg">
              <MessageCircle size={15} aria-hidden />
              Hablar con un asesor
            </ButtonLink>
          </div>
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            Precios de referencia en USD · El monto final se confirma tras inspección
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -right-3 -top-3 h-full w-full border-[1.5px] border-ink bg-red"
          />
          <div className="relative border-[1.5px] border-ink bg-paper shadow-[6px_6px_0_0_#141414]">
            <div className="flex items-center justify-between gap-4 border-b-[1.5px] border-ink bg-dark px-5 py-4 text-cream">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cream/50">
                  Cotización de ejemplo
                </p>
                <p className="display mt-1 text-xl font-bold">
                  Toyota Corolla 2022
                </p>
              </div>
              <span className="border border-cream/30 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/70">
                Bicapa
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-start gap-3 border-b border-line pb-4">
                <Ruler size={16} aria-hidden className="mt-0.5 text-steel" />
                <div className="flex-1">
                  <p className="text-sm font-semibold">Pintura completa</p>
                  <p className="text-xs text-muted">
                    Superficie pintable estimada · 13,0 m²
                  </p>
                </div>
                <p className="font-display text-lg font-bold">$650</p>
              </div>

              <div className="mt-4 flex items-start gap-3 border-b border-line pb-4">
                <CreditCard size={16} aria-hidden className="mt-0.5 text-steel" />
                <div className="flex-1">
                  <p className="text-sm font-semibold">Cashea</p>
                  <p className="text-xs text-muted">
                    30% inicial + 3 cuotas sin interés
                  </p>
                </div>
                <p className="font-mono text-xs font-semibold">$195 + $152</p>
              </div>

              <div className="mt-4 bg-cream-2 px-4 py-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Total estimado
                  </span>
                  <span className="display text-3xl font-extrabold text-ink">
                    $650
                  </span>
                </div>
                <p className="mt-1 text-right text-[11px] text-muted">
                  Rango: $600 – $700
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                  Estimado en 15 segundos
                </span>
                <span className="flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-steel">
                  Probar
                  <ArrowUpRight size={12} aria-hidden />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
