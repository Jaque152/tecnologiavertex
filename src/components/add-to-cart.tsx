"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { type Product, formatMXN, IVA_RATE } from "@/lib/products";
import { useLanguage } from "@/lib/language-context";
import { toast } from "sonner";

export function AddToCart({ product }: { product: Product }) {
  const { addItem, setOpen } = useCart();
  const [qty, setQty] = useState(1);
  const { t } = useLanguage();

  function handleAdd() {
    addItem(product, qty);
    toast.success(t.product.added, {
      description: `${qty} × ${product.title}`,
      action: { label: t.cart.viewCart, onClick: () => setOpen(true) },
    });
  }

  const totalWithIva = product.price * qty * (1 + IVA_RATE);

  return (
    <div className="relative mt-8 overflow-hidden rounded-2xl border border-ink/10 bg-porcelain-light p-6 shadow-soft">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cobalt to-cyan" />

      <p className="eyebrow inline-flex items-center gap-2 text-cobalt">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
        {t.cart.selectQty}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-full border border-ink/15 bg-porcelain p-1">
          <button
            type="button"
            aria-label="Disminuir"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="grid h-10 w-10 place-items-center rounded-full text-midnight transition-colors hover:bg-porcelain-light hover:text-cobalt"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-11 text-center font-display text-lg font-bold tabular-nums text-midnight">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Aumentar"
            onClick={() => setQty((q) => q + 1)}
            className="grid h-10 w-10 place-items-center rounded-full text-midnight transition-colors hover:bg-porcelain-light hover:text-cobalt"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <Button
          size="lg"
          onClick={handleAdd}
          className="h-12 flex-1 rounded-full bg-gradient-to-r from-cobalt to-cyan px-7 font-semibold text-midnight-deep shadow-glow-cobalt transition-all duration-300 hover:brightness-110 sm:flex-none"
        >
          <ShoppingBag className="h-4 w-4" />
          {t.cart.addToCart}
        </Button>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-sm">
        <span className="text-ink/60">{t.cart.estimatedTotal}</span>
        <span className="font-display text-lg font-bold tabular-nums text-midnight">
          {formatMXN(totalWithIva)}
        </span>
      </div>
    </div>
  );
}