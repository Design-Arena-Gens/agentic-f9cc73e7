const FAQ_ITEMS = [
  {
    question: "Where do captured leads live?",
    answer:
      "Pipeline Pilot stores intakes in your browser via local storage so you can experiment instantly. Connect your CRM or data warehouse by wiring the `/api/leads` endpoint to your system of record.",
  },
  {
    question: "Can I change the scoring model?",
    answer:
      "Yes. Edit the heuristics in `app/lib/lead-agent.ts` to tweak budget, headcount, ICP, and messaging priorities. Swap in your own scoring logic or call external APIs before deployment.",
  },
  {
    question: "How does the outreach copy work?",
    answer:
      "We combine the buyer’s intent signals with your go-to-market playbook to draft channel-specific messaging. Bring your own LLM by exchanging the templated generator with an AI provider.",
  },
  {
    question: "Is this production ready?",
    answer:
      "The stack ships with Next.js App Router, serverless API routes, Tailwind, and a Vercel-friendly deployment path. Add authentication, persistence, or webhook automations before inviting real teams.",
  },
];

export function FAQ() {
  return (
    <section className="mx-auto max-w-4xl px-6 pb-32">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Frequently asked</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Ship your inbound & outbound HQ</h2>
        <p className="mt-3 text-base text-slate-300">
          Everything you need to orchestrate full-funnel plays with an agent that understands your
          revenue motion.
        </p>
      </header>
      <div className="mt-10 space-y-4">
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-left transition hover:border-sky-400/40"
          >
            <summary className="cursor-pointer list-none text-sm font-medium text-white">
              {item.question}
            </summary>
            <p className="mt-3 text-sm text-slate-300">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
