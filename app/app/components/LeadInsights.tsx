import type { Lead } from "../lib/lead-agent";

interface LeadInsightsProps {
  lead: Lead | null;
  onRemove: (leadId: string) => void;
}

export function LeadInsights({ lead, onRemove }: LeadInsightsProps) {
  if (!lead) {
    return (
      <section className="glass grid gap-6 rounded-3xl p-8 text-slate-300">
        <p className="text-sm text-slate-400">
          Feed the agent a lead to unlock instant scores, intent signals, and a ready-to-send
          outreach playbook.
        </p>
        <ul className="space-y-3 text-sm text-slate-400">
          <li>• Qualify in real time with Pipeline Pilot&apos;s scoring model.</li>
          <li>• Spot multi-threading opportunities the moment they arise.</li>
          <li>• Copy-paste ready email + LinkedIn messaging that matches their intent.</li>
        </ul>
      </section>
    );
  }

  return (
    <section className="glass flex flex-col gap-6 rounded-3xl p-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Agent verdict</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{lead.company}</h3>
          <p className="text-sm text-slate-300">{lead.summary}</p>
        </div>
        <div className="flex flex-col items-end gap-3 text-right">
          <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Lead score</span>
          <div className="flex items-center gap-4">
            <span className="text-4xl font-semibold text-emerald-300">{lead.score}</span>
            <span className="rounded-full border border-emerald-300/40 bg-emerald-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-emerald-200">
              {lead.stage}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onRemove(lead.id)}
            className="text-xs text-slate-400 underline-offset-4 hover:text-rose-300 hover:underline"
          >
            Remove lead
          </button>
        </div>
      </header>
      <div className="grid gap-6 lg:grid-cols-[1.1fr,1fr]">
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
          <h4 className="text-xs uppercase tracking-[0.3em] text-slate-400">Intent signals</h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {lead.intentSignals.map((signal) => (
              <li key={signal} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-sky-400" />
                {signal}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
          <h4 className="text-xs uppercase tracking-[0.3em] text-slate-400">Next best move</h4>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-slate-300">
            {lead.recommendedNextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
        <h4 className="text-xs uppercase tracking-[0.3em] text-slate-400">Outreach template</h4>
        <div className="mt-4 grid gap-3 text-sm text-slate-200">
          <div>
            <span className="font-semibold text-sky-200">Opener · </span>
            {lead.emailPlaybook.opener}
          </div>
          <div>
            <span className="font-semibold text-sky-200">Value · </span>
            {lead.emailPlaybook.valueProp}
          </div>
          <div>
            <span className="font-semibold text-sky-200">CTA · </span>
            {lead.emailPlaybook.callToAction}
          </div>
        </div>
      </div>
      {lead.notes?.trim() ? (
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 text-sm text-slate-300">
          <h4 className="text-xs uppercase tracking-[0.3em] text-slate-400">Personal notes</h4>
          <p className="mt-3 whitespace-pre-line text-slate-200">{lead.notes}</p>
        </div>
      ) : null}
    </section>
  );
}
