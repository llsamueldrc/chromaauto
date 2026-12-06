import { ArrowUpRight, ScanLine } from "lucide-react";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="relative flex-1 overflow-hidden bg-cream surface-grid">
        <div className="relative mx-auto flex max-w-[1000px] flex-col items-center px-5 py-20 text-center sm:py-28">
          <p className="eyebrow flex items-center gap-2 text-muted">
            <ScanLine size={14} aria-hidden className="text-steel" />
            Error 404 · Panel no encontrado
          </p>
          <div className="relative mt-6">
            <span
              aria-hidden
              className="absolute -left-3 -top-3 h-full w-full border-[1.5px] border-ink bg-steel"
            />
            <p className="display relative border-[1.5px] border-ink bg-cream px-6 py-2 text-[clamp(6rem,20vw,14rem)] font-extrabold leading-none text-ink">
              404
            </p>
          </div>
          <h1 className="display mt-8 max-w-xl text-3xl font-extrabold sm:text-4xl">
            Esta página no está en cabina.
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
            Puede que el enlace haya cambiado o que la página ya no exista.
            Vuelve al inicio o cotiza tu vehículo en el estudio.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" tamano="lg">
              Volver al inicio
              <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden />
            </ButtonLink>
            <ButtonLink href="/cotizador" variante="outline" tamano="lg">
              Abrir cotizador
            </ButtonLink>
            <ButtonLink href="/rastreo" variante="outline" tamano="lg">
              Rastrear orden
            </ButtonLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
