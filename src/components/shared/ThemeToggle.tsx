"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

function suscribir(alCambiar: () => void) {
  const observer = new MutationObserver(alCambiar);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function leer() {
  return document.documentElement.classList.contains("dark");
}

function leerServidor() {
  return false;
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const oscuro = useSyncExternalStore(suscribir, leer, leerServidor);

  function alternar() {
    const root = document.documentElement;
    const nuevo = !root.classList.contains("dark");
    root.classList.toggle("dark", nuevo);
    try {
      localStorage.setItem("chromaauto.theme", nuevo ? "dark" : "light");
    } catch {
      // Almacenamiento bloqueado: el tema solo dura la sesión.
    }
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={oscuro ? "Activar modo claro" : "Activar modo oscuro"}
      aria-pressed={oscuro}
      title={oscuro ? "Modo claro" : "Modo oscuro"}
      className={`flex h-10 w-10 items-center justify-center border-[1.5px] border-ink bg-cream text-ink shadow-[3px_3px_0_0_#141414] transition-transform hover:bg-cream-2 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${className}`}
    >
      {oscuro ? (
        <Sun size={18} strokeWidth={2.2} aria-hidden />
      ) : (
        <Moon size={18} strokeWidth={2.2} aria-hidden />
      )}
    </button>
  );
}
