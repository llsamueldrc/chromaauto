import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { contarResumen, listarOrdenes } from "@/lib/orders";
import { ETAPAS } from "@/lib/tracking";

export const metadata = { title: "Resumen" };
export const instant = false;

export default async function PanelPage() {
  const usuario = await requireUser();
  const [resumen, ordenes] = await Promise.all([
    contarResumen(),
    listarOrdenes({}),
  ]);
  const recientes = ordenes.slice(0, 6);

  const tarjetas = [
    { etiqueta: "Órdenes totales", valor: resumen.total },
    { etiqueta: "En proceso", valor: resumen.enProceso },
    { etiqueta: "Entregadas", valor: resumen.entregadas },
    { etiqueta: "Leads últimas 24 h", valor: resumen.leadsHoy },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-muted">Panel de taller</p>
          <h1 className="display mt-2 text-3xl font-extrabold">
            Hola, {usuario.nombre}.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
            Valida las órdenes que entran, actualiza etapas y revisa las
            solicitudes de contacto.
          </p>
        </div>
        <Link
          href="/admin/ordenes/nueva"
          className="inline-flex items-center gap-2 border-[1.5px] border-ink bg-ink px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cream shadow-[3px_3px_0_0_#1E3A8A] transition-all hover:bg-steel active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          Nueva orden
        </Link>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tarjetas.map((tarjeta) => (
          <div
            key={tarjeta.etiqueta}
            className="border-[1.5px] border-ink bg-paper p-4 shadow-[4px_4px_0_0_#141414]"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              {tarjeta.etiqueta}
            </p>
            <p className="display mt-2 text-3xl font-extrabold">
              {tarjeta.valor}
            </p>
          </div>
        ))}
      </section>

      <section className="border-[1.5px] border-ink bg-paper shadow-[4px_4px_0_0_#141414]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h2 className="font-display text-base font-bold">Órdenes recientes</h2>
          <Link
            href="/admin/ordenes"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel underline-offset-4 hover:underline"
          >
            Ver todas
          </Link>
        </div>

        {recientes.length === 0 ? (
          <p className="px-4 py-8 text-sm text-muted">
            Aún no hay órdenes. Crea la primera desde “Nueva orden”.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {recientes.map((orden) => {
              const etapa = ETAPAS.find((item) => item.id === orden.etapa);
              return (
                <li key={orden.id}>
                  <Link
                    href={`/admin/ordenes/${orden.id}`}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-cream-2"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        {orden.codigo}
                      </p>
                      <p className="text-sm font-semibold">
                        {orden.placa} · {orden.vehiculo}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold">
                        {etapa?.nombre ?? `Etapa ${orden.etapa}`}
                      </p>
                      <p className="font-mono text-[10px] text-muted">
                        {orden.entregaEstimada}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
