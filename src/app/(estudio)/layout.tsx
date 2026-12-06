import Link from "next/link";
import { ArrowLeft, ScanLine } from "lucide-react";
import { Logo } from "@/components/shared/Logo";

export default function EstudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-dark text-cream">
      <header className="sticky top-0 z-40 border-b border-line-dark bg-dark/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo invert />
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden items-center gap-2 border border-line-dark px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-cream/50 md:flex">
              <ScanLine size={12} aria-hidden />
              Estudio de cotización
            </span>
            <Link
              href="/rastreo"
              className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-cream/60 transition-colors hover:text-cream sm:block"
            >
              Rastreo
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-line-dark px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/70 transition-colors hover:border-cream hover:text-cream"
            >
              <ArrowLeft size={13} aria-hidden />
              <span className="hidden sm:inline">Volver al sitio</span>
              <span className="sm:hidden">Salir</span>
            </Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t border-line-dark px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© ChromaAuto · Estudio automotriz</p>
          <p>Precios referenciales en USD · No incluye IVA · Sujetos a inspección</p>
          <a
            href="https://github.com/gor3a/vehicle-makes-models"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-cream/70"
          >
            Datos de vehículos · ODbL 1.0
          </a>
        </div>
      </footer>
    </div>
  );
}
