// src/components/site-header.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, Globe, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { CartDrawer } from "@/components/cart-drawer";
import { useCart } from "@/lib/cart-context";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Mapeamos los enlaces dinámicamente con el diccionario
  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/nosotros", label: t.nav.about },
    { href: "/servicios", label: t.nav.services },
    { href: "/contacto", label: t.nav.contact },
  ];

  return (
    <>
      {/* Announcement bar */}
      <div className="relative overflow-hidden bg-gradient-to-r from-midnight-deep via-midnight to-midnight-light text-porcelain-light">
        <div className="container flex h-9 items-center justify-center gap-2.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-light shadow-glow-cyan animate-pulse" />
          <p className="eyebrow truncate text-[0.6rem] text-porcelain/85 sm:text-[0.65rem]">
            {t.nav.announcement}
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-ink/10 glass-light">
        <div className="container flex h-[4.75rem] items-center justify-between gap-4">
          {/* Left: mobile menu + logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Abrir menú"
              onClick={() => setMobileOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 bg-porcelain-light text-midnight transition-all hover:border-cobalt/30 hover:text-cobalt lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Logo />
          </div>

          {/* Center: pill navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-ink/10 bg-porcelain-dark/70 p-1.5 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300",
                  isActive(link.href)
                    ? "bg-midnight text-porcelain-light shadow-sm"
                    : "text-ink/75 hover:bg-porcelain-light/80 hover:text-cobalt",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: language toggle, cart + cta */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex h-10 items-center gap-1.5 rounded-full border border-ink/10 bg-porcelain-light px-3 text-xs font-bold tracking-wider text-midnight transition-all hover:border-cobalt/30 hover:text-cobalt"
              aria-label="Cambiar idioma"
            >
              <Globe className="h-3.5 w-3.5 text-cobalt" />
              <span>{language === "es" ? "EN" : "ES"}</span>
            </button>

            <button
              type="button"
              aria-label="Abrir carrito"
              onClick={() => setOpen(true)}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-porcelain-light text-midnight transition-all hover:border-cobalt/30 hover:text-cobalt"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-scale-in place-items-center rounded-full bg-cobalt px-1 text-[0.68rem] font-bold text-porcelain-light shadow-glow-cobalt">
                  {count}
                </span>
              )}
            </button>

            <Button
              asChild
              size="sm"
              className="hidden h-10 rounded-full bg-cobalt px-5 font-semibold text-porcelain-light shadow-sm transition-all duration-300 hover:bg-cobalt-deep hover:shadow-glow-cobalt sm:inline-flex"
            >
              <Link href="/contacto" className="inline-flex items-center gap-1.5">
                {t.nav.plan}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          className="w-72 border-r border-ink/10 bg-porcelain p-0"
        >
          <SheetTitle className="sr-only">Menú</SheetTitle>
          <div className="bg-midnight px-6 py-6">
            <Logo tone="light" />
          </div>
          <nav className="flex flex-col gap-1 px-3 py-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 font-display text-base font-medium transition-all",
                  isActive(link.href)
                    ? "bg-cobalt/10 text-cobalt"
                    : "text-ink/80 hover:bg-porcelain-dark hover:text-midnight",
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="h-2 w-2 rounded-full bg-cyan" />
                )}
              </Link>
            ))}
          </nav>
          <div className="px-4 pt-2">
            <Button
              asChild
              className="w-full rounded-full bg-cobalt text-porcelain-light hover:bg-cobalt-deep"
              onClick={() => setMobileOpen(false)}
            >
              <Link href="/contacto">{t.nav.plan}</Link>
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <CartDrawer />
    </>
  );
}