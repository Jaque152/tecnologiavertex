"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/lib/language-context";
import { toast } from "sonner";
import { sendContactEmail } from "@/app/actions";

type Errors = Partial<Record<"nombre" | "email" | "mensaje", string>>;

export function ContactForm() {
  const { t, language } = useLanguage();

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const next: Errors = {};
    if (!form.nombre.trim()) {
      next.nombre = language === "es" ? "Campo requerido." : "Required field.";
    }
    if (!form.email.trim()) {
      next.email = language === "es" ? "Campo requerido." : "Required field.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = language === "es" ? "Formato inválido." : "Invalid format.";
    }
    if (!form.mensaje.trim()) {
      next.mensaje = language === "es" ? "Campo requerido." : "Required field.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Enviar datos al Server Action
    const result = await sendContactEmail(form, language);

    setLoading(false);

    if (result.success) {
      setSent(true);
      toast.success(t.contact.successTitle, {
        description: t.contact.successDesc,
      });
    } else {
      toast.error("Error", {
        description:
          language === "es"
            ? "No se pudo enviar el mensaje."
            : "Failed to send message.",
      });
    }
  }

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key as keyof Errors]) {
      setErrors((er) => ({ ...er, [key]: undefined }));
    }
  }

  if (sent) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-cobalt/20 bg-porcelain-light px-8 py-16 text-center shadow-soft animate-scale-in">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cobalt to-cyan" />
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-cobalt to-cyan text-porcelain-light shadow-glow-cobalt">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold text-midnight">
          {t.contact.successTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-sm leading-relaxed text-ink/70">
          {t.contact.successDesc}
        </p>
        <Button
          variant="outline"
          className="mt-8 rounded-full border-cobalt/30 px-6 text-cobalt hover:bg-cobalt hover:text-porcelain-light"
          onClick={() => {
            setForm({ nombre: "", email: "", asunto: "", mensaje: "" });
            setSent(false);
          }}
        >
          {t.contact.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative overflow-hidden rounded-3xl border border-ink/10 bg-porcelain-light p-6 shadow-soft sm:p-9"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cobalt via-cyan to-cobalt-light" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="nombre" className="text-xs font-bold uppercase tracking-wider text-ink/70">
            {t.contact.name}
          </Label>
          <Input
            id="nombre"
            value={form.nombre}
            onChange={(e) => update("nombre", e.target.value)}
            placeholder={t.contact.placeholderName}
            aria-invalid={!!errors.nombre}
            className="h-11 rounded-xl border-ink/15 bg-porcelain/60 transition-all focus-visible:border-cobalt focus-visible:ring-cobalt/25"
          />
          {errors.nombre && (
            <p className="text-xs font-medium text-destructive">{errors.nombre}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-ink/70">
            {t.contact.email}
          </Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder={t.contact.placeholderEmail}
            aria-invalid={!!errors.email}
            className="h-11 rounded-xl border-ink/15 bg-porcelain/60 transition-all focus-visible:border-cobalt focus-visible:ring-cobalt/25"
          />
          {errors.email && (
            <p className="text-xs font-medium text-destructive">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Label htmlFor="asunto" className="text-xs font-bold uppercase tracking-wider text-ink/70">
          {t.contact.subject}
        </Label>
        <Input
          id="asunto"
          value={form.asunto}
          onChange={(e) => update("asunto", e.target.value)}
          placeholder={t.contact.placeholderSubject}
          className="h-11 rounded-xl border-ink/15 bg-porcelain/60 transition-all focus-visible:border-cobalt focus-visible:ring-cobalt/25"
        />
      </div>

      <div className="mt-5 space-y-2">
        <Label htmlFor="mensaje" className="text-xs font-bold uppercase tracking-wider text-ink/70">
          {t.contact.message}
        </Label>
        <Textarea
          id="mensaje"
          value={form.mensaje}
          onChange={(e) => update("mensaje", e.target.value)}
          placeholder={t.contact.placeholderMessage}
          rows={5}
          aria-invalid={!!errors.mensaje}
          className="rounded-xl border-ink/15 bg-porcelain/60 transition-all focus-visible:border-cobalt focus-visible:ring-cobalt/25"
        />
        {errors.mensaje && (
          <p className="text-xs font-medium text-destructive">{errors.mensaje}</p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={loading}
        className="mt-7 w-full rounded-full bg-cobalt px-8 font-semibold text-porcelain-light shadow-sm transition-all duration-300 hover:bg-cobalt-deep hover:shadow-glow-cobalt sm:w-auto"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {t.contact.sending}
          </>
        ) : (
          <>
            {t.contact.send}
            <Send className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}