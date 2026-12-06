"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { actualizarOrden } from "@/lib/orders";
import { registrarEvento } from "@/lib/security-log";
import { esUuid, validarOrdenActualizada } from "@/lib/validation";

export interface EditarOrdenState {
  error?: string;
  ok?: boolean;
}

export async function actualizarOrdenAction(
  _estado: EditarOrdenState,
  formData: FormData,
): Promise<EditarOrdenState> {
  const usuario = await requireUser(["admin", "operador"]);

  const id = String(formData.get("id") ?? "");
  if (!esUuid(id)) {
    return { error: "La orden no es válida." };
  }

  const validado = validarOrdenActualizada({
    etapa: formData.get("etapa") ? Number(formData.get("etapa")) : undefined,
    tecnico: formData.get("tecnico") ?? undefined,
    entregaEstimada: formData.get("entregaEstimada") ?? undefined,
    servicios: String(formData.get("servicios") ?? "")
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean),
  });

  if (!validado.ok) {
    return { error: validado.error };
  }

  try {
    const orden = await actualizarOrden(id, validado.value);
    if (!orden) {
      return { error: "No encontramos la orden." };
    }
    await registrarEvento({
      tipo: "orden_actualizada",
      nivel: "info",
      usuario: usuario.email,
      ruta: `admin/ordenes/${id}`,
      detalle: { codigo: orden.codigo, cambios: validado.value },
    });
  } catch (error) {
    console.error("[admin/ordenes/editar]", error);
    return { error: "No pudimos guardar los cambios. Intenta de nuevo." };
  }

  revalidatePath(`/admin/ordenes/${id}`);
  revalidatePath("/admin/ordenes");
  revalidatePath("/admin");
  return { ok: true };
}
