"use client";

import Link from "next/link";
import { ShieldCheck, ChevronRight, Mail } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function PrivacidadPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden bg-midnight text-porcelain-light">
        <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-55" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cobalt/25 blur-3xl animate-pulse-glow" />

        <div className="container relative z-10 py-14 lg:py-20">
          <nav className="inline-flex items-center gap-1.5 rounded-full border border-porcelain/15 glass-dark px-3.5 py-1.5 text-xs font-medium text-porcelain/70">
            <Link href="/" className="transition-colors hover:text-cyan-light">
              {t.nav.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-porcelain/40" />
            <span className="text-porcelain-light">{t.legal.privacidad.title}</span>
          </nav>

          <div className="mt-7 flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan/30 bg-cyan/15 text-cyan-light">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                {t.legal.privacidad.title}
              </h1>
              <p className="eyebrow mt-3 text-cyan-light">
                {t.legal.privacidad.subtitle}
              </p>
            </div>
          </div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-cobalt/60 to-transparent" />
      </section>

      <section className="bg-porcelain py-14 lg:py-20">
        <div className="container grid gap-10 lg:grid-cols-[260px_1fr] lg:items-start">
          {/* Sticky index */}
          <aside className="hidden lg:sticky lg:top-28 lg:block">
            <div className="rounded-2xl border border-ink/10 bg-porcelain-light p-5 shadow-soft">
              <p className="eyebrow text-cobalt">Tecnología Vertex</p>
              <nav className="mt-4 space-y-1">
                {t.legal.privacidad.sections.map((section, idx) => (
                  <a
                    key={idx}
                    href={`#section-${idx}`}
                    className="flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-ink/70 transition-colors hover:bg-cobalt/10 hover:text-cobalt"
                  >
                    <span className="font-display font-bold text-cobalt/70">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="line-clamp-2 leading-snug">{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="space-y-5">
            {t.legal.privacidad.sections.map((section, idx) => (
              <article
                key={idx}
                id={`section-${idx}`}
                className="scroll-mt-28 rounded-3xl border border-ink/10 bg-porcelain-light p-7 shadow-soft transition-colors hover:border-cobalt/25 sm:p-9"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cobalt/15 to-cyan/20 font-display text-xs font-bold text-cobalt">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-xl font-bold text-midnight sm:text-2xl">
                    {section.title}
                  </h2>
                </div>
                <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-ink/75">
                  {section.content}
                </p>
              </article>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cobalt/20 bg-porcelain-light p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-midnight text-cyan-light">
                  <Mail className="h-4.5 w-4.5" />
                </span>
                <p className="text-sm text-ink/75">
                  <span className="font-semibold text-midnight">tecnologiavertex.com</span>
                  {" · "}
                  <a
                    href="mailto:administracion@tecnologiavertex.com"
                    className="font-semibold text-cobalt hover:underline"
                  >
                    administracion@tecnologiavertex.com
                  </a>
                </p>
              </div>
              <Link
                href="/contacto"
                className="rounded-full bg-cobalt px-5 py-2 text-xs font-bold uppercase tracking-wider text-porcelain-light transition-colors hover:bg-cobalt-deep"
              >
                {t.nav.contact}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}