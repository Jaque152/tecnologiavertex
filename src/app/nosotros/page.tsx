"use client";

import Link from "next/link";
import { Target, Eye, Sparkles, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

export default function NosotrosPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t.aboutPage.hero.eyebrow}
        title={t.aboutPage.hero.title}
        crumb={t.aboutPage.hero.crumb}
        description={t.aboutPage.hero.desc}
      />

      {/* Welcome (flipped layout: copy left, media right) */}
      <section className="bg-porcelain py-20 lg:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="animate-fade-up">
            <span className="eyebrow inline-flex items-center gap-2 text-cobalt">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              {t.aboutPage.welcome.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl lg:text-5xl">
              {t.aboutPage.welcome.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              {t.aboutPage.welcome.desc1}
            </p>
            <p className="mt-4 leading-relaxed text-ink/65">
              {t.aboutPage.welcome.desc2}
            </p>
          </div>

          <div className="relative animate-fade-up [animation-delay:120ms]">
            <div className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full bg-cobalt/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-porcelain-light p-2 shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=1100&auto=format&fit=crop"
                alt="Tecnología Vertex"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
            </div>
            <div className="glass-dark absolute -left-4 bottom-8 hidden max-w-[240px] rounded-2xl border border-cobalt/35 p-5 shadow-glow-cobalt animate-float sm:block">
              <p className="eyebrow text-cyan-light">
                {t.aboutPage.welcome.badgeEyebrow}
              </p>
              <p className="mt-1.5 font-display text-lg font-bold leading-snug text-porcelain-light">
                {t.aboutPage.welcome.badgeTitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="border-y border-ink/10 bg-porcelain-light py-20 lg:py-28">
        <div className="container">
          <div className="max-w-2xl">
            <span className="eyebrow text-cobalt">{t.aboutPage.compass.eyebrow}</span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl lg:text-5xl">
              {t.aboutPage.compass.title}
            </h2>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <div className="hover-lift rounded-3xl border border-ink/10 bg-porcelain/70 p-8 shadow-soft hover:border-cobalt/35 hover:bg-porcelain-light">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cobalt to-cyan text-midnight-deep shadow-glow-cobalt">
                <Target className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-midnight">
                {t.aboutPage.compass.mission}
              </h3>
              <p className="mt-3 leading-relaxed text-ink/70">
                {t.aboutPage.compass.missionDesc}
              </p>
            </div>

            <div className="hover-lift rounded-3xl border border-ink/10 bg-porcelain/70 p-8 shadow-soft hover:border-cobalt/35 hover:bg-porcelain-light">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-midnight text-cyan-light">
                <Eye className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-midnight">
                {t.aboutPage.compass.vision}
              </h3>
              <p className="mt-3 leading-relaxed text-ink/70">
                {t.aboutPage.compass.visionDesc}
              </p>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-cobalt/30 bg-midnight p-8 text-porcelain-light shadow-soft">
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-cyan/20 blur-2xl" />
              <div className="relative z-10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan/30 bg-cyan/15 text-cyan-light">
                  <Sparkles className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-porcelain-light">
                  {t.aboutPage.compass.values}
                </h3>
                <ul className="mt-5 space-y-3">
                  {t.aboutPage.compass.valuesList.map((v, i) => (
                    <li key={v} className="flex items-start gap-3 text-porcelain/80">
                      <span className="font-display text-xs font-bold tracking-wider text-cyan-light pt-0.5">
                        0{i + 1}
                      </span>
                      <span className="text-sm leading-snug">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-porcelain py-20 lg:py-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-[2rem] border border-cobalt/30 bg-midnight p-8 text-porcelain-light shadow-soft sm:p-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-16">
            <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-55" />
            <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-cobalt/25 blur-3xl animate-pulse-glow" />

            <div className="relative z-10 overflow-hidden rounded-2xl border border-porcelain/15">
              <img
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1100&auto=format&fit=crop"
                alt="Programas digitales Tecnología Vertex"
                className="aspect-[5/4] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="relative z-10 mt-8 lg:mt-0">
              <span className="eyebrow text-cyan-light">{t.aboutPage.cta.eyebrow}</span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                {t.aboutPage.cta.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-porcelain/75 sm:text-lg">
                {t.aboutPage.cta.desc}
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 rounded-full bg-gradient-to-r from-cobalt to-cyan px-8 font-semibold text-midnight-deep shadow-glow-cobalt hover:brightness-110"
              >
                <Link href="/servicios" className="inline-flex items-center gap-2">
                  {t.aboutPage.cta.btn}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}