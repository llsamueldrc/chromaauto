import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  AtSign,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Logo } from "./Logo";
import { anioActual } from "@/lib/site";

const navegacion = [
  { href: "/", label: "Inicio" },
  { href: "/cotizador", label: "Cotizador" },
  { href: "/rastreo", label: "Rastreo de orden" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/sedes", label: "Sedes" },
  { href: "/contacto", label: "Contacto" },
];

const servicios = [
  "Pintura automotriz",
  "Latonería y enderezado",
  "Detailing y pulitura",
  "Restauración de clásicos",
  "Flotas y vehículos comerciales",
];

export async function SiteFooter() {
  const anio = await anioActual();
  return (
    <footer className="relative overflow-hidden border-t-[6px] border-steel bg-dark text-cream">
      <div className="surface-grid-dark">
        <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-14 sm:px-8 lg:px-12 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr]">
            <div>
              <Logo invert />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">
                Estudio automotriz de latonería, pintura y detailing. Trabajamos
                con estándares de cabina, medición de color y obsesión por el
                detalle.
              </p>
              <div className="mt-6 flex gap-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram de ChromaAuto"
                  className="flex h-10 w-10 items-center justify-center border border-line-dark text-cream/70 transition-colors hover:border-cream hover:text-cream"
                >
                  <AtSign size={16} aria-hidden />
                </a>
                <a
                  href="https://wa.me/584121234567"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp de ChromaAuto"
                  className="flex h-10 w-10 items-center justify-center border border-line-dark text-cream/70 transition-colors hover:border-cream hover:text-cream"
                >
                  <MessageCircle size={16} aria-hidden />
                </a>
              </div>
            </div>

            <nav aria-label="Navegación del pie">
              <h2 className="eyebrow text-steel-bright">Mapa del sitio</h2>
              <ul className="mt-5 space-y-2.5">
                {navegacion.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-cream/65 transition-colors hover:text-cream"
                    >
                      {item.label}
                      <ArrowUpRight
                        size={12}
                        aria-hidden
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="eyebrow text-steel-bright">Servicios</h2>
              <ul className="mt-5 space-y-2.5">
                {servicios.map((servicio) => (
                  <li key={servicio} className="text-sm text-cream/65">
                    {servicio}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="eyebrow text-steel-bright">Taller central</h2>
              <ul className="mt-5 space-y-4 text-sm text-cream/65">
                <li className="flex gap-3">
                  <MapPin size={16} aria-hidden className="mt-0.5 shrink-0 text-cream" />
                  <span>
                    Av. Principal de Los Ruices, Galpón 12
                    <br />
                    Caracas, Miranda
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone size={16} aria-hidden className="mt-0.5 shrink-0 text-cream" />
                  <a href="tel:+584121234567" className="hover:text-cream">
                    +58 412-123-4567
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock size={16} aria-hidden className="mt-0.5 shrink-0 text-cream" />
                  <span>
                    Lun–Vie · 8:00 a 17:30
                    <br />
                    Sábado · 8:00 a 13:00
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-line-dark pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
            <p>© {anio} ChromaAuto. Todos los derechos reservados.</p>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>Precios referenciales en USD</span>
              <span aria-hidden className="hidden h-3 w-px bg-line-dark sm:block" />
              <a
                href="https://github.com/gor3a/vehicle-makes-models"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-cream/70"
              >
                Datos de vehículos · ODbL 1.0
              </a>
              <span aria-hidden className="hidden h-3 w-px bg-line-dark sm:block" />
              <span>Diseño: SA Studio</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
