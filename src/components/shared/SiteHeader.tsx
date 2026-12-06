"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Clock, Menu, MapPin, Phone, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { ButtonLink } from "./ButtonLink";
import { CasheaMark } from "./CasheaMark";
import { ThemeToggle } from "./ThemeToggle";

const enlaces = [
  { href: "/", label: "Inicio" },
  { href: "/cotizador", label: "Cotizador" },
  { href: "/rastreo", label: "Rastreo" },
  { href: "/sedes", label: "Sedes" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

function esActivo(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-cream/95 backdrop-blur-md">
      <div className="bg-steel text-cream">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-2 font-mono text-[9px] uppercase tracking-[0.16em] sm:px-8 lg:px-12">
          <span className="flex items-center gap-1.5">
            <MapPin size={11} strokeWidth={2.5} aria-hidden />
            Caracas · Valencia · Maracaibo
          </span>
          <span className="hidden items-center gap-1.5 md:flex">
            <Clock size={11} strokeWidth={2.5} aria-hidden />
            Lun–Vie 8:00–17:30 · Sáb 8:00–13:00
          </span>
          <a
            href="tel:+584121234567"
            className="flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Phone size={11} strokeWidth={2.5} aria-hidden />
            +58 412-123-4567
          </a>
        </div>
      </div>

      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Logo />

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {enlaces.map((enlace) => {
            const activo = esActivo(pathname, enlace.href);
            return (
              <Link
                key={enlace.href}
                href={enlace.href}
                className={`relative px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.13em] transition-colors ${
                  activo ? "text-steel" : "text-ink-soft hover:text-ink"
                }`}
              >
                {enlace.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-3 -bottom-0.5 h-[3px] transition-transform ${
                    activo ? "scale-x-100 bg-steel" : "scale-x-0 bg-ink"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <ButtonLink href="/cotizador" tamano="sm">
            <CasheaMark className="h-4 w-4" />
            Cotizar ahora
            <ArrowUpRight size={14} strokeWidth={2.5} aria-hidden />
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <div className="hidden min-[360px]:flex">
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={() => setAbierto(true)}
            aria-label="Abrir menú"
            aria-expanded={abierto}
            className="flex h-10 w-10 items-center justify-center border-[1.5px] border-ink bg-cream shadow-[3px_3px_0_0_#141414] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            <Menu size={20} strokeWidth={2.5} aria-hidden />
          </button>
        </div>
      </div>

      {abierto ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-cream lg:hidden">
          <div className="flex h-[72px] items-center justify-between border-b border-ink px-5">
            <Logo onNavigate={() => setAbierto(false)} />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setAbierto(false)}
                aria-label="Cerrar menú"
                className="flex h-10 w-10 items-center justify-center border-[1.5px] border-ink bg-cream shadow-[3px_3px_0_0_#141414]"
              >
                <X size={20} strokeWidth={2.5} aria-hidden />
              </button>
            </div>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-1 px-6" aria-label="Navegación móvil">
            {enlaces.map((enlace, index) => {
              const activo = esActivo(pathname, enlace.href);
              return (
                <Link
                  key={enlace.href}
                  href={enlace.href}
                  onClick={() => setAbierto(false)}
                  className="group flex items-baseline gap-4 border-b border-line py-4"
                >
                  <span className="font-mono text-[10px] text-muted">
                    0{index + 1}
                  </span>
                  <span
                    className={`display text-3xl font-extrabold ${
                      activo ? "text-steel" : "text-ink"
                    }`}
                  >
                    {enlace.label}
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden
                    className="ml-auto text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-ink bg-cream-2 px-6 py-5">
            <ButtonLink
              href="/cotizador"
              tamano="lg"
              className="w-full"
              onClick={() => setAbierto(false)}
            >
              <CasheaMark className="h-4 w-4" />
              Cotizar mi vehículo
              <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden />
            </ButtonLink>
            <p className="mt-4 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <Phone size={12} aria-hidden /> +58 412-123-4567
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
