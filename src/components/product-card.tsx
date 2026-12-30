"use client";

import Link from "next/link";
import { Plus, ArrowUpRight } from "lucide-react";
import { type Product, formatMXN } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { useLanguage } from "@/lib/language-context";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { addItem, setOpen } = useCart();
  const { t } = useLanguage();

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product, 1);
    toast.success(t.product.added, {
      description: product.title,
      action: {
        label: t.product.view,
        onClick: () => setOpen(true),
      },
    });
  }

  return (
    <Link
      href={`/producto/${product.slug}`}
      className="group hover-lift flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-porcelain-light shadow-soft hover:border-cobalt/40 hover:shadow-card-hover"
    >
      {/* Top media */}
      <div className="relative aspect-[4/3] overflow-hidden bg-midnight/5">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/55 via-transparent to-transparent" />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-porcelain/25 glass-dark px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-porcelain-light">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-light" />
          {product.category}
        </span>

        <button
          type="button"
          aria-label={`Añadir ${product.title} al carrito`}
          onClick={handleAdd}
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-xl bg-cobalt text-porcelain-light shadow-glow-cobalt transition-all duration-300 hover:scale-105 hover:bg-cyan hover:text-midnight-deep"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <span className="font-display text-xl font-bold text-midnight">
              {formatMXN(product.price)}
            </span>
            <span className="ml-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ink/45">
              {t.product.currency}
            </span>
          </div>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-porcelain-dark text-cobalt transition-all duration-300 group-hover:bg-cobalt group-hover:text-porcelain-light">
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-cobalt">
          {product.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/65">
          {product.resumen}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-ink/10 pt-3.5 text-xs font-semibold uppercase tracking-wider text-cobalt transition-colors group-hover:text-cobalt-deep">
            <span>{t.product.viewMore}</span>
            <span className="h-1 w-8 rounded-full bg-gradient-to-r from-cobalt to-cyan transition-all duration-300 group-hover:w-12" />
          </div>
        </div>
      </div>
    </Link>
  );
}