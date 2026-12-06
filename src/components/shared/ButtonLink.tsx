import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variante = "solid" | "steel" | "outline" | "light";
type Tamano = "sm" | "md" | "lg";

const variantes: Record<Variante, string> = {
  solid:
    "border-ink bg-ink text-cream shadow-[4px_4px_0_0_#1E3A8A] hover:bg-steel hover:shadow-[4px_4px_0_0_#141414]",
  steel:
    "border-ink bg-steel text-cream shadow-[4px_4px_0_0_#141414] hover:bg-steel-bright",
  outline:
    "border-ink bg-transparent text-ink shadow-[4px_4px_0_0_#141414] hover:bg-cream-2",
  light:
    "border-cream bg-cream text-ink shadow-[4px_4px_0_0_#1E3A8A] hover:bg-paper",
};

const tamanos: Record<Tamano, string> = {
  sm: "px-4 py-2 text-[11px]",
  md: "px-5 py-3 text-xs",
  lg: "px-7 py-4 text-sm",
};

interface Props extends Omit<ComponentProps<typeof Link>, "className"> {
  children: ReactNode;
  variante?: Variante;
  tamano?: Tamano;
  className?: string;
}

export function ButtonLink({
  children,
  variante = "solid",
  tamano = "md",
  className = "",
  ...props
}: Props) {
  return (
    <Link
      {...props}
      className={`inline-flex items-center justify-center gap-2 border-[1.5px] font-mono font-semibold uppercase tracking-[0.14em] transition-all duration-150 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${variantes[variante]} ${tamanos[tamano]} ${className}`}
    >
      {children}
    </Link>
  );
}
