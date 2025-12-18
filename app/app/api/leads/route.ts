import { NextResponse } from "next/server";
import { createLead, type LeadInput } from "../../lib/lead-agent";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<LeadInput>;
    const requiredFields: Array<keyof LeadInput> = ["fullName", "email", "company", "painPoints"];
    for (const field of requiredFields) {
      if (!payload[field] || typeof payload[field] !== "string" || payload[field]?.length === 0) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 },
        );
      }
    }

    const lead = createLead({
      fullName: payload.fullName!,
      email: payload.email!,
      company: payload.company!,
      website: payload.website ?? "",
      industry: payload.industry ?? "SaaS",
      painPoints: payload.painPoints!,
      budget: (payload.budget as LeadInput["budget"]) ?? "5k-25k",
      headcount: (payload.headcount as LeadInput["headcount"]) ?? "11-50",
      timeline: (payload.timeline as LeadInput["timeline"]) ?? "0-3 months",
      crm: (payload.crm as LeadInput["crm"]) ?? "HubSpot",
      primaryGoal: (payload.primaryGoal as LeadInput["primaryGoal"]) ?? "Automate Outreach",
      preferredChannel:
        (payload.preferredChannel as LeadInput["preferredChannel"]) ?? "Email",
      meetingPreference:
        (payload.meetingPreference as LeadInput["meetingPreference"]) ?? "30-min Demo",
      notes: payload.notes ?? "",
    });

    // This is where you can sync to a database, CRM, or webhook.
    console.info("[lead-intake] generated lead", {
      id: lead.id,
      company: lead.company,
      score: lead.score,
    });

    return NextResponse.json({ lead }, { status: 201 });
  } catch (error) {
    console.error("[lead-intake] error", error);
    return NextResponse.json(
      { error: "Unable to ingest lead payload. Check the request body and try again." },
      { status: 500 },
    );
  }
}
