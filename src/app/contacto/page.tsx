"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { useLanguage } from "@/lib/language-context";

export default function ContactoPage() {
  const { t } = useLanguage();

  const info = [
    {
      icon: Mail,
      label: t.contactPage.info.email,
      value: "administracion@tecnologiavertex.com",
      href: "mailto:administracion@tecnologiavertex.com",
    },
    {
      icon: Phone,
      label: t.contactPage.info.phone,
      value: "+52 1 55 2648 5219",
      href: "tel:+5215526485219",
    },
    {
      icon: MapPin,
      label: t.contactPage.info.address,
      value:
        "Torcuato Tasso No. 245 Piso 4, Despacho 401, Col. Polanco V Sección, Miguel Hidalgo, C.P. 11560, CDMX",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.contactPage.hero.eyebrow}
        title={t.contactPage.hero.title}
        crumb={t.contactPage.hero.crumb}
        description={t.contactPage.hero.desc}
      />

      <section className="bg-porcelain py-16 lg:py-24">
        <div className="container grid gap-12 lg:grid-cols-[0.95fr_1.25fr] lg:items-start">
          {/* Left: info cards + map */}
          <div className="order-2 space-y-4 lg:order-1">
            {info.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="group hover-lift flex items-start gap-4 rounded-2xl border border-ink/10 bg-porcelain-light p-6 shadow-soft hover:border-cobalt/35">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-midnight to-midnight-light text-cyan-light transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow text-cobalt">{item.label}</p>
                    <p className="mt-1.5 break-words leading-relaxed text-ink/80">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
              return item.href ? (
                <a key={item.label} href={item.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            <div className="overflow-hidden rounded-3xl border border-ink/10 bg-porcelain-light p-2 shadow-soft">
              <iframe
                title="Mapa Tecnología Vertex"
                src="https://www.google.com/maps?q=Torcuato+Tasso+245,+Polanco,+CDMX&output=embed"
                className="h-60 w-full rounded-2xl grayscale-[0.25] contrast-[1.05]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: contact form */}
          <div className="order-1 lg:order-2">
            <span className="eyebrow inline-flex items-center gap-2 text-cobalt">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              {t.contactPage.formEyebrow}
            </span>
            <h2 className="mb-8 mt-3 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl lg:text-5xl">
              {t.contactPage.formTitle}
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}