import type { Metadata } from "next";
import Image from "next/image";
import {
  Check,
  MapPin,
  Quote,
  Target,
  Users,
  Wrench,
} from "lucide-react";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { RuleLabel, SectionTag } from "@/components/shared/SectionTag";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce ChromaAuto: un estudio automotriz venezolano con 12 años devolviendo forma, color y confianza a los vehículos.",
};

const estadisticas = [
  { valor: "12", label: "Años de oficio" },
  { valor: "4.800+", label: "Vehículos entregados" },
  { valor: "24", label: "Personas en el equipo" },
  { valor: "3", label: "Sedes en Venezuela" },
];

const valores = [
  {
    titulo: "Precisión",
    texto:
      "Medimos superficie, color y espesor. Lo que no se mide, no se controla.",
    icono: Target,
  },
  {
    titulo: "Transparencia",
    texto:
      "Rastreo en línea, fotos por etapa y un presupuesto que no cambia sin avisarte.",
    icono: Check,
  },
  {
    titulo: "Respeto",
    texto:
      "Tu carro entra como propio. Protegemos, cubrimos y documentamos cada paso.",
    icono: Users,
  },
  {
    titulo: "Obsesión",
    texto:
      "El detalle final es lo que separa un trabajo bueno de uno memorable.",
    icono: Wrench,
  },
];

const historia = [
  {
    anio: "2014",
    texto: "Nace ChromaAuto en Los Ruices con tres personas y un galpón.",
  },
  {
    anio: "2018",
    texto: "Instalamos nuestra primera cabina presurizada con horno propio.",
  },
  {
    anio: "2021",
    texto: "Abrimos Valencia y estandarizamos el proceso de cinco etapas.",
  },
  {
    anio: "2024",
    texto: "Llegamos a Maracaibo y superamos los 4.000 vehículos entregados.",
  },
  {
    anio: "2026",
    texto: "Hoy: 24 personas, tres sedes y el mismo estándar de siempre.",
  },
];

const equipo = [
  {
    nombre: "Jesús Méndez",
    rol: "Director técnico",
    nota: "30 años en latonería y restauración.",
    iniciales: "JM",
  },
  {
    nombre: "Marielys Pérez",
    rol: "Jefa de cabina",
    nota: "Especialista en tricapa y acabados mate.",
    iniciales: "MP",
  },
  {
    nombre: "Andrés Rivas",
    rol: "Coordinador de latonería",
    nota: "Estructuras, clásicos y vehículos comerciales.",
    iniciales: "AR",
  },
  {
    nombre: "Daniela Soto",
    rol: "Atención al cliente",
    nota: "Tu primer contacto y seguimiento de la orden.",
    iniciales: "DS",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title={
          <>
            No somos un taller.
            <br />
            Somos un <span className="text-steel">estudio.</span>
          </>
        }
        description="Un equipo obsesionado con la forma, el color y el detalle. Doce años devolviendo vehículos a su mejor versión en Venezuela."
      />

      <section className="border-b border-ink py-14 sm:py-18 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12">
          <div>
            <RuleLabel numero="01">Manifiesto</RuleLabel>
            <h2 className="display mt-6 max-w-xl text-[clamp(2.2rem,4.6vw,3.9rem)] font-extrabold">
              Devolver la forma.
              <br />
              Después, el color.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">
              En 2014 abrimos un galpón en Los Ruices con una idea simple: pintar
              un carro no es tapar un golpe, es devolverle la forma, el color y
              la confianza a su dueño.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">
              Doce años después seguimos midiendo el color con espectrofotómetro,
              documentando cada etapa y entregando con garantía escrita. No
              competimos por ser el taller más barato; competimos por ser el que
              menos te hace volver.
            </p>
            <div className="mt-7 flex items-start gap-3 border-l-2 border-steel pl-4">
              <Quote size={18} aria-hidden className="mt-1 shrink-0 text-steel" />
              <p className="font-display text-base font-semibold italic text-ink sm:text-lg">
                “Si no lo dejarías en tu propio carro, no sale de aquí.”
              </p>
            </div>
            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              — El equipo ChromaAuto
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <figure className="relative col-span-2 aspect-[16/10] overflow-hidden border-[1.5px] border-ink shadow-[5px_5px_0_0_#1E3A8A]">
              <Image
                src="/images/body.jpg"
                alt="Carrocería en preparación dentro del taller ChromaAuto"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <div>
                  <p className="display text-lg font-bold text-cream">
                    El galpón
                  </p>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-cream/60">
                    Los Ruices · Caracas
                  </p>
                </div>
                <MapPin size={16} aria-hidden className="text-cream/70" />
              </figcaption>
            </figure>
            <figure className="relative aspect-square overflow-hidden border-[1.5px] border-ink shadow-[4px_4px_0_0_#141414]">
              <Image
                src="/images/detail.jpg"
                alt="Detalle de pulitura de pintura automotriz"
                fill
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="object-cover"
              />
            </figure>
            <figure className="relative aspect-square overflow-hidden border-[1.5px] border-ink shadow-[4px_4px_0_0_#141414]">
              <Image
                src="/images/spray.jpg"
                alt="Técnico aplicando pintura en cabina"
                fill
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="object-cover"
              />
              <span className="absolute left-2 top-2 border border-cream/40 bg-dark/60 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-cream backdrop-blur-sm">
                Cabina 60°C
              </span>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-dark text-cream">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 lg:grid-cols-4">
          {estadisticas.map((item, index) => (
            <div
              key={item.label}
              className={`border-line-dark px-5 py-8 sm:px-8 ${
                index % 2 === 1 ? "border-l" : ""
              } ${index >= 2 ? "border-t" : ""} ${
                index > 0 ? "lg:border-l lg:border-t-0" : ""
              }`}
            >
              <p className="display text-4xl font-extrabold sm:text-5xl">
                {item.valor}
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-cream/40">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-ink py-14 sm:py-18 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <SectionTag>Lo que nos mueve</SectionTag>
              <h2 className="display mt-5 max-w-2xl text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold">
                Cuatro reglas
                <br />
                no negociables.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
              No son valores de pared. Son filtros que aplicamos antes de
              entregar cualquier vehículo.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((valor, index) => {
              const Icono = valor.icono;
              return (
                <article
                  key={valor.titulo}
                  className={`border-[1.5px] border-ink p-5 shadow-[4px_4px_0_0_#141414] ${
                    index === 1 ? "bg-steel text-cream" : "bg-paper text-ink"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center border ${
                        index === 1
                          ? "border-cream/30 bg-cream/10 text-cream"
                          : "border-ink bg-cream text-steel"
                      }`}
                    >
                      <Icono size={18} aria-hidden />
                    </span>
                    <span
                      className={`font-mono text-[9px] ${
                        index === 1 ? "text-cream/40" : "text-muted"
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="display mt-8 text-xl font-bold">
                    {valor.titulo}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      index === 1 ? "text-cream/65" : "text-muted"
                    }`}
                  >
                    {valor.texto}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-ink bg-cream-2 py-14 sm:py-18 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTag>Historia</SectionTag>
            <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold">
              Doce años,
              <br />
              cinco hitos.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              Crecimos sin cambiar el estándar: primero el proceso, después el
              metro cuadrado.
            </p>
          </div>

          <ol className="relative">
            <span
              aria-hidden
              className="absolute bottom-4 left-[19px] top-4 w-px bg-line"
            />
            {historia.map((item) => (
              <li
                key={item.anio}
                className="relative flex gap-5 border-b border-line py-5 first:pt-0 last:border-b-0"
              >
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center border-[1.5px] border-ink bg-steel font-mono text-[9px] font-bold text-cream">
                  {item.anio.slice(2)}
                </span>
                <div className="pt-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    {item.anio}
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-ink">
                    {item.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-ink py-14 sm:py-18 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <SectionTag>Equipo</SectionTag>
              <h2 className="display mt-5 max-w-2xl text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold">
                Manos que
                <br />
                firman el trabajo.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
              Un equipo pequeño, especializado y con nombre. Cada orden tiene un
              responsable directo.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {equipo.map((persona) => (
              <article
                key={persona.nombre}
                className="group border-[1.5px] border-ink bg-paper shadow-[4px_4px_0_0_#141414]"
              >
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b-[1.5px] border-ink bg-cream-2">
                  <span className="display text-5xl font-extrabold text-steel/20 transition-transform duration-300 group-hover:scale-110">
                    {persona.iniciales}
                  </span>
                  <span
                    aria-hidden
                    className="absolute -right-5 -top-5 h-16 w-16 rotate-12 border border-ink/10 bg-red/5"
                  />
                  <span className="absolute bottom-2 left-2 border border-ink bg-cream px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-muted">
                    ChromaAuto
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-bold">
                    {persona.nombre}
                  </h3>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-steel">
                    {persona.rol}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {persona.nota}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Trabaja con nosotros"
        titulo="Trae tu carro al estudio."
        descripcion="Cotiza en línea o agenda una inspección sin costo. Te mostramos el proceso completo antes de tocar un solo panel."
        primarioHref="/cotizador"
        primarioLabel="Cotizar mi vehículo"
      />
    </>
  );
}
