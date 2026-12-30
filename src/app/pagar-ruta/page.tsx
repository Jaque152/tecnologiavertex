"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/lib/cart-context";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/products";

type Field = "nombre" | "apellidos" | "email" | "folio" | "monto";

export default function PagarRutaPage() {
  const { t, language } = useLanguage();
  const { addItem } = useCart();
  const router = useRouter();

  const [form, setForm] = useState<Record<Field, string>>({
    nombre: "",
    apellidos: "",
    email: "",
    folio: "",
    monto: "",
  });

  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  function update(key: Field, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Partial<Record<Field, string>> = {};

    // Validaciones
    if (!form.nombre.trim()) next.nombre = t.customRoutePage.required;
    if (!form.apellidos.trim()) next.apellidos = t.customRoutePage.required;

    if (!form.email.trim()) {
      next.email = t.customRoutePage.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = t.customRoutePage.invalidEmail;
    }

    if (!form.monto.trim() || isNaN(Number(form.monto)) || Number(form.monto) <= 0) {
      next.monto = t.customRoutePage.invalidAmount;
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Crear un producto personalizado dinámico
    const customProduct: Product = {
      id: Date.now(),
      slug: `ruta-personalizada-${Date.now()}`,
      title: language === "es" ? "Ruta Personalizada" : "Custom Route",
      price: Number(form.monto),
      category: language === "es" ? "Personalizado" : "Custom",
      image:
        "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=1200&auto=format&fit=crop",
      idealPara: `${form.nombre} ${form.apellidos}`,
      incluye: `Folio: ${form.folio || "N/A"}`,
      modalidad: "Online",
      duracion: "Variable",
      resumen: `Pago de ruta personalizada para ${form.email}`,
    };

    addItem(customProduct, 1);
    router.push("/checkout");
  }

  return (
    <section className="relative min-h-[82vh] overflow-hidden bg-porcelain py-16 lg:py-24">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-cobalt/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />

      <div className="container relative z-10 max-w-3xl">
        <div className="mb-10 animate-fade-up">
          <span className="eyebrow inline-flex items-center gap-2 text-cobalt">
            <CreditCard className="h-3.5 w-3.5" />
            Tecnología Vertex
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-midnight sm:text-5xl">
            {t.customRoutePage.title}
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative space-y-6 overflow-hidden rounded-3xl border border-ink/10 bg-porcelain-light p-6 shadow-soft sm:p-10 animate-fade-up [animation-delay:80ms]"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cobalt via-cyan to-cobalt-light" />

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label
                htmlFor="nombre"
                className={cn(
                  "mb-2 block text-xs font-bold uppercase tracking-wider text-ink/70",
                  errors.nombre && "text-destructive",
                )}
              >
                {t.customRoutePage.firstName}
              </Label>
              <Input
                id="nombre"
                value={form.nombre}
                onChange={(e) => update("nombre", e.target.value)}
                className={cn(
                  "h-12 rounded-xl border-ink/15 bg-porcelain/60 focus-visible:border-cobalt focus-visible:ring-cobalt/25",
                  errors.nombre && "border-destructive focus-visible:ring-destructive",
                )}
              />
              {errors.nombre && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.nombre}
                </p>
              )}
            </div>

            <div>
              <Label
                htmlFor="apellidos"
                className={cn(
                  "mb-2 block text-xs font-bold uppercase tracking-wider text-ink/70",
                  errors.apellidos && "text-destructive",
                )}
              >
                {t.customRoutePage.lastName}
              </Label>
              <Input
                id="apellidos"
                value={form.apellidos}
                onChange={(e) => update("apellidos", e.target.value)}
                className={cn(
                  "h-12 rounded-xl border-ink/15 bg-porcelain/60 focus-visible:border-cobalt focus-visible:ring-cobalt/25",
                  errors.apellidos && "border-destructive focus-visible:ring-destructive",
                )}
              />
              {errors.apellidos && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.apellidos}
                </p>
              )}
            </div>
          </div>

          <div>
            <Label
              htmlFor="email"
              className={cn(
                "mb-2 block text-xs font-bold uppercase tracking-wider text-ink/70",
                errors.email && "text-destructive",
              )}
            >
              {t.customRoutePage.email}
            </Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className={cn(
                "h-12 rounded-xl border-ink/15 bg-porcelain/60 focus-visible:border-cobalt focus-visible:ring-cobalt/25",
                errors.email && "border-destructive focus-visible:ring-destructive",
              )}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-destructive">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.email}
              </p>
            )}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label
                htmlFor="folio"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink/70"
              >
                {t.customRoutePage.folio}
              </Label>
              <Input
                id="folio"
                value={form.folio}
                onChange={(e) => update("folio", e.target.value)}
                className="h-12 rounded-xl border-ink/15 bg-porcelain/60 focus-visible:border-cobalt focus-visible:ring-cobalt/25"
              />
            </div>

            <div>
              <Label
                htmlFor="monto"
                className={cn(
                  "mb-2 block text-xs font-bold uppercase tracking-wider text-ink/70",
                  errors.monto && "text-destructive",
                )}
              >
                {t.customRoutePage.amount}
              </Label>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display font-bold text-cobalt">
                  $
                </span>
                <Input
                  id="monto"
                  type="number"
                  min="1"
                  step="0.01"
                  value={form.monto}
                  onChange={(e) => update("monto", e.target.value)}
                  className={cn(
                    "h-12 rounded-xl border-ink/15 bg-porcelain/60 pl-8 font-semibold tabular-nums focus-visible:border-cobalt focus-visible:ring-cobalt/25",
                    errors.monto && "border-destructive focus-visible:ring-destructive",
                  )}
                />
              </div>
              {errors.monto && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.monto}
                </p>
              )}
            </div>
          </div>

          <div className="pt-4">
            <Button
              type="submit"
              size="lg"
              className="h-12 w-full rounded-full bg-gradient-to-r from-cobalt to-cyan px-10 font-bold text-midnight-deep shadow-glow-cobalt transition-all duration-300 hover:brightness-110 sm:w-auto"
            >
              {t.customRoutePage.payBtn}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}