import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  crumb,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumb?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-midnight text-porcelain-light">
      {/* Architectural grid + animated ambient glows */}
      <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-60" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-cobalt/25 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-cyan/20 blur-3xl animate-pulse-glow" />

      <div className="container relative z-10 py-14 sm:py-16 lg:py-24">
        <nav className="inline-flex items-center gap-1.5 rounded-full border border-porcelain/15 glass-dark px-3.5 py-1.5 text-xs font-medium text-porcelain/70 animate-fade-up">
          <Link href="/" className="transition-colors hover:text-cyan-light">
            Principal
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-porcelain/40" />
          <span className="text-porcelain-light">{crumb ?? title}</span>
        </nav>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.9fr] lg:items-end">
          <div className="animate-fade-up [animation-delay:80ms]">
            {eyebrow && (
              <span className="eyebrow inline-flex items-center gap-2 text-cyan-light">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-light animate-pulse" />
                {eyebrow}
              </span>
            )}
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
          </div>

          {description && (
            <p className="animate-fade-up [animation-delay:160ms] border-l-2 border-cobalt/60 pl-5 text-base leading-relaxed text-porcelain/75 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Bottom accent hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cobalt/60 to-transparent" />
    </section>
  );
}