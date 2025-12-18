import { useState } from "react";
import type { Lead, LeadInput } from "../lib/lead-agent";
import { createLead } from "../lib/lead-agent";

const INDUSTRIES = ["SaaS", "E-commerce", "Professional Services", "Fintech", "Manufacturing", "Other"];
const PREFERRED_CHANNELS: LeadInput["preferredChannel"][] = [
  "Email",
  "LinkedIn",
  "Phone",
  "All of the above",
];

const MEETING_PREFS: LeadInput["meetingPreference"][] = [
  "15-min Discovery",
  "30-min Demo",
  "Share Deck First",
  "Send Pricing",
];

const INITIAL_FORM: LeadInput = {
  fullName: "",
  email: "",
  company: "",
  website: "",
  industry: "SaaS",
  painPoints: "",
  budget: "5k-25k",
  headcount: "11-50",
  timeline: "0-3 months",
  crm: "HubSpot",
  primaryGoal: "Automate Outreach",
  preferredChannel: "Email",
  meetingPreference: "30-min Demo",
  notes: "",
};

interface LeadFormProps {
  onLeadCreated: (lead: Lead) => void;
}

type StepKey = "profile" | "signals" | "playbook";

const STEPS: { key: StepKey; label: string; description: string }[] = [
  {
    key: "profile",
    label: "Profile",
    description: "Contact + firmographic context",
  },
  {
    key: "signals",
    label: "Intent Signals",
    description: "Pains, timelines, and tooling",
  },
  {
    key: "playbook",
    label: "Engagement",
    description: "Channel preferences and notes",
  },
];

export function LeadForm({ onLeadCreated }: LeadFormProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [form, setForm] = useState<LeadInput>({ ...INITIAL_FORM });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const stepProgress = ((stepIndex + 1) / STEPS.length) * 100;

  const validateStep = (): boolean => {
    const stepErrors: Record<string, string> = {};
    if (STEPS[stepIndex].key === "profile") {
      if (!form.fullName.trim()) stepErrors.fullName = "Required.";
      if (!form.company.trim()) stepErrors.company = "Required.";
      if (!form.email.trim()) {
        stepErrors.email = "Required.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(form.email)) {
        stepErrors.email = "Use a valid email.";
      }
    }
    if (STEPS[stepIndex].key === "signals") {
      if (!form.painPoints.trim()) stepErrors.painPoints = "Share the challenges they mentioned.";
    }
    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStepIndex((prev) => Math.min(prev + 1, STEPS.length - 1));
  };

  const prevStep = () => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const updateField = <K extends keyof LeadInput>(key: K, value: LeadInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  };

  const handleSubmit = () => {
    if (!validateStep()) return;
    const lead = createLead(form);
    onLeadCreated(lead);
    setForm({ ...INITIAL_FORM });
    setStepIndex(0);
    setErrors({});
  };

  const currentStep = STEPS[stepIndex];

  const renderStepContent = () => {
    switch (currentStep.key) {
      case "profile":
        return (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Full name</span>
              <input
                value={form.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
                placeholder="Alex Chen"
                className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              />
              {errors.fullName && <span className="text-xs text-rose-400">{errors.fullName}</span>}
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Work email</span>
              <input
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="alex@velocity.io"
                className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              />
              {errors.email && <span className="text-xs text-rose-400">{errors.email}</span>}
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Company</span>
              <input
                value={form.company}
                onChange={(event) => updateField("company", event.target.value)}
                placeholder="Velocity Analytics"
                className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              />
              {errors.company && <span className="text-xs text-rose-400">{errors.company}</span>}
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Website</span>
              <input
                value={form.website}
                onChange={(event) => updateField("website", event.target.value)}
                placeholder="https://velocity.io"
                className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              />
            </label>
            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Industry</span>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES.map((industry) => (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => updateField("industry", industry)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      form.industry === industry
                        ? "border-sky-400 bg-sky-400/10 text-sky-100"
                        : "border-white/10 bg-slate-900/60 text-slate-300 hover:border-sky-400/40 hover:text-white"
                    }`}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </label>
          </div>
        );
      case "signals":
        return (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                What sparked the conversation?
              </span>
              <textarea
                value={form.painPoints}
                onChange={(event) => updateField("painPoints", event.target.value)}
                placeholder="They are missing intent scoring and manual outbound takes too long..."
                rows={4}
                className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              />
              {errors.painPoints && (
                <span className="text-xs text-rose-400">{errors.painPoints}</span>
              )}
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Budget</span>
              <select
                value={form.budget}
                onChange={(event) => updateField("budget", event.target.value as LeadInput["budget"])}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              >
                {["Under 5k", "5k-25k", "25k-100k", "100k+"].map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Headcount</span>
              <select
                value={form.headcount}
                onChange={(event) =>
                  updateField("headcount", event.target.value as LeadInput["headcount"])
                }
                className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              >
                {["1-10", "11-50", "51-200", "200+"].map((value) => (
                  <option key={value} value={value}>
                    {value} teammates
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Timeline</span>
              <select
                value={form.timeline}
                onChange={(event) =>
                  updateField("timeline", event.target.value as LeadInput["timeline"])
                }
                className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              >
                {["ASAP", "0-3 months", "3-6 months", "6+ months"].map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Current CRM / GTM stack
              </span>
              <select
                value={form.crm}
                onChange={(event) => updateField("crm", event.target.value as LeadInput["crm"])}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              >
                {["None", "HubSpot", "Salesforce", "Pipedrive", "Other"].map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                What outcome do they want?
              </span>
              <div className="grid gap-2 sm:grid-cols-2">
                {["Acquire Customers", "Automate Outreach", "Score Leads", "Expand Accounts"].map(
                  (goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={() =>
                        updateField("primaryGoal", goal as LeadInput["primaryGoal"])
                      }
                      className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                        form.primaryGoal === goal
                          ? "border-sky-400 bg-sky-400/10 text-sky-100"
                          : "border-white/10 bg-slate-900/60 text-slate-300 hover:border-sky-400/40 hover:text-white"
                      }`}
                    >
                      {goal}
                    </button>
                  ),
                )}
              </div>
            </label>
          </div>
        );
      case "playbook":
        return (
          <div className="grid gap-4">
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Preferred channel
              </span>
              <div className="flex flex-wrap gap-2">
                {PREFERRED_CHANNELS.map((channel) => (
                  <button
                    key={channel}
                    type="button"
                    onClick={() => updateField("preferredChannel", channel)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      form.preferredChannel === channel
                        ? "border-sky-400 bg-sky-400/10 text-sky-100"
                        : "border-white/10 bg-slate-900/60 text-slate-300 hover:border-sky-400/40 hover:text-white"
                    }`}
                  >
                    {channel}
                  </button>
                ))}
              </div>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Meeting preference
              </span>
              <div className="grid gap-2 sm:grid-cols-2">
                {MEETING_PREFS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateField("meetingPreference", option)}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                      form.meetingPreference === option
                        ? "border-sky-400 bg-sky-400/10 text-sky-100"
                        : "border-white/10 bg-slate-900/60 text-slate-300 hover:border-sky-400/40 hover:text-white"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Add notes</span>
              <textarea
                value={form.notes}
                onChange={(event) => updateField("notes", event.target.value)}
                placeholder="Threads to personalize with, procurement guardrails, stakeholders to include..."
                rows={4}
                className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/30"
              />
            </label>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="glass relative overflow-hidden rounded-3xl border border-white/10 p-8">
      <div className="absolute inset-0 opacity-40">
        <div className="grid-overlay" />
      </div>
      <div className="relative flex flex-col gap-8">
        <header className="flex flex-col gap-3">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Intake Wizard · Step {stepIndex + 1} of {STEPS.length}
          </p>
          <div className="flex justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Launch a new lead session</h2>
              <p className="mt-1 text-sm text-slate-300">
                Pipeline Pilot converts messy notes into a structured playbook. Keep the agent fed.
              </p>
            </div>
            <span className="hidden text-sm text-slate-400 sm:block">{currentStep.description}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-fuchsia-400 transition-all"
              style={{ width: `${stepProgress}%` }}
            />
          </div>
        </header>
        <div className="relative">{renderStepContent()}</div>
        <footer className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2 text-xs text-slate-400">
            {STEPS.map((step, index) => (
              <button
                key={step.key}
                type="button"
                onClick={() => setStepIndex(index)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1 transition ${
                  index === stepIndex
                    ? "border-sky-400 bg-sky-400/10 text-white"
                    : "border-white/10 bg-slate-900/60 hover:border-sky-400/30"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                    index <= stepIndex ? "bg-sky-400 text-slate-950" : "bg-slate-800 text-slate-300"
                  }`}
                >
                  {index + 1}
                </span>
                {step.label}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={prevStep}
              disabled={stepIndex === 0}
              className="rounded-full border border-white/10 px-5 py-2 text-sm text-slate-200 transition hover:border-slate-400/40 disabled:cursor-not-allowed disabled:border-white/5 disabled:text-slate-500"
            >
              Back
            </button>
            {stepIndex < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={nextStep}
                className="rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-2 text-sm font-medium text-white shadow-lg shadow-sky-500/30 transition hover:from-sky-400 hover:to-indigo-400"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-400/30 transition hover:from-emerald-300 hover:to-cyan-300"
              >
                Generate Playbook
              </button>
            )}
          </div>
        </footer>
      </div>
    </section>
  );
}
