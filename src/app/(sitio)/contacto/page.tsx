import type { Metadata } from "next";
import {
  ArrowUpRight,
  AtSign,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { ContactoForm } from "@/components/contacto/ContactoForm";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos por WhatsApp, teléfono o correo. Agendar una inspección sin costo en Caracas, Valencia o Maracaibo.",
};

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title={
          <>
            Hablemos de
            <br />
            tu <span className="text-steel">carro.</span>
          </>
        }
        description="Cuéntanos qué necesitas y te respondemos con un diagnóstico honesto. Sin compromiso, sin letra pequeña."
      />

      <section className="border-b border-ink py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-6 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:px-12">
          <div className="space-y-4">
            <div className="border-[1.5px] border-ink bg-steel p-6 text-cream shadow-[5px_5px_0_0_#141414]">
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center border border-cream/30 bg-cream/10">
                  <MessageCircle size={20} aria-hidden />
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-cream/60">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 animate-blink bg-cream"
                  />
                  En línea
                </span>
              </div>
              <h2 className="display mt-5 text-2xl font-extrabold">
                WhatsApp directo
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream/65">
                La vía más rápida para enviar fotos del daño y recibir una
                orientación inmediata.
              </p>
              <p className="mt-4 font-mono text-lg font-bold tracking-[0.06em]">
                +58 412-123-4567
              </p>
              <a
                href="https://wa.me/584121234567"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 border border-cream/40 px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-cream/10"
              >
                Abrir WhatsApp
                <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>

            <div className="border-[1.5px] border-ink bg-paper p-5 shadow-[4px_4px_0_0_#141414]">
              <ul className="divide-y divide-line">
                <li className="flex items-center gap-3 py-3 first:pt-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink bg-cream text-steel">
                    <Phone size={15} aria-hidden />
                  </span>
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                      Taller central
                    </p>
                    <a
                      href="tel:+582125550142"
                      className="text-sm font-semibold hover:text-steel"
                    >
                      +58 212-555-0142
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3 py-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink bg-cream text-steel">
                    <Mail size={15} aria-hidden />
                  </span>
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                      Correo
                    </p>
                    <a
                      href="mailto:hola@chromaauto.com.ve"
                      className="text-sm font-semibold hover:text-steel"
                    >
                      hola@chromaauto.com.ve
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3 py-3 last:pb-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink bg-cream text-steel">
                    <AtSign size={15} aria-hidden />
                  </span>
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                      Instagram
                    </p>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold hover:text-steel"
                    >
                      @chromaauto
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="border-[1.5px] border-ink bg-cream-2 p-5">
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                <Clock size={14} aria-hidden className="text-steel" />
                Horario de atención
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-muted">Lunes a viernes</p>
                  <p className="font-display text-base font-bold">8:00 – 17:30</p>
                </div>
                <div>
                  <p className="text-muted">Sábado</p>
                  <p className="font-display text-base font-bold">8:00 – 13:00</p>
                </div>
              </div>
            </div>

            <div className="border-[1.5px] border-ink bg-dark p-5 text-cream">
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/50">
                <MapPin size={14} aria-hidden className="text-steel-bright" />
                Tres sedes
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cream/65">
                Caracas · Los Ruices
                <br />
                Valencia · San Diego
                <br />
                Maracaibo · Cecilio Acosta
              </p>
            </div>
          </div>

          <ContactoForm />
        </div>
      </section>

      <CtaBand
        eyebrow="Atajo"
        titulo="¿Prefieres empezar por el precio?"
        descripcion="Abre el cotizador, elige tu vehículo y obtén un estimado en menos de un minuto. Después lo ajustamos en la inspección."
        primarioHref="/cotizador"
        primarioLabel="Abrir cotizador"
      />
    </>
  );
}
