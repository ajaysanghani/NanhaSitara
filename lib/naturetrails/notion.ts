import "server-only";
import { createHash } from "node:crypto";
import type { TrailEnquiry } from "./schema";

const API = "https://api.notion.com/v1";
const VERSION = "2025-09-03";
const TIMEOUT_MS = 8000;

const env = () => ({
  token: process.env.NOTION_TOKEN,
  dataSource: process.env.NOTION_NATURE_TRAILS_DATA_SOURCE_ID,
});

export function isTrailNotionConfigured(): boolean {
  const { token, dataSource } = env();
  return Boolean(token && dataSource);
}

/**
 * The same details always give the same reference. Pressing send twice, or retrying after
 * an error, therefore finds the first row instead of adding a second one.
 */
export function referenceFor(e: TrailEnquiry): string {
  const { from: _from, ...details } = e;
  const digest = createHash("sha256").update(JSON.stringify(details)).digest();
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // no 0, 1, I or O, so it reads well aloud
  return `NT-${Array.from(digest.subarray(0, 8), (b) => alphabet[b % 32]).join("")}`;
}

async function notion(path: string, body: unknown): Promise<Response> {
  return fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env().token}`,
      "Notion-Version": VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
}

const text = (content: string) => (content ? { rich_text: [{ text: { content } }] } : undefined);
const select = (name: string) => (name ? { select: { name } } : undefined);
const date = (start: string) => (start ? { date: { start } } : undefined);

/** Saves the enquiry once. Returns the row's URL and whether it was already there. */
export async function saveTrailEnquiry(e: TrailEnquiry, reference: string, sourceUrl: string): Promise<{ url: string; existing: boolean }> {
  const found = await notion(`/data_sources/${env().dataSource}/query`, {
    filter: { property: "Booking ID", rich_text: { equals: reference } },
    page_size: 1,
  });
  if (!found.ok) throw new Error(`Notion query returned ${found.status}: ${await found.text()}`);
  const { results } = (await found.json()) as { results: { url?: string }[] };
  if (results.length > 0) return { url: results[0].url ?? "", existing: true };

  const all = {
    "Lead Name": { title: [{ text: { content: e.name } }] },
    "Booking ID": text(reference),
    "Booking Status": { status: { name: "New Enquiry" } },
    "Payment Status": select("Not requested"),
    "Audience Category": select(e.audienceName),
    "Organisation Name": text(e.organisation),
    "Contact Person": text(e.contactPerson),
    Email: e.email ? { email: e.email } : undefined,
    Mobile: e.mobile ? { phone_number: e.mobile } : undefined,
    Country: text(e.country),
    "Pickup Location": select(e.pickupName),
    "Pickup Preference": select(e.pickupPreference),
    "Preferred Date": date(e.preferredDate),
    "Alternative Date": date(e.alternativeDate),
    Adults: { number: e.adults },
    Children: { number: e.children },
    "Children Age Groups": e.ageGroups.length ? { multi_select: e.ageGroups.map((name) => ({ name })) } : undefined,
    "Total Participants": { number: e.total },
    "Experience Variant": select(e.variantName),
    "Language Preference": select(e.language),
    "Language Assistance": text(e.languageSupport),
    "Special Requirements": text(e.specialRequirements),
    Comments: text(e.comments),
    "Heard From": select(e.heardFrom),
    "Privacy Consent": { checkbox: true },
    "Contact Consent": { checkbox: true },
    "Source Page": sourceUrl ? { url: sourceUrl } : undefined,
  };
  const properties = Object.fromEntries(Object.entries(all).filter(([, value]) => value !== undefined));

  const res = await notion("/pages", { parent: { type: "data_source_id", data_source_id: env().dataSource }, properties });
  if (!res.ok) throw new Error(`Notion create returned ${res.status}: ${await res.text()}`);
  return { url: ((await res.json()) as { url?: string }).url ?? "", existing: false };
}
