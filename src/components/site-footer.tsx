"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight, Globe2 } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

function VisaBadge() {
  return (
    <span
      className="inline-flex h-8 w-14 items-center justify-center rounded-lg border border-porcelain/20 bg-white px-2 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
      aria-label="Visa"
      title="Visa"
    >
      <svg
        viewBox="0 0 64 22"
        className="h-4 w-full"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        <path
          d="M24.2 19.6L27.4 2.4H32.1L28.9 19.6H24.2ZM45.4 2.8C44.4 2.4 42.9 2 41 2C36.4 2 33.1 4.4 33.1 7.8C33.1 10.3 35.4 11.7 37.1 12.6C38.9 13.5 39.5 14 39.5 14.8C39.5 16 38.1 16.5 36.7 16.5C34.8 16.5 33.8 16.2 32.2 15.5L31.6 15.2L30.9 19.3C32 19.8 34.1 20.2 36.3 20.2C41.2 20.2 44.4 17.8 44.5 14.2C44.5 12.2 43.3 10.6 40.6 9.3C39 8.5 38 7.9 38 7.1C38 6.3 38.9 5.5 40.7 5.5C42.2 5.5 43.3 5.8 44.2 6.2L44.7 6.4L45.4 2.8ZM57.4 2.4H53.8C52.6 2.4 51.8 2.7 51.3 3.9L44.2 19.6H49.1L50.1 16.9H56.1L56.7 19.6H61L57.4 2.4ZM51.4 13.4C51.8 12.4 53.3 8.5 53.3 8.5C53.3 8.5 53.7 7.5 53.9 6.8L54.2 8.3C54.2 8.3 55.1 12.5 55.3 13.4H51.4ZM20.3 2.4L15.7 14.1L15.2 11.7C14.3 8.9 11.6 5.9 8.6 4.4L12.8 19.6H17.8L25.2 2.4H20.3Z"
          fill="#1A1F71"
        />
        <path
          d="M11.4 2.4H3.7L3.6 2.8C9.6 4.3 13.6 7.9 15.2 11.7L13.5 3.9C13.2 2.8 12.4 2.5 11.4 2.4Z"
          fill="#F7B600"
        />
      </svg>
    </span>
  );
}

function MastercardBadge() {
  return (
    <span
      className="inline-flex h-8 w-14 items-center justify-center rounded-lg border border-porcelain/20 bg-white px-2 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
      aria-label="Mastercard"
      title="Mastercard"
    >
      <svg
        viewBox="0 0 48 30"
        className="h-5 w-full"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        <circle cx="18" cy="15" r="10.5" fill="#EB001B" />
        <circle cx="30" cy="15" r="10.5" fill="#F79E1B" />
        <path
          d="M24 6.7A10.47 10.47 0 0 0 19.5 15 10.47 10.47 0 0 0 24 23.3 10.47 10.47 0 0 0 28.5 15 10.47 10.47 0 0 0 24 6.7Z"
          fill="#FF5F00"
        />
      </svg>
    </span>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();

  const legalLinks = [
    { href: "/privacidad", label: t.footer.legal.privacy },
    { href: "/terminos", label: t.footer.legal.terms },
    { href: "/reembolsos", label: t.footer.legal.refund },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-porcelain/10 bg-midnight text-porcelain-light">
      {/* Subtle architectural grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-slate opacity-60" />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-cobalt/15 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-cyan/15 blur-3xl animate-pulse-glow" />

      <div className="container relative z-10 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.95fr] lg:items-start">
          {/* Brand + CTA */}
          <div className="max-w-xl">
            <Logo tone="light" />
            <h2 className="mt-7 font-display text-3xl font-semibold leading-tight text-porcelain-light sm:text-4xl">
              {t.footer.tagline}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-porcelain/70">
              {t.footer.desc}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-gradient-to-r from-cobalt to-cyan px-7 font-semibold text-midnight-deep shadow-glow-cobalt transition-all duration-300 hover:brightness-110"
              >
                <Link href="/contacto" className="inline-flex items-center gap-2">
                  {t.footer.contactBtn}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <span className="inline-flex items-center gap-1.5 text-sm text-porcelain/60">
                <Globe2 className="h-4 w-4 text-cyan-light" />
                tecnologiavertex.com
              </span>
            </div>
          </div>

          {/* Contact details bento card */}
          <div className="glass-dark grid gap-6 rounded-2xl border border-porcelain/10 p-7 sm:grid-cols-2 lg:grid-cols-1 lg:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan/25 bg-cyan/10">
                <Phone className="h-4 w-4 text-cyan-light" />
              </span>
              <div>
                <p className="eyebrow text-porcelain/50">{t.footer.phone}</p>
                <a
                  href="tel:+5215526485219"
                  className="mt-1 block font-medium text-porcelain-light transition-colors hover:text-cyan-light"
                >
                  +52 1 55 2648 5219
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cobalt/35 bg-cobalt/15">
                <Mail className="h-4 w-4 text-cobalt-light" />
              </span>
              <div className="min-w-0">
                <p className="eyebrow text-porcelain/50">{t.footer.email}</p>
                <a
                  href="mailto:administracion@tecnologiavertex.com"
                  className="mt-1 block break-all font-medium text-porcelain-light transition-colors hover:text-cyan-light"
                >
                  administracion@tecnologiavertex.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 sm:col-span-2 lg:col-span-1">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-porcelain/15 bg-porcelain/5">
                <MapPin className="h-4 w-4 text-cyan-light" />
              </span>
              <div>
                <p className="eyebrow text-porcelain/50">{t.footer.address}</p>
                <p className="mt-1 max-w-sm leading-relaxed text-porcelain/85">
                  {t.footer.addressText}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-6 border-t border-porcelain/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm text-porcelain/55">{t.footer.rights}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group inline-flex items-center gap-1 text-sm text-porcelain/65 transition-colors hover:text-cyan-light"
              >
                {link.label}
                <ArrowUpRight className="h-3 w-3 -translate-y-0.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <VisaBadge />
            <MastercardBadge />
          </div>
        </div>
      </div>
    </footer>
  );
}