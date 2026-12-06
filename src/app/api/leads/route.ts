import { NextResponse } from "next/server";
import { crearLead } from "@/lib/orders";
import { ipDe, limitarPorIp } from "@/lib/rate-limit";
import { registrarEvento } from "@/lib/security-log";
import { limpiarTexto, validarLead } from "@/lib/validation";
import { SolicitudInvalida, leerJson } from "@/lib/http";

export async function POST(request: Request) {
  const ip = ipDe(request.headers);
  const ruta = "/api/leads";

  try {
    const limite = await limitarPorIp(request.headers, {
      limit: 5,
      windowMs: 10 * 60_000,
      scope: "lead",
    });
    if (limite.limited) {
      await registrarEvento({
        tipo: "rate_limit",
        nivel: "warning",
        ip,
        ruta,
        detalle: { alcance: "lead", retryAfter: limite.retryAfter },
      });
      return NextResponse.json(
        { error: "Demasiadas solicitudes. Intenta de nuevo en unos minutos." },
        {
          status: 429,
          headers: { "Retry-After": String(limite.retryAfter) },
        },
      );
    }

    const datos = await leerJson(request);

    if (limpiarTexto(datos.empresa, 100)) {
      await registrarEvento({ tipo: "lead_bot", nivel: "warning", ip, ruta });
      return NextResponse.json({ ok: true });
    }

    const validado = validarLead(datos);
    if (!validado.ok) {
      await registrarEvento({
        tipo: "lead_invalido",
        nivel: "info",
        ip,
        ruta,
        detalle: { error: validado.error },
      });
      return NextResponse.json({ error: validado.error }, { status: 400 });
    }

    await crearLead(validado.value, ip);
    await registrarEvento({ tipo: "lead_creado", nivel: "info", ip, ruta });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof SolicitudInvalida) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("[api/leads]", error);
    await registrarEvento({
      tipo: "lead_error",
      nivel: "critical",
      ip,
      ruta,
      detalle: { mensaje: (error as Error).message },
    }).catch(() => undefined);
    return NextResponse.json(
      { error: "No pudimos registrar tu solicitud. Intenta de nuevo." },
      { status: 503 },
    );
  }
}
