"use client";

import { useState } from "react";
import {
  ArrowRight,
  CircleCheck,
  MessageCircle,
  Send,
} from "lucide-react";

const SEDES = ["Caracas · Los Ruices", "Valencia · San Diego", "Maracaibo · Cecilio Acosta", "Aún no lo sé"];

const inicial = {
  nombre: "",
  telefono: "",
  correo: "",
  sede: SEDES[0],
  vehiculo: "",
  mensaje: "",
};

interface SolicitudEnviada {
  nombre: string;
  telefono: string;
  sede: string;
  vehiculo?: string;
  mensaje: string;
}

export function ContactoForm() {
  const [form, setForm] = useState(inicial);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState<SolicitudEnviada | null>(null);

  function actualizar(campo: keyof typeof inicial, valor: string) {
    setForm((actual) => ({ ...actual, [campo]: valor }));
    if (error) setError("");
  }

  async function enviar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formulario = new FormData(event.currentTarget);
    const empresa = String(formulario.get("empresa") ?? "");

    if (
      !form.nombre.trim() ||
      !form.telefono.trim() ||
      !form.mensaje.trim()
    ) {
      setError("Completa tu nombre, teléfono y mensaje para continuar.");
      return;
    }

    setEnviando(true);
    setError("");

    try {
      const respuesta = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, empresa }),
      });
      const cuerpo = (await respuesta.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!respuesta.ok) {
        setError(
          cuerpo.error ??
            "No pudimos registrar tu solicitud. Intenta de nuevo.",
        );
        return;
      }

      setEnviado({
        nombre: form.nombre.trim(),
        telefono: form.telefono.trim(),
        sede: form.sede,
        vehiculo: form.vehiculo.trim() || undefined,
        mensaje: form.mensaje.trim(),
      });
    } catch {
      setError(
        "No pudimos conectar con el servidor. Revisa tu conexión o escríbenos por WhatsApp.",
      );
    } finally {
      setEnviando(false);
    }
  }

  const whatsapp = enviado
    ? `https://wa.me/584121234567?text=${encodeURIComponent(
        `Hola ChromaAuto, soy ${enviado.nombre}. ${enviado.mensaje} Vehículo: ${enviado.vehiculo ?? "no indicado"}. Sede: ${enviado.sede}. Teléfono: ${enviado.telefono}.`,
      )}`
    : "https://wa.me/584121234567";

  if (enviado) {
    return (
      <div className="border-[1.5px] border-ink bg-paper p-6 shadow-[6px_6px_0_0_#1E3A8A] sm:p-8">
        <span className="flex h-14 w-14 items-center justify-center border-[1.5px] border-ink bg-steel text-cream shadow-[3px_3px_0_0_#141414]">
          <CircleCheck size={26} strokeWidth={1.8} aria-hidden />
        </span>
        <h2 className="display mt-5 text-2xl font-extrabold sm:text-3xl">
          Solicitud registrada.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Gracias, {enviado.nombre}. Un asesor recibirá tu solicitud y te
          contactará pronto. Si prefieres adelantar la conversación, envíala por
          WhatsApp o llámanos al{" "}
          <a href="tel:+582125550142" className="font-semibold underline">
            +58 212-555-0142
          </a>
          .
        </p>

        <div className="mt-4 border border-line bg-cream-2 p-4 text-xs text-ink-soft">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            Resumen
          </p>
          <p className="mt-2">
            <span className="font-semibold">Sede:</span> {enviado.sede}
          </p>
          {enviado.vehiculo ? (
            <p>
              <span className="font-semibold">Vehículo:</span>{" "}
              {enviado.vehiculo}
            </p>
          ) : null}
          <p className="mt-1 line-clamp-3">{enviado.mensaje}</p>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-steel px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow-[3px_3px_0_0_#141414] transition-transform hover:bg-steel-bright active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            <MessageCircle size={15} aria-hidden />
            Enviar por WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setEnviado(null);
              setForm(inicial);
            }}
            className="inline-flex items-center gap-2 border border-ink px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-cream-2"
          >
            Enviar otra
            <ArrowRight size={14} aria-hidden />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={enviar}
      className="border-[1.5px] border-ink bg-paper p-5 shadow-[6px_6px_0_0_#1E3A8A] sm:p-7"
    >
      <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="empresa">Empresa</label>
        <input
          id="empresa"
          name="empresa"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-muted">Escríbenos</p>
          <h2 className="display mt-2 text-2xl font-extrabold sm:text-3xl">
            Cuéntanos qué necesitas.
          </h2>
        </div>
        <span className="hidden border border-ink bg-cream px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted sm:block">
          Respuesta ~15 min
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="Nombre y apellido" htmlFor="nombre" requerido>
          <input
            id="nombre"
            value={form.nombre}
            onChange={(event) => actualizar("nombre", event.target.value)}
            placeholder="Ej. Daniela Martínez"
            className={inputClass}
            autoComplete="name"
            required
          />
        </Campo>
        <Campo etiqueta="Teléfono / WhatsApp" htmlFor="telefono" requerido>
          <input
            id="telefono"
            value={form.telefono}
            onChange={(event) => actualizar("telefono", event.target.value)}
            placeholder="+58 412 000 0000"
            className={inputClass}
            inputMode="tel"
            autoComplete="tel"
            required
          />
        </Campo>
        <Campo etiqueta="Correo (opcional)" htmlFor="correo">
          <input
            id="correo"
            type="email"
            value={form.correo}
            onChange={(event) => actualizar("correo", event.target.value)}
            placeholder="tu@correo.com"
            className={inputClass}
            autoComplete="email"
          />
        </Campo>
        <Campo etiqueta="Sede de interés" htmlFor="sede">
          <select
            id="sede"
            value={form.sede}
            onChange={(event) => actualizar("sede", event.target.value)}
            className={inputClass}
          >
            {SEDES.map((sede) => (
              <option key={sede} value={sede}>
                {sede}
              </option>
            ))}
          </select>
        </Campo>
        <div className="sm:col-span-2">
          <Campo etiqueta="Vehículo (marca, modelo y año)" htmlFor="vehiculo">
            <input
              id="vehiculo"
              value={form.vehiculo}
              onChange={(event) => actualizar("vehiculo", event.target.value)}
              placeholder="Ej. Toyota Corolla 2022"
              className={inputClass}
            />
          </Campo>
        </div>
        <div className="sm:col-span-2">
          <Campo etiqueta="Mensaje" htmlFor="mensaje" requerido>
            <textarea
              id="mensaje"
              value={form.mensaje}
              onChange={(event) => actualizar("mensaje", event.target.value)}
              rows={4}
              placeholder="Cuéntanos el daño, la pieza o el servicio que buscas…"
              className={`${inputClass} resize-y`}
              required
            />
          </Campo>
        </div>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 border border-red/40 bg-red/5 px-3 py-2 text-xs text-red"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col justify-between gap-3 border-t border-line pt-5 sm:flex-row sm:items-center">
        <p className="max-w-xs text-[10px] leading-relaxed text-muted">
          Al continuar aceptas que usemos tus datos para contactarte por
          teléfono o WhatsApp. No compartimos tu información.
        </p>
        <button
          type="submit"
          disabled={enviando}
          className="inline-flex items-center justify-center gap-2 border-[1.5px] border-ink bg-ink px-6 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow-[4px_4px_0_0_#1E3A8A] transition-all hover:bg-steel active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send size={14} aria-hidden />
          {enviando ? "Enviando…" : "Enviar solicitud"}
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "w-full border-[1.5px] border-ink bg-cream px-3 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-steel";

function Campo({
  etiqueta,
  htmlFor,
  requerido = false,
  children,
}: {
  etiqueta: string;
  htmlFor: string;
  requerido?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted"
      >
        {etiqueta}
        {requerido ? (
          <span className="text-red" aria-hidden>
            *
          </span>
        ) : null}
      </label>
      {children}
    </div>
  );
}
