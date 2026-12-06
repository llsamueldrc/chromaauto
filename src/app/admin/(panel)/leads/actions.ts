"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { marcarLeadAtendido } from "@/lib/orders";
import { esUuid } from "@/lib/validation";

export async function marcarLeadAction(formData: FormData) {
  await requireUser(["admin"]);

  const id = String(formData.get("id") ?? "");
  if (!esUuid(id)) return;

  const atendidoActual = formData.get("atendido") === "true";
  await marcarLeadAtendido(id, !atendidoActual);
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}
