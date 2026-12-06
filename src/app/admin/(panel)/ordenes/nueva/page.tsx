import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { NuevaOrdenForm } from "./NuevaOrdenForm";

export const metadata = { title: "Nueva orden" };
export const instant = false;

function isoFecha(dias = 0) {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() + dias);
  return fecha.toISOString().slice(0, 10);
}

export default async function NuevaOrdenPage() {
  await requireUser(["admin", "operador"]);

  return (
    <div className="space-y-6">
      <header>
        <Link
          href="/admin/ordenes"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel underline-offset-4 hover:underline"
        >
          ← Volver a órdenes
        </Link>
        <h1 className="display mt-3 text-3xl font-extrabold">Nueva orden</h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
          Registra el vehículo que entra al taller. La orden quedará visible en
          el panel y rastreable por el cliente con placa y código.
        </p>
      </header>

      <NuevaOrdenForm hoy={isoFecha()} enUnaSemana={isoFecha(7)} />
    </div>
  );
}
