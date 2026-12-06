import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { cerrarSesionAction } from "./actions";

export const instant = false;

const ENLACES = [
  { href: "/admin", texto: "Resumen" },
  { href: "/admin/ordenes", texto: "Órdenes" },
];

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const usuario = await requireUser();

  const enlaces =
    usuario.role === "admin"
      ? [
          ...ENLACES,
          { href: "/admin/leads", texto: "Leads" },
          { href: "/admin/seguridad", texto: "Seguridad" },
        ]
      : ENLACES;

  return (
    <div className="min-h-screen">
      <header className="border-b border-ink bg-ink text-cream">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link
            href="/admin"
            className="font-mono text-xs font-semibold uppercase tracking-[0.16em]"
          >
            ChromaAuto · Panel
          </Link>
          <nav className="flex flex-wrap items-center gap-1">
            {enlaces.map((enlace) => (
              <Link
                key={enlace.href}
                href={enlace.href}
                className="border border-transparent px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/70 transition-colors hover:border-cream/30 hover:text-cream"
              >
                {enlace.texto}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[10px] text-cream/60 sm:inline">
              {usuario.email} · {usuario.role}
            </span>
            <form action={cerrarSesionAction}>
              <button
                type="submit"
                className="border border-cream/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cream transition-colors hover:border-cream"
              >
                Salir
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8">{children}</main>
    </div>
  );
}
