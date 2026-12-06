import Link from "next/link";

export function Logo({
  invert = false,
  className = "",
  onNavigate,
}: {
  invert?: boolean;
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="ChromaAuto, ir al inicio"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span
        aria-hidden
        className="relative inline-block h-10 w-10 shrink-0 border-2 border-ink bg-steel shadow-[3px_3px_0_0_#141414]"
      >
        <span className="absolute inset-1.5 border border-cream/40" />
        <span className="absolute -right-1.5 -top-1.5 h-3 w-3 border-2 border-ink bg-red transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        <span className="absolute bottom-1.5 left-1.5 h-2 w-2 bg-cream" />
      </span>
      <span className="leading-none">
        <span
          className={`font-display text-[1.35rem] font-extrabold tracking-[-0.05em] ${
            invert ? "text-cream" : "text-ink"
          }`}
        >
          CHROMA<span className="text-steel-bright">AUTO</span>
        </span>
        <span
          className={`mt-1 block font-mono text-[9px] font-medium uppercase tracking-[0.3em] ${
            invert ? "text-cream/50" : "text-muted"
          }`}
        >
          Estudio Automotriz
        </span>
      </span>
    </Link>
  );
}
