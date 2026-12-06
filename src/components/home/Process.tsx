import { ArrowUpRight, CircleCheck } from "lucide-react";
import { ETAPAS } from "@/lib/tracking";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { SectionTag } from "@/components/shared/SectionTag";

const duraciones = ["Día 1", "Días 2–5", "Días 6–7", "Día 8", "Día 9"];

export function Process() {
  return (
    <section
      id="proceso"
      className="relative scroll-mt-24 overflow-hidden border-b border-ink bg-dark text-cream"
    >
      <div aria-hidden className="absolute inset-0 surface-grid-dark" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTag inverse>El proceso</SectionTag>
            <h2 className="display mt-5 text-[clamp(2.6rem,5vw,4.8rem)] font-extrabold">
              Del golpe
              <br />
              al <span className="text-steel-bright">brillo.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/60 sm:text-base">
              Cinco etapas, cero atajos. Es el mismo proceso que ves cuando
              rastreas tu orden: transparente, medible y documentado.
            </p>

            <div className="mt-8 border-[1.5px] border-line-dark bg-dark-2 p-5">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/50">
                <CircleCheck size={14} className="text-steel-bright" aria-hidden />
                Garantía de 12 meses
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">
                Cada entrega incluye garantía escrita por defectos de aplicación
                y una revisión de cortesía a los 30 días.
              </p>
            </div>

            <div className="mt-6">
              <ButtonLink href="/rastreo" variante="light" tamano="md">
                Rastrear mi orden
                <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden />
              </ButtonLink>
            </div>
          </div>

          <ol className="relative">
            <span
              aria-hidden
              className="absolute bottom-6 left-[15px] top-6 w-px bg-line-dark"
            />
            {ETAPAS.map((etapa, index) => (
              <li
                key={etapa.id}
                className="group relative flex gap-5 border-b border-line-dark py-6 first:pt-0 last:border-b-0"
              >
                <span className="relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-line-dark bg-dark font-mono text-[10px] font-semibold text-steel-bright transition-colors group-hover:border-steel-bright group-hover:bg-steel group-hover:text-cream">
                  {String(etapa.id).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="display text-xl font-bold sm:text-2xl">
                      {etapa.nombre}
                    </h3>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/40">
                      {duraciones[index]}
                    </span>
                  </div>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream/55">
                    {etapa.descripcion}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
