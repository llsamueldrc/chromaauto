import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Check, ScanLine, Thermometer } from "lucide-react";
import { ButtonLink } from "@/components/shared/ButtonLink";

const stats = [
  { valor: "12+", label: "Años de oficio" },
  { valor: "4.800+", label: "Vehículos entregados" },
  { valor: "98%", label: "Entregas a tiempo" },
  { valor: "3", label: "Sedes en Venezuela" },
];

const garantias = [
  "Cabina presurizada y horno a 60°C",
  "Match de color con espectrofotómetro",
  "Garantía escrita de 12 meses",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink">
      <div aria-hidden className="absolute inset-0 surface-grid" />
      <div
        aria-hidden
        className="absolute -left-32 top-40 hidden h-72 w-72 rotate-12 border border-ink/15 bg-red/5 lg:block"
      />

      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-5 pb-12 pt-10 sm:px-8 lg:grid-cols-[1.03fr_0.97fr] lg:items-center lg:gap-16 lg:px-12 lg:pb-20 lg:pt-14">
        <div className="reveal">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="eyebrow flex items-center gap-2 text-muted">
              <span className="h-2 w-2 animate-blink bg-red" aria-hidden />
              Agenda de diciembre abierta
            </span>
            <span aria-hidden className="hidden h-3 w-px bg-line sm:block" />
            <span className="eyebrow text-muted">Caracas · Venezuela</span>
          </div>

          <h1 className="display mt-7 text-[clamp(3.4rem,9vw,7.6rem)] font-extrabold">
            Tu carro,
            <br />
            otra vez
            <br />
            <span className="relative inline-block">
              <span className="relative z-10 text-steel">nuevo.</span>
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 z-0 h-4 w-full bg-steel/15 sm:h-6"
              />
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            No pintamos para tapar. Preparamos cada panel, medimos el color y
            curamos en horno para que el resultado se vea —y dure— como salido de
            fábrica.
          </p>

          <ul className="mt-6 grid gap-2.5">
            {garantias.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-ink-soft">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-ink bg-steel text-cream">
                  <Check size={12} strokeWidth={3} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/cotizador" tamano="lg">
              Cotizar mi vehículo
              <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden />
            </ButtonLink>
            <ButtonLink href="#proceso" variante="outline" tamano="lg">
              Ver el proceso
              <ArrowDownRight size={16} strokeWidth={2.5} aria-hidden />
            </ButtonLink>
          </div>

          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Precios de referencia en USD · Financiamiento Cashea disponible
          </p>
        </div>

        <div className="relative reveal reveal-2">
          <div
            aria-hidden
            className="absolute -left-3 -top-3 h-full w-full border-[1.5px] border-ink bg-steel"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden border-[1.5px] border-ink bg-cream-2 sm:aspect-[5/5] lg:aspect-[4/5]">
            <Image
              src="/images/hero.jpg"
              alt="Vehículo blanco dentro de la cabina de pintura de ChromaAuto"
              fill
              preload
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent"
            />

            <div className="absolute left-4 top-4 flex items-center gap-2 border border-cream/40 bg-dark/70 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-cream backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-blink bg-red" aria-hidden />
              Cabina 01 · En proceso
            </div>

            <div className="absolute inset-x-4 bottom-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-cream/60">
                Proyecto CA-2026-014
              </p>
              <p className="display mt-1 text-2xl font-bold text-cream sm:text-3xl">
                Toyota Corolla · Bicapa
              </p>
            </div>
          </div>

          <div className="absolute -right-2 top-6 hidden border-[1.5px] border-ink bg-cream px-4 py-3 shadow-[4px_4px_0_0_#141414] sm:block">
            <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
              <ScanLine size={13} aria-hidden /> Match de color
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">
              ΔE &lt; 1.5
            </p>
          </div>

          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 border-[1.5px] border-ink bg-steel px-4 py-3 text-cream shadow-[4px_4px_0_0_#141414]">
            <Thermometer size={18} aria-hidden />
            <div>
              <p className="font-display text-lg font-bold leading-none">60°C</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/70">
                Horneado
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-ink bg-cream-2">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`border-ink px-5 py-6 sm:px-8 ${
                index % 2 === 1 ? "border-l" : ""
              } ${index >= 2 ? "border-t" : ""} ${
                index === 2 ? "lg:border-l" : ""
              } ${index > 0 ? "lg:border-l lg:border-t-0" : ""}`}
            >
              <p className="display text-3xl font-extrabold text-ink sm:text-4xl">
                {stat.valor}
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
