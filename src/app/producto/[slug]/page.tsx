"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";
import { ChevronRight, Clock, Monitor, Users, BookOpen, ArrowRight } from "lucide-react";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { products, getProduct, formatMXN } from "@/lib/products";
import { useLanguage } from "@/lib/language-context";

// Desempaquetamos la promesa `params` usando el hook `use` de React 19 / App Router
export default function ProductoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { t, language } = useLanguage();
  const product = getProduct(slug, language);

  if (!product) notFound();

  const detail = [
    { icon: Users, label: t.productPage.detail.ideal, value: product.idealPara },
    { icon: BookOpen, label: t.productPage.detail.includes, value: product.incluye },
    { icon: Monitor, label: t.productPage.detail.modality, value: product.modalidad },
    { icon: Clock, label: t.productPage.detail.duration, value: product.duracion },
  ];

  const related = products[language]
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 3);
  const fallback = products[language]
    .filter((p) => p.id !== product?.id)
    .slice(0, 3);
  const suggestions = related.length ? related : fallback;

  return (
    <>
      <section className="bg-porcelain pb-20 pt-8 lg:pb-28">
        <div className="container">
          <nav className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-ink/10 bg-porcelain-light px-4 py-1.5 text-xs font-medium text-ink/60 shadow-sm">
            <Link href="/" className="transition-colors hover:text-cobalt">
              {t.nav.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink/35" />
            <Link href="/servicios" className="transition-colors hover:text-cobalt">
              {t.productPage.breadcrumb}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink/35" />
            <span className="truncate font-semibold text-midnight">{product.title}</span>
          </nav>

          {/* Flipped layout: details left, sticky media right */}
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="order-2 lg:order-1 animate-fade-up">
              <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-cobalt/25 bg-cobalt/10 px-3.5 py-1 text-cobalt">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                {product.category}
              </span>

              <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl lg:text-5xl">
                {product.title}
              </h1>

              <div className="mt-5 flex items-baseline gap-2.5">
                <span className="font-display text-4xl font-bold tabular-nums text-cobalt">
                  {formatMXN(product.price)}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-ink/50">
                  {t.productPage.taxNote}
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-ink/75 sm:text-lg">
                {product.resumen}
              </p>

              {/* 2x2 Bento details */}
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {detail.map((d) => {
                  const Icon = d.icon;
                  return (
                    <div
                      key={d.label}
                      className="rounded-2xl border border-ink/10 bg-porcelain-light p-4 shadow-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-cobalt/15 to-cyan/20 text-cobalt">
                          <Icon className="h-4 w-4" />
                        </span>
                        <dt className="eyebrow text-cobalt">{d.label}</dt>
                      </div>
                      <dd className="mt-2.5 text-sm leading-relaxed text-ink/80">
                        {d.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <AddToCart product={product} />
            </div>

            <div className="order-1 lg:order-2 lg:sticky lg:top-28 lg:self-start animate-fade-up [animation-delay:120ms]">
              <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-porcelain-light p-2 shadow-soft">
                <img
                  src={product.image}
                  alt={product.title}
                  className="aspect-square w-full rounded-2xl object-cover"
                />
                <span className="glass-dark absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-porcelain/25 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-porcelain-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-light" />
                  {product.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-porcelain-light py-20 lg:py-24">
        <div className="container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-midnight sm:text-4xl">
              {t.productPage.related.title}
            </h2>
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-porcelain px-5 py-2 text-sm font-semibold text-midnight transition-all hover:border-cobalt hover:text-cobalt"
            >
              {t.productPage.related.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}