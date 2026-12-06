import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";
import { SectionTag } from "@/components/shared/SectionTag";

const piezas = [
  {
    src: "/images/body.jpg",
    alt: "Carrocería de vehículo en proceso de preparación en el taller",
    titulo: "Preparación de carrocería",
    meta: "Latonería · Caracas",
    className: "md:col-span-2 aspect-[16/10]",
    sizes: "(min-width: 1024px) 62vw, 100vw",
  },
  {
    src: "/images/spray.jpg",
    alt: "Técnico aplicando pintura a la carrocería de un vehículo",
    titulo: "Aplicación en cabina",
    meta: "Pintura · Bicapa",
    className: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 30vw, 100vw",
  },
  {
    src: "/images/bumper.jpg",
    alt: "Parachoques siendo pintado en el área de preparación",
    titulo: "Parachoques nuevo",
    meta: "Reemplazo · Calce",
    className: "aspect-square",
    sizes: "(min-width: 1024px) 30vw, 100vw",
  },
  {
    src: "/images/detail.jpg",
    alt: "Detalle de pulitura y acabado de la pintura de un automóvil",
    titulo: "Pulitura espejo",
    meta: "Detailing · Acabado",
    className: "md:col-span-2 aspect-[16/10]",
    sizes: "(min-width: 1024px) 62vw, 100vw",
  },
];

export function Gallery() {
  return (
    <section className="border-b border-ink bg-cream-2 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionTag>El taller</SectionTag>
            <h2 className="display mt-5 max-w-2xl text-[clamp(2.4rem,5vw,4.4rem)] font-extrabold">
              El detalle no
              <br />
              se improvisa.
            </h2>
          </div>
          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] sm:self-auto"
          >
            <Camera size={14} aria-hidden />
            Ver más trabajos
            <ArrowUpRight
              size={14}
              aria-hidden
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {piezas.map((pieza, index) => (
            <figure
              key={pieza.src}
              className={`group relative overflow-hidden border-[1.5px] border-ink bg-dark shadow-[5px_5px_0_0_#141414] ${pieza.className}`}
            >
              <Image
                src={pieza.src}
                alt={pieza.alt}
                fill
                sizes={pieza.sizes}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/10 to-transparent"
              />
              <span className="absolute left-3 top-3 border border-cream/30 bg-dark/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-cream backdrop-blur-sm">
                0{index + 1}
              </span>
              <figcaption className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <div>
                  <p className="display text-lg font-bold text-cream sm:text-xl">
                    {pieza.titulo}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-cream/60">
                    {pieza.meta}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-cream/30 text-cream">
                  <ArrowUpRight size={14} aria-hidden />
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
