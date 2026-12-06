import { requireUser } from "@/lib/auth";
import { listarLeads } from "@/lib/orders";
import { marcarLeadAction } from "./actions";

export const metadata = { title: "Leads" };
export const instant = false;

export default async function LeadsPage() {
  await requireUser(["admin"]);
  const leads = await listarLeads();
  const pendientes = leads.filter((lead) => !lead.atendido).length;

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow text-muted">Contacto</p>
        <h1 className="display mt-2 text-3xl font-extrabold">
          Leads entrantes
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
          Solicitudes enviadas desde el formulario público. {pendientes} sin
          atender de {leads.length} en total.
        </p>
      </header>

      {leads.length === 0 ? (
        <p className="border-[1.5px] border-ink bg-paper p-6 text-sm text-muted shadow-[4px_4px_0_0_#141414]">
          Todavía no hay solicitudes.
        </p>
      ) : (
        <ul className="space-y-4">
          {leads.map((lead) => (
            <li
              key={lead.id}
              className="border-[1.5px] border-ink bg-paper p-5 shadow-[4px_4px_0_0_#141414]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold">
                    {lead.nombre}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    {lead.creado} UTC · {lead.sede}
                  </p>
                </div>
                <span
                  className={`border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] ${
                    lead.atendido
                      ? "border-green-600/40 bg-green-600/5 text-green-700"
                      : "border-ink bg-cream text-ink"
                  }`}
                >
                  {lead.atendido ? "Atendido" : "Pendiente"}
                </span>
              </div>

              <div className="mt-3 grid gap-2 text-sm text-ink-soft sm:grid-cols-2">
                <p>
                  <span className="font-semibold">Teléfono:</span>{" "}
                  <a href={`tel:${lead.telefono}`} className="underline">
                    {lead.telefono}
                  </a>
                </p>
                {lead.correo ? (
                  <p>
                    <span className="font-semibold">Correo:</span>{" "}
                    <a href={`mailto:${lead.correo}`} className="underline">
                      {lead.correo}
                    </a>
                  </p>
                ) : null}
                {lead.vehiculo ? (
                  <p className="sm:col-span-2">
                    <span className="font-semibold">Vehículo:</span>{" "}
                    {lead.vehiculo}
                  </p>
                ) : null}
              </div>

              <p className="mt-3 border border-line bg-cream-2 p-3 text-sm leading-relaxed text-ink-soft">
                {lead.mensaje}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <form action={marcarLeadAction}>
                  <input type="hidden" name="id" value={lead.id} />
                  <input
                    type="hidden"
                    name="atendido"
                    value={lead.atendido ? "true" : "false"}
                  />
                  <button
                    type="submit"
                    className="border border-ink bg-cream px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors hover:bg-steel hover:text-cream"
                  >
                    {lead.atendido ? "Marcar pendiente" : "Marcar atendido"}
                  </button>
                </form>
                <a
                  href={`https://wa.me/${lead.telefono.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-ink bg-steel px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-cream transition-colors hover:bg-steel-bright"
                >
                  Responder por WhatsApp
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
