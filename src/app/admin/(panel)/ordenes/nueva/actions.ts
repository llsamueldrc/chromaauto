"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { crearOrden } from "@/lib/orders";
import { registrarEvento } from "@/lib/security-log";
import { validarCreacionOrden } from "@/lib/validation";

export interface NuevaOrdenState {
  error?: string;
}

export async function crearOrdenAction(
  _estado: NuevaOrdenState,
  formData: FormData,
): Promise<NuevaOrdenState> {
  const usuario = await requireUser(["admin", "operador"]);

  const validado = validarCreacionOrden({
    placa: formData.get("placa"),
    vehiculo: formData.get("vehiculo"),
    etapa: Number(formData.get("etapa")),
    ingreso: formData.get("ingreso"),
    entregaEstimada: formData.get("entregaEstimada"),
    servicios: String(formData.get("servicios") ?? "")
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean),
    tecnico: formData.get("tecnico"),
  });

  if (!validado.ok) {
    return { error: validado.error };
  }

  let id: string;
  try {
    const orden = await crearOrden(validado.value);
    id = orden.id;
    await registrarEvento({
      tipo: "orden_creada",
      nivel: "info",
      usuario: usuario.email,
      ruta: "admin/ordenes/nueva",
      detalle: { codigo: orden.codigo, placa: orden.placa },
    });
  } catch (error) {
    console.error("[admin/ordenes/nueva]", error);
    await registrarEvento({
      tipo: "orden_error",
      nivel: "critical",
      usuario: usuario.email,
      ruta: "admin/ordenes/nueva",
      detalle: { mensaje: (error as Error).message },
    }).catch(() => undefined);
    return { error: "No pudimos crear la orden. Intenta de nuevo." };
  }

  redirect(`/admin/ordenes/${id}`);
}
