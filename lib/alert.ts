import type { Enquiry } from "@/lib/enquiry";

/** Emails a short summary of a new enquiry through Resend. Skips quietly when not configured. */
export async function sendEnquiryAlert(e: Enquiry, notionUrl: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ALERT_EMAIL_TO;
  if (!apiKey || !to) {
    console.warn("Enquiry alert skipped: RESEND_API_KEY or ALERT_EMAIL_TO is not set.");
    return;
  }

  const rows: [string, string | undefined][] = [
    ["Type", e.notionType],
    ["Name", e.name],
    ["Phone", e.phone],
    ["Email", e.email],
    ["Organisation", e.organisation],
    ["Role", e.designation],
    ["Village or ward", e.villageOrWard],
    ["City or district", e.cityOrDistrict],
    ["State", e.state],
    ["Programmes", e.programmes.join(", ")],
    ["Child ages", e.childAges.join(", ")],
    ["Giving as", e.orgType],
    ["Budget", e.budget],
    ["Students", e.students?.toString()],
    ["Venue available", e.venue ? "Yes" : undefined],
    ["How they'd help", e.skills],
    ["Availability", e.availability],
    ["Message", e.message],
    ["Came from", e.source],
  ];
  const body = rows
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ALERT_EMAIL_FROM || "Nanha Sitara <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      reply_to: e.email,
      subject: `New ${e.notionType.toLowerCase()} enquiry: ${e.name}`,
      text: `${body}\n\nOpen in Notion: ${notionUrl}`,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Resend returned ${res.status}: ${await res.text()}`);
  }
}
