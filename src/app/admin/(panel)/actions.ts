"use server";

import { redirect } from "next/navigation";
import { cerrarSesion } from "@/lib/auth";

export async function cerrarSesionAction() {
  await cerrarSesion();
  redirect("/admin/login");
}
