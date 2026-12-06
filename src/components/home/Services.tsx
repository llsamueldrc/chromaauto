import Link from "next/link";
import {
  ArrowUpRight,
  Hammer,
  Paintbrush,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SectionTag } from "@/components/shared/SectionTag";

const servicios = [
  {
    numero: "01",
    titulo: "Pintura automotriz",
    descripcion:
      "Bicapa, tricapa, mate y poliuretano industrial. Preparación completa, match de color y curado en horno.",
    detalle: "Desde $42 / m²",
    icono: Paintbrush,
    href: "/cotizador",
    oscuro: false,
  },
  {
    numero: "02",
    titulo: "Latonería y enderezado",
    descripcion:
      "Golpes, abolladuras y ajuste de paneles. Recuperamos la forma con medición y acabados de precisión.",
    detalle: "Diagnóstico sin costo",
    icono: Hammer,
    href: "/contacto",
    oscuro: true,
  },
  {
    numero: "03",
    titulo: "Detailing y pulitura",
    descripcion:
      "Corrección de pintura, pulitura espejo, restauración de faros y protección cerámica de larga duración.",
    detalle: "Desde $60",
    icono: Sparkles,
    href: "/contacto",
    oscuro: false,
  },
  {
    numero: "04",
    titulo: "Flotas y comerciales",
    descripcion:
      "Camiones, pickups y flotas corporativas. Procesos por volumen, reportes y tiempos de entrega acordados.",
    detalle: "Plan a medida",
    icono: ShieldCheck,
    href: "/contacto",
    oscuro: false,
  },
];

export function Services() {
  return (
    <section className="relative border-b border-ink py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionTag>Lo que hacemos</SectionTag>
            <h2 className="display mt-5 max-w-3xl text-[clamp(2.4rem,5vw,4.6rem)] font-extrabold">
              Cuatro oficios.
              <br />
              Un mismo estándar.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft lg:pb-2">
            Cada servicio pasa por el mismo filtro: diagnóstico honesto, proceso
            documentado y control de calidad antes de la entrega.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {servicios.map((servicio) => {
            const Icono = servicio.icono;
            return (
              <Link
                key={servicio.titulo}
                href={servicio.href}
                className={`group relative flex flex-col justify-between overflow-hidden border-[1.5px] border-ink p-6 shadow-[5px_5px_0_0_#141414] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_#141414] sm:p-8 ${
                  servicio.oscuro
                    ? "bg-steel text-cream"
                    : "bg-paper text-ink"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                      servicio.oscuro ? "text-cream/50" : "text-muted"
                    }`}
                  >
                    Servicio {servicio.numero}
                  </span>
                  <span
                    className={`flex h-11 w-11 items-center justify-center border-[1.5px] ${
                      servicio.oscuro
                        ? "border-cream/30 bg-cream/10 text-cream"
                        : "border-ink bg-cream text-steel"
                    }`}
                  >
                    <Icono size={20} strokeWidth={1.8} aria-hidden />
                  </span>
                </div>

                <div className="mt-12">
                  <h3 className="display text-2xl font-extrabold sm:text-3xl">
                    {servicio.titulo}
                  </h3>
                  <p
                    className={`mt-3 max-w-md text-sm leading-relaxed ${
                      servicio.oscuro ? "text-cream/70" : "text-ink-soft"
                    }`}
                  >
                    {servicio.descripcion}
                  </p>
                  <div
                    className={`mt-6 flex items-center justify-between border-t pt-4 ${
                      servicio.oscuro ? "border-cream/20" : "border-line"
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                        servicio.oscuro ? "text-cream/60" : "text-muted"
                      }`}
                    >
                      {servicio.detalle}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                      Ver más
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2.5}
                        aria-hidden
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
