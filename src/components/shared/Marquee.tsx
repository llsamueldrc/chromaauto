const frases = [
  "Pintura en cabina presurizada",
  "Curado a 60°C",
  "Medición de color",
  "Garantía escrita",
  "Latonería de precisión",
  "Detailing de alto nivel",
  "Cotización en USD",
  "Cashea disponible",
];

export function Marquee({ inverse = false }: { inverse?: boolean }) {
  return (
    <div
      className={`overflow-hidden border-y border-ink py-3 ${
        inverse ? "bg-dark text-cream" : "bg-steel text-cream"
      }`}
    >
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((grupo) => (
          <div
            key={grupo}
            aria-hidden={grupo === 1}
            className="flex shrink-0 items-center"
          >
            {frases.map((frase) => (
              <span
                key={`${grupo}-${frase}`}
                className="flex items-center gap-6 whitespace-nowrap px-6 font-mono text-[10px] font-semibold uppercase tracking-[0.22em]"
              >
                {frase}
                <span aria-hidden className="text-red">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
