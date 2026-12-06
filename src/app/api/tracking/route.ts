import { NextResponse } from "next/server";
import { buscarOrdenPublica } from "@/lib/orders";
import { ipDe, limitarPorIp } from "@/lib/rate-limit";
import { contarEventos, registrarEvento } from "@/lib/security-log";
import { validarRastreo } from "@/lib/validation";
import { SolicitudInvalida, leerJson } from "@/lib/http";

export async function POST(request: Request) {
  const ip = ipDe(request.headers);
  const ruta = "/api/tracking";

  try {
    const limite = await limitarPorIp(request.headers, {
      limit: 10,
      windowMs: 10 * 60_000,
      scope: "tracking",
    });
    if (limite.limited) {
      await registrarEvento({
        tipo: "rate_limit",
        nivel: "warning",
        ip,
        ruta,
        detalle: { alcance: "tracking", retryAfter: limite.retryAfter },
      });
      return NextResponse.json(
        { error: "Demasiadas consultas. Intenta de nuevo en unos minutos." },
        {
          status: 429,
          headers: { "Retry-After": String(limite.retryAfter) },
        },
      );
    }

    const datos = await leerJson(request);
    const validado = validarRastreo(datos);
    if (!validado.ok) {
      return NextResponse.json({ error: validado.error }, { status: 400 });
    }

    const orden = await buscarOrdenPublica(
      validado.value.placa,
      validado.value.codigo,
    );

    if (!orden) {
      const fallos = await contarEventos("rastreo_fallido", ip, 10);
      await registrarEvento({
        tipo: "rastreo_fallido",
        nivel: "info",
        ip,
        ruta,
        detalle: { placa: validado.value.placa },
      });
      if (fallos + 1 >= 10) {
        await registrarEvento({
          tipo: "posible_enumeracion",
          nivel: "critical",
          ip,
          ruta,
          detalle: { fallos: fallos + 1 },
        });
      }
      return NextResponse.json(
        { error: "No encontramos una orden con esa placa y código." },
        { status: 404 },
      );
    }

    return NextResponse.json({ orden });
  } catch (error) {
    if (error instanceof SolicitudInvalida) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("[api/tracking]", error);
    return NextResponse.json(
      { error: "No pudimos consultar la orden. Intenta de nuevo." },
      { status: 503 },
    );
  }
}
