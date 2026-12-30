"use client";

import { PageHero } from "@/components/page-hero";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { useLanguage } from "@/lib/language-context";

export default function ServiciosPage() {
  const { t, language } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t.servicesPage.hero.eyebrow}
        title={t.servicesPage.hero.title}
        crumb={t.servicesPage.hero.crumb}
        description={t.servicesPage.hero.desc}
      />

      <section className="bg-porcelain py-16 lg:py-24">
        <div className="container">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-porcelain-light px-4 py-1.5 text-sm text-ink/70 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-cobalt" />
              <span className="font-bold text-midnight">
                {products[language].length}
              </span>{" "}
              {t.servicesPage.countLabel}
            </p>
            <p className="hidden rounded-full border border-ink/10 bg-porcelain-dark/60 px-4 py-1.5 text-xs font-medium text-ink/60 sm:block">
              {t.servicesPage.taxNote}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products[language].map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}