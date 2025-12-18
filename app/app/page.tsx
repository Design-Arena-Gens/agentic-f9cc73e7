import { Hero } from "./components/Hero";
import { LeadWorkspace } from "./components/LeadWorkspace";
import { Playbooks } from "./components/Playbooks";
import { FAQ } from "./components/FAQ";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-start overflow-hidden pb-20">
      <Hero />
      <LeadWorkspace />
      <Playbooks />
      <FAQ />
      <footer className="mb-20 mt-12 text-xs text-slate-500">
        Built for velocity-focused GTM teams · Pipeline Pilot © {new Date().getFullYear()}
      </footer>
    </main>
  );
}
