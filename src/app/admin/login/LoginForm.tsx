"use client";

import { useActionState } from "react";
import { KeyRound, LogIn } from "lucide-react";
import { loginAction, type LoginState } from "./actions";

export function LoginForm({ next }: { next: string }) {
  const [estado, accion, pendiente] = useActionState<LoginState, FormData>(
    loginAction,
    {},
  );

  return (
    <div className="w-full max-w-md border-[1.5px] border-ink bg-paper p-6 shadow-[6px_6px_0_0_#1E3A8A] sm:p-8">
      <span className="flex h-12 w-12 items-center justify-center border-[1.5px] border-ink bg-ink text-cream">
        <KeyRound size={22} strokeWidth={1.8} aria-hidden />
      </span>
      <p className="eyebrow mt-5 text-muted">ChromaAuto</p>
      <h1 className="display mt-2 text-2xl font-extrabold sm:text-3xl">
        Acceso al panel
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        Ingresa con tu cuenta de administrador u operador para gestionar las
        órdenes del taller.
      </p>

      <form action={accion} className="mt-6 space-y-4">
        <input type="hidden" name="next" value={next} />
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

        <div>
          <label
            htmlFor="email"
            className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted"
          >
            Correo
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            required
            className={inputClass}
            placeholder="tu@chromaauto.com"
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted"
          >
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={inputClass}
            placeholder="••••••••••••"
          />
        </div>

        {estado.error ? (
          <p
            role="alert"
            className="border border-red/40 bg-red/5 px-3 py-2 text-xs text-red"
          >
            {estado.error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pendiente}
          className="inline-flex w-full items-center justify-center gap-2 border-[1.5px] border-ink bg-ink px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow-[3px_3px_0_0_#1E3A8A] transition-all hover:bg-steel active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogIn size={14} aria-hidden />
          {pendiente ? "Validando…" : "Entrar"}
        </button>
      </form>
    </div>
  );
}

const inputClass =
  "mt-2 w-full border-[1.5px] border-ink bg-cream px-3 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-steel";
