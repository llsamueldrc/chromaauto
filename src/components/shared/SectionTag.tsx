import type { ReactNode } from "react";

export function SectionTag({
  children,
  inverse = false,
}: {
  children: ReactNode;
  inverse?: boolean;
}) {
  return (
    <p
      className={`eyebrow inline-flex items-center gap-2.5 ${
        inverse ? "text-cream/60" : "text-muted"
      }`}
    >
      <span
        aria-hidden
        className="inline-block h-2.5 w-2.5 border border-current bg-steel-bright"
      />
      {children}
    </p>
  );
}

export function RuleLabel({
  numero,
  children,
  inverse = false,
}: {
  numero: string;
  children: ReactNode;
  inverse?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-4 border-b pb-4 ${
        inverse ? "border-line-dark" : "border-line"
      }`}
    >
      <span className="font-mono text-[11px] font-semibold text-steel-bright">
        {numero}
      </span>
      <span
        className={`eyebrow ${inverse ? "text-cream/60" : "text-muted"}`}
      >
        {children}
      </span>
      <span
        aria-hidden
        className={`ml-auto h-px flex-1 ${
          inverse ? "bg-line-dark" : "bg-line"
        }`}
      />
    </div>
  );
}
