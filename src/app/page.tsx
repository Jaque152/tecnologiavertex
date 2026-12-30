"use client";

import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { useLanguage } from "@/lib/language-context";

export default function HomePage() {
  const { t, language } = useLanguage();
  const featured = products[language].slice(3, 7);

  return (
    <>
      {/* ===== 1. HERO (Midnight Tech Canvas) ===== */}
      <section className="relative overflow-hidden bg-midnight text-porcelain-light">
        <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-60" />
        <div className="pointer-events-none absolute -left-28 top-10 h-96 w-96 rounded-full bg-cobalt/25 blur-3xl animate-pulse-glow" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan/20 blur-3xl animate-pulse-glow" />

        <div className="container relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
          <div className="animate-fade-up">
            <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-cyan-light">
              <Sparkles className="h-3.5 w-3.5" />
              {t.home.hero.eyebrow}
            </span>

            <h1 className="mt-6 font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              {t.home.hero.titleLine1}
              <br />
              {t.home.hero.titleLine2}
              <span className="text-gradient-vertex">{t.home.hero.titleHighlight}</span>
              <br />
              {t.home.hero.titleLine3}
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-relaxed text-porcelain/75">
              {t.home.hero.desc}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-gradient-to-r from-cobalt to-cyan px-7 font-semibold text-midnight-deep shadow-glow-cobalt transition-all duration-300 hover:brightness-110"
              >
                <Link href="/servicios" className="inline-flex items-center gap-2">
                  {t.home.buttons.viewPrograms}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-porcelain/25 bg-transparent px-7 text-porcelain-light hover:border-cyan-light hover:bg-porcelain/10 hover:text-porcelain-light"
              >
                <Link href="/contacto">{t.home.buttons.contactUs}</Link>
              </Button>
            </div>
          </div>

          {/* Floating bento collage */}
          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-3xl border border-porcelain/15 bg-midnight-light shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=1100&auto=format&fit=crop"
                    alt="Innovación y formación tecnológica"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="glass-dark rounded-3xl border border-cobalt/35 p-5 shadow-glow-cobalt animate-float">
                  <p className="font-display text-xl font-bold leading-tight text-porcelain-light sm:text-2xl">
                    {t.home.hero.collage.box1Title}
                  </p>
                  <p className="mt-2 text-xs text-porcelain/70 sm:text-sm">
                    {t.home.hero.collage.box1Desc}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl border border-cyan/30 bg-gradient-to-br from-cobalt/25 to-cyan/15 p-5 backdrop-blur-md animate-float-slow">
                  <p className="eyebrow text-cyan-light">
                    {t.home.hero.collage.box2Eyebrow}
                  </p>
                  <p className="mt-2 font-display text-xl font-bold text-porcelain-light sm:text-2xl">
                    {t.home.hero.collage.box2Title}
                  </p>
                </div>
                <div className="overflow-hidden rounded-3xl border border-porcelain/15 bg-midnight-light shadow-soft">
                  <img
                    src="https://plus.unsplash.com/premium_photo-1683140655656-20448abc55da?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    alt="Especialista digital trabajando en entorno ejecutivo"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. MARQUEE (Pause on hover) ===== */}
      <section className="marquee-track overflow-hidden border-b border-ink/10 bg-porcelain-light py-5">
        <div className="flex w-max animate-marquee items-center gap-10">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-10" aria-hidden={i === 1}>
              {t.home.marquee.map((text) => (
                <span key={text} className="flex items-center gap-10">
                  <span className="font-display text-xl font-semibold tracking-tight text-midnight sm:text-2xl">
                    {text}
                  </span>
                  <span className="text-lg text-cyan">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ===== 3. FEATURED COURSES (Moved up for conversion) ===== */}
      <section className="bg-porcelain py-20 lg:py-24">
        <div className="container">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow inline-flex items-center gap-2 text-cobalt">
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                {t.home.featured.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl lg:text-5xl">
                {t.home.featured.title}
              </h2>
            </div>
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-porcelain-light px-5 py-2.5 text-sm font-semibold text-midnight transition-all hover:border-cobalt hover:text-cobalt"
            >
              {t.home.featured.viewAll} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 4. PROGRAMAS EJECUTIVOS (Bento Cards) ===== */}
      <section className="border-y border-ink/10 bg-porcelain-light py-20 lg:py-28">
        <div className="container">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow text-cobalt">{t.home.programs.eyebrow}</span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl lg:text-5xl">
                {t.home.programs.title}
              </h2>
            </div>
            <Button
              asChild
              className="rounded-full bg-midnight px-6 text-porcelain-light hover:bg-cobalt"
            >
              <Link href="/servicios">
                {t.home.buttons.viewPrograms} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.home.programs.items.map((p) => (
              <div
                key={p.n}
                className="group hover-lift rounded-2xl border border-ink/10 bg-porcelain/70 p-7 hover:border-cobalt/35 hover:bg-porcelain-light hover:shadow-card-hover"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cobalt/15 to-cyan/20 font-display text-xl font-bold text-cobalt transition-all duration-300 group-hover:from-cobalt group-hover:to-cyan group-hover:text-midnight-deep">
                    {p.n}
                  </span>
                  <span className="h-px w-12 bg-ink/15 transition-all duration-300 group-hover:w-20 group-hover:bg-cobalt" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-midnight">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. DESARROLLO EMPRESARIAL ===== */}
      <section className="bg-porcelain py-20 lg:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="pointer-events-none absolute -left-6 -top-6 h-40 w-40 rounded-full bg-cobalt/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-porcelain-light p-2 shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1100&auto=format&fit=crop"
                alt="Estrategia y aprendizaje digital empresarial"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="eyebrow text-cobalt">{t.home.business.eyebrow}</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl lg:text-5xl">
              {t.home.business.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              {t.home.business.desc1}
            </p>
            <p className="mt-4 leading-relaxed text-ink/65">
              {t.home.business.desc2}
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-8 rounded-full border-cobalt/35 px-7 text-cobalt hover:bg-cobalt hover:text-porcelain-light"
            >
              <Link href="/nosotros">{t.nav.about}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== 6. FORMACIÓN INTEGRAL ===== */}
      <section className="border-t border-ink/10 bg-porcelain-light py-20 lg:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow text-cobalt">{t.home.integral.eyebrow}</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl lg:text-5xl">
              {t.home.integral.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              {t.home.integral.desc}
            </p>

            <ul className="mt-8 space-y-3.5">
              {t.home.integral.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-ink/5 bg-porcelain/70 px-4 py-3"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-cobalt to-cyan text-midnight-deep">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span className="text-sm font-medium text-ink/85 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button
                asChild
                className="rounded-full bg-cobalt px-7 font-semibold text-porcelain-light hover:bg-cobalt-deep"
              >
                <Link href="/contacto">{t.home.buttons.planForYou}</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-midnight/25 px-7 text-midnight hover:bg-midnight hover:text-porcelain-light"
              >
                <Link href="/pagar-ruta">{t.home.buttons.payRoute}</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-cyan/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-porcelain p-2 shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?q=80&w=1100&auto=format&fit=crop"
                alt="Capacitación ejecutiva colaborativa"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== 7. FINAL CTA ===== */}
      <section className="bg-porcelain py-20 lg:py-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-[2rem] border border-cobalt/30 bg-midnight px-8 py-14 text-porcelain-light shadow-soft sm:px-14 lg:px-16 lg:py-20">
            <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-55" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-cyan/20 blur-3xl animate-pulse-glow" />
            <div className="pointer-events-none absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-cobalt/25 blur-3xl animate-pulse-glow" />

            <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <span className="eyebrow text-cyan-light">{t.home.cta.eyebrow}</span>
                <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  {t.home.cta.title}
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-porcelain/75 sm:text-lg">
                  {t.home.cta.desc}
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full bg-gradient-to-r from-cobalt to-cyan px-7 font-semibold text-midnight-deep shadow-glow-cobalt hover:brightness-110"
                  >
                    <Link href="/servicios">{t.home.buttons.viewPrograms}</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-full border-porcelain/25 bg-transparent px-7 text-porcelain-light hover:bg-porcelain hover:text-midnight"
                  >
                    <Link href="/contacto">{t.home.buttons.contactUs}</Link>
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-porcelain/15 shadow-soft">
                <img
                  src="/images/vertex-boardroom.jpg"
                  alt="Dirección y estrategia corporativa en sala moderna"
                  className="aspect-[5/4] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}