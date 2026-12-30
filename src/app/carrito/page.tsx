"use client";

import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart-context";
import { formatMXN } from "@/lib/products";
import { useLanguage } from "@/lib/language-context";

export default function CarritoPage() {
  const { items, updateQuantity, removeItem, subtotal, iva, total, count } =
    useCart();
  const { t } = useLanguage();

  if (items.length === 0) {
    return (
      <section className="bg-porcelain py-24 lg:py-32">
        <div className="container flex flex-col items-center text-center animate-fade-up">
          <span className="grid h-20 w-20 place-items-center rounded-3xl border border-cobalt/20 bg-cobalt/10">
            <ShoppingBag className="h-9 w-9 text-cobalt" />
          </span>
          <h1 className="mt-8 font-display text-4xl font-bold text-midnight">
            {t.cartPage.emptyState.title}
          </h1>
          <p className="mt-3 max-w-md text-ink/65">
            {t.cartPage.emptyState.desc}
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 rounded-full bg-gradient-to-r from-cobalt to-cyan px-8 font-semibold text-midnight-deep shadow-glow-cobalt hover:brightness-110"
          >
            <Link href="/servicios">
              {t.cartPage.emptyState.btn} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-porcelain py-12 lg:py-16">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-6">
          <div>
            <span className="eyebrow inline-flex items-center gap-2 text-cobalt">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              {t.cartPage.eyebrow}
            </span>
            <h1 className="mt-2 font-display text-4xl font-bold text-midnight sm:text-5xl">
              {t.cartPage.title}
            </h1>
          </div>
          <span className="inline-flex items-center rounded-full border border-ink/10 bg-porcelain-light px-4 py-1.5 text-sm font-semibold text-midnight">
            {count} {t.cartPage.itemsLabel}
          </span>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="hover-lift flex flex-col gap-4 rounded-2xl border border-ink/10 bg-porcelain-light p-4 shadow-soft hover:border-cobalt/35 sm:flex-row sm:items-center sm:p-5"
              >
                <Link
                  href={`/producto/${item.slug}`}
                  className="relative h-28 w-full overflow-hidden rounded-xl bg-porcelain-dark sm:h-24 sm:w-28 sm:shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>

                <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <Link
                      href={`/producto/${item.slug}`}
                      className="font-display text-lg font-semibold leading-snug text-ink transition-colors hover:text-cobalt"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1 text-sm font-bold text-cobalt">
                      {formatMXN(item.price)}{" "}
                      <span className="text-xs font-normal text-ink/50">
                        {t.cartPage.perPerson}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center rounded-full border border-ink/15 bg-porcelain p-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="grid h-8 w-8 place-items-center rounded-full text-midnight transition-colors hover:bg-porcelain-light hover:text-cobalt"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-bold tabular-nums text-midnight">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="grid h-8 w-8 place-items-center rounded-full text-midnight transition-colors hover:bg-porcelain-light hover:text-cobalt"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="min-w-[6.5rem] text-right font-display text-lg font-bold tabular-nums text-midnight">
                      {formatMXN(item.price * item.quantity)}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="grid h-9 w-9 place-items-center rounded-full text-ink/45 transition-colors hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <Button
              asChild
              variant="ghost"
              className="mt-2 rounded-full text-midnight hover:bg-porcelain-dark hover:text-cobalt"
            >
              <Link href="/servicios">
                <ArrowLeft className="h-4 w-4" /> {t.cartPage.continueBtn}
              </Link>
            </Button>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-3xl border border-cobalt/30 bg-midnight p-6 text-porcelain-light shadow-soft sm:p-7">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cobalt/25 blur-2xl" />
              <div className="relative z-10">
                <h2 className="font-display text-2xl font-bold">
                  {t.cartPage.summary}
                </h2>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-porcelain/65">{t.cartPage.subtotal}</dt>
                    <dd className="font-semibold tabular-nums text-porcelain-light">
                      {formatMXN(subtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-porcelain/65">{t.cartPage.tax}</dt>
                    <dd className="font-semibold tabular-nums text-porcelain-light">
                      {formatMXN(iva)}
                    </dd>
                  </div>
                </dl>

                <Separator className="my-5 bg-porcelain/15" />

                <div className="flex items-baseline justify-between">
                  <span className="font-display text-lg font-medium text-porcelain/90">
                    {t.cartPage.total}
                  </span>
                  <span className="font-display text-2xl font-bold tabular-nums text-cyan-light">
                    {formatMXN(total)}
                  </span>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="mt-6 h-12 w-full rounded-full bg-gradient-to-r from-cobalt to-cyan font-semibold text-midnight-deep shadow-glow-cobalt hover:brightness-110"
                >
                  <Link href="/checkout">
                    {t.cartPage.checkoutBtn} <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-porcelain/60">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-light" />
                  {t.cartPage.secure}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}