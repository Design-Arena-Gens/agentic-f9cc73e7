export function Hero() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 pb-24 pt-28 text-center sm:pt-32">
      <div className="grid-overlay" />
      <div className="glass relative rounded-3xl px-8 py-12">
        <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-1 text-xs font-medium text-sky-100">
          Lead Generation Agent · Awake 24/7
        </p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Pipeline Pilot finds, qualifies, and activates your next 100 customers.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-slate-300">
          Feed the agent a prospect and it instantly scores intent, builds a hyper-relevant
          outreach playbook, and orchestrates follow-ups across channels. No spreadsheets, no manual
          research.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm">
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-slate-200">
            ⚡️ 2-minute intake → 360° profile
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-slate-200">
            🎯 Scores against ideal customer model
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-slate-200">
            🤖 Autogenerates copy + cadences
          </div>
        </div>
      </div>
      <div className="mt-16 grid gap-4 text-left sm:grid-cols-3">
        {[
          {
            label: "Qualified in under",
            value: "90 sec",
            detail: "Automated discovery with zero research tabs.",
          },
          {
            label: "Activation rate",
            value: "4.6x",
            detail: "Compared to manual outbound workflows.",
          },
          {
            label: "Playbooks shipped",
            value: "8,300+",
            detail: "Personalized cadences delivered to inboxes.",
          },
        ].map((stat) => (
          <div key={stat.value} className="glass rounded-2xl p-5 text-slate-200">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{stat.label}</p>
            <p className="mt-4 text-3xl font-semibold text-white">{stat.value}</p>
            <p className="mt-2 text-sm text-slate-400">{stat.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
