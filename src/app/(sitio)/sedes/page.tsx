import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { SectionTag } from "@/components/shared/SectionTag";

export const metadata: Metadata = {
  title: "Sedes",
  description:
    "Visita nuestras sedes en Caracas, Valencia y Maracaibo. Pintura, latonería y detailing con el mismo estándar de proceso.",
};

const sedes = [
  {
    nombre: "Sede Los Ruices",
    ciudad: "Caracas, Miranda",
    tipo: "Sede principal",
    direccion: "Av. Principal de Los Ruices, Galpón 12",
    telefono: "+58 412-123-4567",
    horario: "Lun–Vie 8:00–17:30 · Sáb 8:00–13:00",
    servicios: ["Pintura", "Latonería", "Detailing", "Cabina"],
    imagen: "/images/spray.jpg",
    alt: "Cabina de pintura de la sede Los Ruices",
    mapa:
      "https://www.google.com/maps/search/?api=1&query=Av.+Principal+de+Los+Ruices,+Caracas",
    destacada: true,
  },
  {
    nombre: "Sede San Diego",
    ciudad: "Valencia, Carabobo",
    tipo: "Latonería y flotas",
    direccion: "Av. Circunvalación, Zona Industrial San Diego",
    telefono: "+58 424-234-5678",
    horario: "Lun–Vie 8:00–17:00 · Sáb 8:00–12:00",
    servicios: ["Latonería", "Pintura", "Flotas"],
    imagen: "/images/body.jpg",
    alt: "Área de preparación de carrocería en la sede San Diego",
    mapa:
      "https://www.google.com/maps/search/?api=1&query=Zona+Industrial+San+Diego,+Valencia",
    destacada: false,
  },
  {
    nombre: "Sede Cecilio Acosta",
    ciudad: "Maracaibo, Zulia",
    tipo: "Detailing y pintura",
    direccion: "Av. Cecilio Acosta, C.C. Galerías, local 4",
    telefono: "+58 414-345-6789",
    horario: "Lun–Vie 8:30–17:30 · Sáb 8:30–13:00",
    servicios: ["Detailing", "Pintura", "Polarizado"],
    imagen: "/images/detail.jpg",
    alt: "Detalle de pulitura de pintura en la sede Cecilio Acosta",
    mapa:
      "https://www.google.com/maps/search/?api=1&query=Av.+Cecilio+Acosta,+Maracaibo",
    destacada: false,
  },
];

const amenidades = [
  "Cabina presurizada y horno a 60°C",
  "Espectrofotómetro de color",
  "Sala de espera climatizada",
  "WiFi y café para clientes",
  "Estacionamiento vigilado",
  "Reportes por WhatsApp",
  "Seguro de vehículo en custodia",
  "Garantía escrita de 12 meses",
];

export default function SedesPage() {
  return (
    <>
      <PageHero
        eyebrow="Sedes"
        title={
          <>
            Tres sedes.
            <br />
            El mismo <span className="text-steel">estándar.</span>
          </>
        }
        description="Caracas, Valencia y Maracaibo. Diferentes direcciones, un mismo proceso de inspección, preparación y control de calidad."
      />

      <section className="border-b border-ink py-14 sm:py-18 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-5 lg:grid-cols-3">
            {sedes.map((sede, index) => (
              <article
                key={sede.nombre}
                className={`flex flex-col border-[1.5px] border-ink shadow-[5px_5px_0_0_#141414] ${
                  sede.destacada ? "bg-dark text-cream" : "bg-paper text-ink"
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b-[1.5px] border-ink">
                  <Image
                    src={sede.imagen}
                    alt={sede.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent"
                  />
                  <span className="absolute left-3 top-3 border border-cream/40 bg-dark/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-cream backdrop-blur-sm">
                    {sede.tipo}
                  </span>
                  <span className="absolute right-3 top-3 font-display text-3xl font-extrabold text-cream/80">
                    0{index + 1}
                  </span>
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="display text-xl font-extrabold text-cream">
                      {sede.nombre}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/60">
                      {sede.ciudad}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <ul className="space-y-3 text-xs">
                    <li className="flex items-start gap-2.5">
                      <MapPin
                        size={14}
                        aria-hidden
                        className={`mt-0.5 shrink-0 ${
                          sede.destacada ? "text-steel-bright" : "text-steel"
                        }`}
                      />
                      <span className={sede.destacada ? "text-cream/70" : "text-ink-soft"}>
                        {sede.direccion}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Phone
                        size={14}
                        aria-hidden
                        className={`mt-0.5 shrink-0 ${
                          sede.destacada ? "text-steel-bright" : "text-steel"
                        }`}
                      />
                      <a
                        href={`tel:${sede.telefono.replace(/[^+\d]/g, "")}`}
                        className={`transition-colors ${
                          sede.destacada
                            ? "text-cream/70 hover:text-cream"
                            : "text-ink-soft hover:text-ink"
                        }`}
                      >
                        {sede.telefono}
                      </a>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Clock
                        size={14}
                        aria-hidden
                        className={`mt-0.5 shrink-0 ${
                          sede.destacada ? "text-steel-bright" : "text-steel"
                        }`}
                      />
                      <span className={sede.destacada ? "text-cream/70" : "text-ink-soft"}>
                        {sede.horario}
                      </span>
                    </li>
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {sede.servicios.map((servicio) => (
                      <span
                        key={servicio}
                        className={`border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] ${
                          sede.destacada
                            ? "border-line-dark text-cream/60"
                            : "border-line text-muted"
                        }`}
                      >
                        {servicio}
                      </span>
                    ))}
                  </div>

                  <a
                    href={sede.mapa}
                    target="_blank"
                    rel="noreferrer"
                    className={`group mt-5 inline-flex items-center gap-1.5 border-t pt-4 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] ${
                      sede.destacada
                        ? "border-line-dark text-cream/70 hover:text-cream"
                        : "border-line text-ink-soft hover:text-ink"
                    }`}
                  >
                    Ver mapa
                    <ArrowUpRight
                      size={13}
                      aria-hidden
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-cream-2 py-14 sm:py-18 lg:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-12">
          <div>
            <SectionTag>En cada galpón</SectionTag>
            <h2 className="display mt-5 text-[clamp(2.2rem,4.5vw,3.8rem)] font-extrabold">
              Lo mismo, sin
              <br />
              importar la sede.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
              El estándar no depende del metro cuadrado. Cada sede opera con el
              mismo checklist, los mismos insumos y el mismo control de calidad.
            </p>
            <div className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              <Sparkles size={14} aria-hidden className="text-steel" />
              Atención con cita previa recomendada
            </div>
          </div>

          <ul className="grid gap-2 sm:grid-cols-2">
            {amenidades.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 border-[1.5px] border-ink bg-paper px-3 py-3 text-xs shadow-[3px_3px_0_0_#141414]"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-ink bg-steel text-cream">
                  <Check size={11} strokeWidth={3} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        eyebrow="Visítanos"
        titulo="Agenda una inspección."
        descripcion="Elige tu sede y coordinamos una revisión sin costo. Te decimos qué necesita tu vehículo antes de cualquier presupuesto."
        primarioHref="/contacto"
        primarioLabel="Agendar visita"
      />
    </>
  );
}
