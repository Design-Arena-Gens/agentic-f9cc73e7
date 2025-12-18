# Pipeline Pilot — Lead Generation Agent

Pipeline Pilot is an autonomous lead generation agent built with Next.js, Tailwind, and the App Router. It captures prospect context, scores intent against an ICP model, and ships ready-to-send outreach playbooks directly in the browser.

## Features

- Multi-step intake wizard that collects contact, firmographic, and intent data in under two minutes
- Deterministic scoring engine (`app/lib/lead-agent.ts`) that maps prospects to stages and next steps
- Local pipeline cockpit with persistent storage (localStorage) and sortable views
- Auto-generated outreach template tuned to the buyer’s pain points, goals, and communication preferences
- API endpoint (`app/api/leads`) ready to plug into your CRM, data warehouse, or webhook integrations
- Responsive, Vercel-ready UI with glassmorphism styling and dark-first design

## Getting Started

Run the development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000 and run through the intake wizard to generate leads. Data is stored locally in your browser so you can experiment without wiring a backend.

## Deployment

The project is pre-configured for Vercel. Build a production bundle with:

```bash
npm run build
```

Deploy from the CLI (requires `VERCEL_TOKEN`):

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-f9cc73e7
```

After deployment, verify DNS propagation:

```bash
curl https://agentic-f9cc73e7.vercel.app
```

## Extend the Agent

- Swap the heuristics in `app/lib/lead-agent.ts` with your scoring model or an AI call.
- Persist leads by storing payloads inside `app/api/leads/route.ts`.
- Introduce authentication and multi-user workspaces with NextAuth or Supabase Auth.
- Connect to engagement tools (Outreach, Apollo, Salesforce) through the API layer.

---

Made for GTM teams that want a full-funnel copilot ready to deploy on Vercel.
