import { Quote, Star } from "lucide-react";
import { SectionTag } from "@/components/shared/SectionTag";

const testimonios = [
  {
    texto:
      "Metí el carro con un golpe en la puerta y lo saqué como nuevo. El color quedó idéntico y me explicaron cada etapa del proceso.",
    nombre: "Daniela M.",
    auto: "Toyota Corolla · Caracas",
    oscuro: false,
  },
  {
    texto:
      "Trabajamos 14 camiones de la flota. Cumplieron el cronograma y el acabado aguantó el uso diario sin perder brillo.",
    nombre: "Carlos R.",
    auto: "Flota logística · Valencia",
    oscuro: true,
  },
  {
    texto:
      "La atención y el detalle son otro nivel. Me enviaron fotos en cada etapa y pude seguir todo desde el rastreo.",
    nombre: "Andrés P.",
    auto: "Mazda CX-5 · Maracaibo",
    oscuro: false,
  },
];

export function Testimonials() {
  return (
    <section className="border-b border-ink bg-cream-2 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SectionTag>Clientes</SectionTag>
            <h2 className="display mt-5 max-w-2xl text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold">
              La pintura habla.
              <br />
              Ellos también.
            </h2>
          </div>
          <div className="flex items-center gap-3 border-[1.5px] border-ink bg-cream px-4 py-3 shadow-[4px_4px_0_0_#141414]">
            <span className="display text-3xl font-extrabold">4.9</span>
            <div>
              <div className="flex gap-0.5 text-steel">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={12}
                    fill="currentColor"
                    aria-hidden
                  />
                ))}
              </div>
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                Google · 214 reseñas
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonios.map((item) => (
            <figure
              key={item.nombre}
              className={`flex flex-col justify-between border-[1.5px] border-ink p-6 shadow-[5px_5px_0_0_#141414] ${
                item.oscuro ? "bg-steel text-cream" : "bg-paper text-ink"
              }`}
            >
              <div>
                <Quote
                  size={22}
                  aria-hidden
                  className={item.oscuro ? "text-cream/40" : "text-steel"}
                />
                <blockquote className="mt-4 text-sm leading-relaxed sm:text-[15px]">
                  “{item.texto}”
                </blockquote>
              </div>
              <figcaption
                className={`mt-6 border-t pt-4 ${
                  item.oscuro ? "border-cream/20" : "border-line"
                }`}
              >
                <p className="font-display text-sm font-bold">{item.nombre}</p>
                <p
                  className={`font-mono text-[9px] uppercase tracking-[0.14em] ${
                    item.oscuro ? "text-cream/50" : "text-muted"
                  }`}
                >
                  {item.auto}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
