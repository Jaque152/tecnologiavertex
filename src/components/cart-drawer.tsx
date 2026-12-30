"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart-context";
import { useLanguage } from "@/lib/language-context";
import { formatMXN } from "@/lib/products";

export function CartDrawer() {
  const {
    items,
    isOpen,
    setOpen,
    updateQuantity,
    removeItem,
    subtotal,
    count,
  } = useCart();
  const { t } = useLanguage();

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 border-l border-ink/10 bg-porcelain p-0 sm:max-w-md">
        <SheetHeader className="bg-midnight px-6 py-5 text-left">
          <SheetTitle className="flex items-center gap-2.5 font-display text-xl font-bold text-porcelain-light">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-cobalt/25 text-cyan-light">
              <ShoppingBag className="h-4.5 w-4.5" />
            </span>
            <span>{t.cart.title}</span>
            <span className="ml-auto inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-cyan px-2 text-xs font-bold text-midnight-deep">
              {count}
            </span>
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cobalt/20 bg-cobalt/10">
              <ShoppingBag className="h-7 w-7 text-cobalt" />
            </div>
            <p className="max-w-xs text-sm text-ink/65">{t.cart.empty}</p>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-cobalt/35 px-6 text-cobalt hover:bg-cobalt hover:text-porcelain-light"
              onClick={() => setOpen(false)}
            >
              <Link href="/servicios">{t.cart.explore}</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-ink/10 bg-porcelain-light p-3 shadow-sm transition-colors hover:border-cobalt/30"
                  >
                    <Link
                      href={`/producto/${item.slug}`}
                      onClick={() => setOpen(false)}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-porcelain-dark"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <Link
                        href={`/producto/${item.slug}`}
                        onClick={() => setOpen(false)}
                        className="line-clamp-2 text-sm font-semibold leading-snug text-ink transition-colors hover:text-cobalt"
                      >
                        {item.title}
                      </Link>
                      <span className="mt-1 text-sm font-bold text-cobalt">
                        {formatMXN(item.price)}
                      </span>

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-full border border-ink/15 bg-porcelain p-0.5">
                          <button
                            type="button"
                            aria-label="Disminuir"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="grid h-7 w-7 place-items-center rounded-full text-midnight transition-colors hover:bg-porcelain-light hover:text-cobalt"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums text-midnight">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Aumentar"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="grid h-7 w-7 place-items-center rounded-full text-midnight transition-colors hover:bg-porcelain-light hover:text-cobalt"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label="Eliminar"
                          onClick={() => removeItem(item.id)}
                          className="grid h-8 w-8 place-items-center rounded-full text-ink/45 transition-colors hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <SheetFooter className="flex-col gap-3 border-t border-ink/10 bg-porcelain-light px-6 py-5 sm:flex-col sm:space-x-0">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-ink/65">{t.cart.subtotal}</span>
                <span className="font-display text-xl font-bold tabular-nums text-midnight">
                  {formatMXN(subtotal)}
                </span>
              </div>
              <p className="text-xs text-ink/50">{t.cart.taxes}</p>
              <Separator className="bg-ink/10" />
              <div className="grid grid-cols-1 gap-2">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-gradient-to-r from-cobalt to-cyan font-semibold text-midnight-deep shadow-glow-cobalt hover:brightness-110"
                  onClick={() => setOpen(false)}
                >
                  <Link href="/checkout" className="inline-flex items-center gap-2">
                    {t.cart.checkout}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="rounded-full text-midnight hover:bg-porcelain-dark hover:text-cobalt"
                  onClick={() => setOpen(false)}
                >
                  <Link href="/carrito">{t.cart.viewCart}</Link>
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}