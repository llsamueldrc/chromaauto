import { requireUser } from "@/lib/auth";
import { listarEventos } from "@/lib/orders";

export const metadata = { title: "Seguridad" };
export const instant = false;

const COLORES: Record<string, string> = {
  critical: "border-red/40 bg-red/5 text-red",
  warning: "border-amber-500/40 bg-amber-500/5 text-amber-700",
  info: "border-line bg-cream-2 text-ink-soft",
};

export default async function SeguridadPage() {
  await requireUser(["admin"]);
  const eventos = await listarEventos();
  const criticos = eventos.filter((evento) => evento.nivel === "critical");

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow text-muted">Auditoría</p>
        <h1 className="display mt-2 text-3xl font-extrabold">
          Eventos de seguridad
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Últimos 200 eventos registrados: inicios de sesión, accesos denegados,
          límites de solicitudes y posibles intentos de enumeración.{" "}
          {criticos.length > 0
            ? `Hay ${criticos.length} eventos críticos en esta vista.`
            : "Sin eventos críticos en esta vista."}
        </p>
      </header>

      <div className="overflow-x-auto border-[1.5px] border-ink bg-paper shadow-[4px_4px_0_0_#141414]">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-line bg-cream-2">
            <tr className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              <th className="px-3 py-3">Fecha (UTC)</th>
              <th className="px-3 py-3">Nivel</th>
              <th className="px-3 py-3">Tipo</th>
              <th className="px-3 py-3">IP</th>
              <th className="px-3 py-3">Usuario</th>
              <th className="px-3 py-3">Ruta</th>
              <th className="px-3 py-3">Detalle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {eventos.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3 py-8 text-muted">
                  Todavía no hay eventos registrados.
                </td>
              </tr>
            ) : (
              eventos.map((evento) => (
                <tr key={evento.id} className="align-top">
                  <td className="whitespace-nowrap px-3 py-3 font-mono text-[10px] text-muted">
                    {evento.ts}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] ${
                        COLORES[evento.nivel] ?? COLORES.info
                      }`}
                    >
                      {evento.nivel}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-mono text-[11px]">
                    {evento.tipo}
                  </td>
                  <td className="px-3 py-3 font-mono text-[10px]">
                    {evento.ip ?? "—"}
                  </td>
                  <td className="px-3 py-3 font-mono text-[10px]">
                    {evento.usuario ?? "—"}
                  </td>
                  <td className="px-3 py-3 font-mono text-[10px]">
                    {evento.ruta ?? "—"}
                  </td>
                  <td className="max-w-xs px-3 py-3">
                    {evento.detalle ? (
                      <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-[10px] text-muted">
                        {JSON.stringify(evento.detalle)}
                      </pre>
                    ) : (
                      "—"
                    )}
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
