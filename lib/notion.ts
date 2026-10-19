import type { Enquiry } from "@/lib/enquiry";

const NOTION_VERSION = "2025-09-03";

const text = (content?: string) => (content ? { rich_text: [{ text: { content } }] } : undefined);
const select = (name?: string) => (name ? { select: { name } } : undefined);
const multi = (names: string[]) => (names.length ? { multi_select: names.map((name) => ({ name })) } : undefined);

export function isNotionConfigured(): boolean {
  return Boolean(process.env.NOTION_TOKEN && process.env.NOTION_DATA_SOURCE_ID);
}

/** Adds the enquiry as a row in the Enquiries database and returns the new page's URL. */
export async function saveEnquiry(e: Enquiry): Promise<string> {
  const properties: Record<string, unknown> = {
    Name: { title: [{ text: { content: e.name } }] },
    Type: select(e.notionType),
    Status: { status: { name: "New" } },
    Phone: e.phone ? { phone_number: e.phone } : undefined,
    Email: e.email ? { email: e.email } : undefined,
    Organisation: text(e.organisation),
    Designation: text(e.designation),
    "Village or ward": text(e.villageOrWard),
    "City or district": text(e.cityOrDistrict),
    State: text(e.state),
    Programmes: multi(e.programmes),
    "Child ages": multi(e.childAges),
    "Organisation type": select(e.orgType),
    Budget: select(e.budget),
    Students: e.students !== undefined ? { number: e.students } : undefined,
    "Venue available": e.venue ? { checkbox: true } : undefined,
    Skills: text(e.skills),
    Availability: select(e.availability),
    Message: text(e.message),
    "Source page": e.source ? { url: e.source } : undefined,
    Consent: { checkbox: true },
  };
  for (const key of Object.keys(properties)) {
    if (properties[key] === undefined) delete properties[key];
  }

  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      parent: { type: "data_source_id", data_source_id: process.env.NOTION_DATA_SOURCE_ID },
      properties,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Notion returned ${res.status}: ${await res.text()}`);
  }
  const page = (await res.json()) as { url?: string };
  return page.url ?? "";
}
