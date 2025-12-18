const PLAYBOOKS = [
  {
    title: "Inbound heat check",
    description:
      "When a prospect drops in via form or chat, Pipeline Pilot triangulates their timeline + tool stack and deploys a 3-touch revival sequence if response slows.",
    bullets: [
      "✨ Dynamic lead score mapped against ICP models in under 45 seconds",
      "📊 Auto-generated deal brief for AE handoff, synced to any CRM",
      "🎯 Smart reminders that reopen if no reply within SLA",
    ],
  },
  {
    title: "Outbound amplification",
    description:
      "Upload a CSV or drop a LinkedIn profile and the agent spins up personalized icebreakers, pain-point narratives, and social proof tailored to their segment.",
    bullets: [
      "🔍 Finds 3 topical hooks from public signals",
      "✉️ Builds channel-specific copy for email, LinkedIn, and phone",
      "🧠 Scores reply propensity to prioritize sequences",
    ],
  },
  {
    title: "Expansion sweeps",
    description:
      "Mine your existing accounts for upsell signals. Pipeline Pilot cross-references usage patterns against new product modules and maps the buying committee.",
    bullets: [
      "📈 Multi-thread detection with auto-generated champion playbooks",
      "🤝 Surfaces mutual connections and references for instant trust",
      "⏱️ Schedules quarterly sync reminders with contextual agendas",
    ],
  },
];

export function Playbooks() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <header className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Agent choreography</p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          A full revenue crew in one agent: intake, scoring, copy, and follow-up.
        </h2>
        <p className="mt-4 text-base text-slate-300">
          Slot Pipeline Pilot beside your GTM team and launch plays that feel handcrafted. It adapts
          to your ICP, stack, and sequences.
        </p>
      </header>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {PLAYBOOKS.map((play) => (
          <article
            key={play.title}
            className="glass flex flex-col gap-4 rounded-3xl border border-white/10 p-7"
          >
            <h3 className="text-xl font-semibold text-white">{play.title}</h3>
            <p className="text-sm text-slate-300">{play.description}</p>
            <ul className="mt-2 space-y-3 text-sm text-slate-200">
              {play.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-emerald-400" />
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
