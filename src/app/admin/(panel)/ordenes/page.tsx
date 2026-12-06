import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { listarOrdenes } from "@/lib/orders";
import { ETAPAS } from "@/lib/tracking";

export const metadata = { title: "Órdenes" };
export const instant = false;

export default async function OrdenesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; etapa?: string }>;
}) {
  await requireUser();
  const params = await searchParams;

  const busqueda = params.q?.trim() ?? "";
  const etapaNum = params.etapa ? Number(params.etapa) : NaN;
  const etapa =
    Number.isInteger(etapaNum) && etapaNum >= 1 && etapaNum <= 5
      ? etapaNum
      : undefined;

  const ordenes = await listarOrdenes({ etapa, busqueda });

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-muted">Taller</p>
          <h1 className="display mt-2 text-3xl font-extrabold">Órdenes</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
            Cola de vehículos en el taller. Entra a una orden para validar la
            etapa, el técnico y la entrega estimada.
          </p>
        </div>
        <Link
          href="/admin/ordenes/nueva"
          className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-ink px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow-[3px_3px_0_0_#1E3A8A] transition-all hover:bg-steel active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          Nueva orden
        </Link>
      </header>

      <form
        method="get"
        className="flex flex-col gap-3 border-[1.5px] border-ink bg-paper p-4 shadow-[4px_4px_0_0_#141414] sm:flex-row sm:items-end"
      >
        <label className="flex-1">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            Buscar
          </span>
          <input
            name="q"
            defaultValue={busqueda}
            placeholder="Placa, código o vehículo"
            className="mt-2 w-full border-[1.5px] border-ink bg-cream px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-steel"
          />
        </label>
        <label className="sm:w-64">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            Etapa
          </span>
          <select
            name="etapa"
            defaultValue={params.etapa ?? ""}
            className="mt-2 w-full border-[1.5px] border-ink bg-cream px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-steel"
          >
            <option value="">Todas</option>
            {ETAPAS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id}. {item.nombre}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="border-[1.5px] border-ink bg-steel px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow-[3px_3px_0_0_#141414] transition-transform hover:bg-steel-bright active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          Filtrar
        </button>
      </form>

      <div className="overflow-x-auto border-[1.5px] border-ink bg-paper shadow-[4px_4px_0_0_#141414]">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-line bg-cream-2">
            <tr className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              <th className="px-4 py-3">Código</th>
              <th className="px-4 py-3">Placa</th>
              <th className="px-4 py-3">Vehículo</th>
              <th className="px-4 py-3">Etapa</th>
              <th className="px-4 py-3">Entrega</th>
              <th className="px-4 py-3">Actualizado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {ordenes.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-muted">
                  No hay órdenes con esos filtros.
                </td>
              </tr>
            ) : (
              ordenes.map((orden) => (
                <tr key={orden.id} className="hover:bg-cream-2">
                  <td className="px-4 py-3 font-mono text-xs">
                    <Link
                      href={`/admin/ordenes/${orden.id}`}
                      className="font-semibold text-steel underline-offset-4 hover:underline"
                    >
                      {orden.codigo}
                    </Link>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{orden.placa}</td>
                  <td className="px-4 py-3">{orden.vehiculo}</td>
                  <td className="px-4 py-3">
                    <span className="border border-ink bg-cream px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em]">
                      {orden.etapa} ·{" "}
                      {ETAPAS.find((item) => item.id === orden.etapa)?.nombre}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs">{orden.entregaEstimada}</td>
                  <td className="px-4 py-3 font-mono text-[10px] text-muted">
                    {orden.actualizado}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
