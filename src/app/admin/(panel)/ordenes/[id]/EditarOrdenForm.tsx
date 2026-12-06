"use client";

import { useActionState } from "react";
import type { OrdenAdmin } from "@/lib/types";
import { actualizarOrdenAction, type EditarOrdenState } from "./actions";

export function EditarOrdenForm({ orden }: { orden: OrdenAdmin }) {
  const [estado, accion, pendiente] = useActionState<
    EditarOrdenState,
    FormData
  >(actualizarOrdenAction, {});

  return (
    <form
      action={accion}
      className="space-y-5 border-[1.5px] border-ink bg-paper p-5 shadow-[4px_4px_0_0_#141414] sm:p-7"
    >
      <input type="hidden" name="id" value={orden.id} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="Etapa actual" htmlFor="etapa" requerido>
          <select
            id="etapa"
            name="etapa"
            defaultValue={String(orden.etapa)}
            className={inputClass}
          >
            {[1, 2, 3, 4, 5].map((etapa) => (
              <option key={etapa} value={etapa}>
                {etapa}
              </option>
            ))}
          </select>
        </Campo>
        <Campo etiqueta="Entrega estimada" htmlFor="entregaEstimada" requerido>
          <input
            id="entregaEstimada"
            name="entregaEstimada"
            type="date"
            defaultValue={orden.entregaEstimada}
            className={inputClass}
          />
        </Campo>
        <div className="sm:col-span-2">
          <Campo etiqueta="Técnico responsable" htmlFor="tecnico" requerido>
            <input
              id="tecnico"
              name="tecnico"
              defaultValue={orden.tecnico}
              className={inputClass}
            />
          </Campo>
        </div>
        <div className="sm:col-span-2">
          <Campo etiqueta="Servicios (uno por línea)" htmlFor="servicios">
            <textarea
              id="servicios"
              name="servicios"
              rows={5}
              defaultValue={orden.servicios.join("\n")}
              className={`${inputClass} resize-y`}
            />
          </Campo>
        </div>
      </div>

      {estado.error ? (
        <p
          role="alert"
          className="border border-red/40 bg-red/5 px-3 py-2 text-xs text-red"
        >
          {estado.error}
        </p>
      ) : null}

      {estado.ok ? (
        <p
          role="status"
          className="border border-green-600/40 bg-green-600/5 px-3 py-2 text-xs text-green-700"
        >
          Cambios guardados. El cliente verá la etapa actualizada al instante.
        </p>
      ) : null}

      <div className="flex justify-end border-t border-line pt-5">
        <button
          type="submit"
          disabled={pendiente}
          className="border-[1.5px] border-ink bg-ink px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow-[3px_3px_0_0_#1E3A8A] transition-all hover:bg-steel active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pendiente ? "Guardando…" : "Guardar cambios"}
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "mt-2 w-full border-[1.5px] border-ink bg-cream px-3 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-steel";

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
        className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted"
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
