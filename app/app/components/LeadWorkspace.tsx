"use client";

import { useMemo } from "react";
import { LeadForm } from "./LeadForm";
import { LeadInsights } from "./LeadInsights";
import { LeadPipeline } from "./LeadPipeline";
import { useLeadsStore } from "../hooks/useLeadsStore";

export function LeadWorkspace() {
  const {
    leads,
    addLead,
    removeLead,
    clearLeads,
    sortKey,
    updateSort,
    activeLead,
    setActiveLeadId,
  } = useLeadsStore();

  const stats = useMemo(() => {
    const total = leads.length;
    if (total === 0) {
      return {
        total,
        avgScore: 0,
        hotLeads: 0,
      };
    }
    const avgScore = Math.round(leads.reduce((acc, lead) => acc + lead.score, 0) / total);
    const hotLeads = leads.filter((lead) => lead.stage === "Highly Qualified" || lead.stage === "Warm").length;
    return {
      total,
      avgScore,
      hotLeads,
    };
  }, [leads]);

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-24">
      <div className="glass grid gap-4 rounded-3xl p-6 text-sm text-slate-300 sm:grid-cols-4">
        <div className="sm:col-span-2">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Workspace status</p>
          <p className="mt-2 text-base text-white">
            {stats.total === 0
              ? "Start by running intake on a prospect. The agent stores a lightweight CRM in your browser."
              : "Agent synced with your latest intakes. Tap a record to reveal playbooks instantly."}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Pipeline</p>
          <p className="mt-2 text-2xl font-semibold text-white">{stats.total}</p>
          <p className="text-xs text-slate-400">Leads captured</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Scored hot</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-300">{stats.hotLeads}</p>
          <p className="text-xs text-slate-400">Stage: Highly Qualified / Warm</p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)]">
        <LeadForm onLeadCreated={addLead} />
        <div className="flex flex-col gap-6">
          <LeadInsights lead={activeLead} onRemove={removeLead} />
          <LeadPipeline
            leads={leads}
            activeLeadId={activeLead?.id ?? null}
            onSelectLead={setActiveLeadId}
            onSortChange={updateSort}
            sortKey={sortKey}
          />
          {leads.length > 0 ? (
            <button
              type="button"
              onClick={clearLeads}
              className="text-xs text-slate-400 underline-offset-4 hover:text-rose-300 hover:underline"
            >
              Clear workspace (local storage only)
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
