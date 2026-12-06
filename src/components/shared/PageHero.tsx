import type { ReactNode } from "react";
import { SectionTag } from "./SectionTag";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b-1.5 border-ink bg-cream surface-grid">
      <div
        aria-hidden
        className="absolute -right-24 top-10 hidden h-64 w-64 rotate-12 border-[1.5px] border-ink bg-steel/10 lg:block"
      />
      <div
        aria-hidden
        className="absolute -bottom-16 right-40 hidden h-32 w-32 border-[1.5px] border-ink bg-red/10 lg:block"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 pb-16 pt-14 sm:px-8 lg:px-12 lg:pb-24 lg:pt-20">
        <SectionTag>{eyebrow}</SectionTag>
        <h1 className="display mt-6 max-w-5xl text-[clamp(2.8rem,7vw,6.5rem)] font-extrabold">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-9">{children}</div> : null}
      </div>
    </section>
  );
}
