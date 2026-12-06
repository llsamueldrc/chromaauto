"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  autenticar,
  crearSesion,
  establecerCookieSesion,
  limpiarSesionesExpiradas,
} from "@/lib/auth";
import { ipDe, limitar, limitarPorIp } from "@/lib/rate-limit";
import { contarEventos, registrarEvento } from "@/lib/security-log";
import { limpiarTexto, validarLogin } from "@/lib/validation";

export interface LoginState {
  error?: string;
}

export async function loginAction(
  _estado: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const cabeceras = await headers();
  const ip = ipDe(cabeceras);
  const ruta = "/admin/login";
  let destino = "/admin";

  try {
    if (limpiarTexto(formData.get("empresa"), 100)) {
      await registrarEvento({ tipo: "login_bot", nivel: "warning", ip, ruta });
      return { error: "No pudimos validar el acceso." };
    }

    const limiteIp = await limitarPorIp(cabeceras, {
      limit: 10,
      windowMs: 15 * 60_000,
      scope: "login-ip",
    });
    if (limiteIp.limited) {
      await registrarEvento({
        tipo: "login_rate_limit",
        nivel: "warning",
        ip,
        ruta,
      });
      return { error: "Demasiados intentos. Espera unos minutos." };
    }

    const validado = validarLogin({
      email: formData.get("email"),
      password: formData.get("password"),
    });
    if (!validado.ok) {
      return { error: validado.error };
    }

    const limiteCorreo = await limitar(`login-email:${validado.value.email}`, {
      limit: 5,
      windowMs: 15 * 60_000,
    });
    if (limiteCorreo.limited) {
      await registrarEvento({
        tipo: "login_rate_limit",
        nivel: "warning",
        ip,
        ruta,
        usuario: validado.value.email,
      });
      return {
        error: "Demasiados intentos para este correo. Espera unos minutos.",
      };
    }

    const usuario = await autenticar(
      validado.value.email,
      validado.value.password,
    );
    if (!usuario) {
      const fallos = await contarEventos("login_fallido", ip, 15);
      await registrarEvento({
        tipo: "login_fallido",
        nivel: "warning",
        ip,
        ruta,
        usuario: validado.value.email,
      });
      if (fallos + 1 >= 5) {
        await registrarEvento({
          tipo: "posible_fuerza_bruta",
          nivel: "critical",
          ip,
          ruta,
          usuario: validado.value.email,
          detalle: { fallos: fallos + 1 },
        });
      }
      return { error: "Correo o contraseña incorrectos." };
    }

    const { token, expira } = await crearSesion(
      usuario.id,
      ip,
      cabeceras.get("user-agent") ?? "",
    );
    await establecerCookieSesion(token, expira);
    await limpiarSesionesExpiradas().catch(() => undefined);
    await registrarEvento({
      tipo: "login_exitoso",
      nivel: "info",
      ip,
      ruta,
      usuario: usuario.email,
    });

    const destinoRaw = String(formData.get("next") ?? "");
    if (
      destinoRaw.startsWith("/admin") &&
      !destinoRaw.startsWith("//") &&
      !destinoRaw.includes("\n")
    ) {
      destino = destinoRaw;
    }
  } catch (error) {
    console.error("[admin/login]", error);
    return {
      error: "No pudimos validar el acceso. Intenta de nuevo en un momento.",
    };
  }

  return redirect(destino);
}
