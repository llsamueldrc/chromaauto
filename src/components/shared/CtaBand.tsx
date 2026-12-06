import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/shared/ButtonLink";

export function CtaBand({
  eyebrow = "Siguiente paso",
  titulo = "Devuélvele el color.",
  descripcion = "Cotiza en menos de un minuto o escríbenos para coordinar una inspección sin costo en cualquiera de nuestras sedes.",
  primarioHref = "/cotizador",
  primarioLabel = "Cotizar mi vehículo",
  secundarioHref = "https://wa.me/584121234567",
  secundarioLabel = "WhatsApp",
}: {
  eyebrow?: string;
  titulo?: string;
  descripcion?: string;
  primarioHref?: string;
  primarioLabel?: string;
  secundarioHref?: string;
  secundarioLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden border-y border-ink bg-steel text-cream">
      <div aria-hidden className="absolute inset-0 surface-grid-dark" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-20 select-none font-display text-[14rem] font-extrabold leading-none text-cream/[0.04] lg:text-[22rem]"
      >
        CA
      </div>
      <div className="relative mx-auto flex max-w-[1400px] flex-col justify-between gap-8 px-5 py-14 sm:px-8 lg:flex-row lg:items-end lg:px-12 lg:py-20">
        <div>
          <p className="eyebrow text-cream/60">{eyebrow}</p>
          <h2 className="display mt-4 max-w-2xl text-[clamp(2.6rem,6vw,5.2rem)] font-extrabold">
            {titulo}
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/70 sm:text-base">
            {descripcion}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={primarioHref} variante="light" tamano="lg">
            {primarioLabel}
            <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden />
          </ButtonLink>
          <a
            href={secundarioHref}
            target={secundarioHref.startsWith("http") ? "_blank" : undefined}
            rel={secundarioHref.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex items-center justify-center gap-2 border-[1.5px] border-cream px-7 py-4 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-cream shadow-[4px_4px_0_0_#141414] transition-transform hover:bg-cream/10 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            <MessageCircle size={16} aria-hidden />
            {secundarioLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
