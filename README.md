# Pipeline Pilot

Agentic lead-generation workspace powered by Next.js, Tailwind, and local-first persistence.

## Stack

- Next.js App Router with TypeScript
- Tailwind CSS (v4 preview) with custom glass UI tokens
- LocalStorage-backed client store (`app/hooks/useLeadsStore.ts`)
- Deterministic scoring + playbook engine (`app/lib/lead-agent.ts`)
- REST endpoint (`app/api/leads/route.ts`) for CRM/webhook integrations

## Development

```bash
cd app
npm install
npm run dev
```

Point your browser to http://localhost:3000 and run through the intake wizard. Leads persist in the browser so you can ideate without wiring a database.

## Production build

```bash
npm run build
npm start
```

Deploy to Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-f9cc73e7
curl https://agentic-f9cc73e7.vercel.app
```

## Customising the agent

- Adjust scoring heuristics or ICP data inside `app/lib/lead-agent.ts`.
- Persist payloads by extending `app/api/leads/route.ts` to push data to your CRM.
- Swap the templated outreach copy for an LLM call or integrate with cold outreach tools.
- Add auth, analytics, and collaboration to make the agent production-ready.

---

Crafted for GTM teams who need a fast, autonomous lead engine they can deploy today.
