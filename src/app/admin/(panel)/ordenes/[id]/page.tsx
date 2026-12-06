import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { obtenerOrden } from "@/lib/orders";
import { ETAPAS, progreso } from "@/lib/tracking";
import { esUuid } from "@/lib/validation";
import { EditarOrdenForm } from "./EditarOrdenForm";

export const metadata = { title: "Detalle de orden" };
export const instant = false;

export default async function OrdenDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireUser(["admin", "operador"]);
  const { id } = await params;

  if (!esUuid(id)) notFound();

  const orden = await obtenerOrden(id);
  if (!orden) notFound();

  const etapa = ETAPAS.find((item) => item.id === orden.etapa);
  const avance = progreso(orden.etapa);

  return (
    <div className="space-y-6">
      <header>
        <Link
          href="/admin/ordenes"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel underline-offset-4 hover:underline"
        >
          ← Volver a órdenes
        </Link>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {orden.codigo}
            </p>
            <h1 className="display mt-1 text-3xl font-extrabold">
              {orden.placa} · {orden.vehiculo}
            </h1>
            <p className="mt-2 text-sm text-ink-soft">
              Ingreso {orden.ingreso} · Última actualización{" "}
              {orden.actualizado} UTC
            </p>
          </div>
          <span className="border border-ink bg-cream px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em]">
            Etapa {orden.etapa} de 5 · {avance}%
          </span>
        </div>
      </header>

      <section className="border-[1.5px] border-ink bg-cream-2 p-4">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          Etapa actual
        </p>
        <p className="display mt-1 text-xl font-bold">
          {etapa?.nombre ?? `Etapa ${orden.etapa}`}
        </p>
        <p className="mt-1 text-sm text-ink-soft">{etapa?.descripcion}</p>
      </section>

      <EditarOrdenForm orden={orden} />

      <div className="flex flex-wrap gap-3">
        <Link
          href={`/rastreo`}
          className="border border-ink px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors hover:bg-cream-2"
        >
          Ver vista pública
        </Link>
        <span className="border border-line bg-paper px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          Comparte placa {orden.placa} y código {orden.codigo}
        </span>
      </div>
    </div>
  );
}
