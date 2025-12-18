import type { Lead } from "../lib/lead-agent";

interface LeadPipelineProps {
  leads: Lead[];
  activeLeadId: string | null;
  onSelectLead: (leadId: string) => void;
  onSortChange: (key: "score" | "createdAt" | "company") => void;
  sortKey: "score" | "createdAt" | "company";
}

const sortLabels = {
  score: "Score",
  createdAt: "Newest",
  company: "Company",
};

export function LeadPipeline({
  leads,
  activeLeadId,
  onSelectLead,
  onSortChange,
  sortKey,
}: LeadPipelineProps) {
  return (
    <section className="glass flex h-full flex-col gap-6 rounded-3xl p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Pipeline radar</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Captured leads</h3>
          <p className="text-xs text-slate-400">
            {leads.length} {leads.length === 1 ? "record" : "records"} stored in local cockpit.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>Sort:</span>
          {(Object.keys(sortLabels) as Array<"score" | "createdAt" | "company">).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onSortChange(key)}
              className={`rounded-full border px-3 py-1 transition ${
                key === sortKey
                  ? "border-sky-400 bg-sky-400/10 text-white"
                  : "border-white/10 bg-slate-900/60 hover:border-sky-400/30"
              }`}
            >
              {sortLabels[key]}
            </button>
          ))}
        </div>
      </header>
      <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60">
        <ul className="flex max-h-[460px] flex-col divide-y divide-white/5 overflow-y-auto">
          {leads.length === 0 ? (
            <li className="p-6 text-sm text-slate-400">
              No leads captured yet. Run an intake on the left and the agent will populate this list.
            </li>
          ) : (
            leads.map((lead) => {
              const isActive = lead.id === activeLeadId;
              return (
                <li key={lead.id}>
                  <button
                    type="button"
                    onClick={() => onSelectLead(lead.id)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition ${
                      isActive
                        ? "bg-sky-400/10 shadow-inner shadow-sky-500/20"
                        : "hover:bg-slate-800/60"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {lead.company} · <span className="text-slate-300">{lead.fullName}</span>
                      </p>
                      <p className="text-xs text-slate-400">
                        {new Date(lead.createdAt).toLocaleString(undefined, {
                          hour: "numeric",
                          minute: "2-digit",
                          month: "short",
                          day: "numeric",
                        })}
                        {" · "}
                        {lead.industry}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-200">
                        {lead.stage}
                      </span>
                      <span className="text-lg font-semibold text-emerald-300">{lead.score}</span>
                    </div>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </section>
  );
}
