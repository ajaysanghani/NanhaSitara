import { NextResponse, after, type NextRequest } from "next/server";
import { sendAlertEmail } from "@/lib/alert";
import type { EnquiryResponse } from "@/lib/naturetrails/form";
import { isTrailNotionConfigured, referenceFor, saveTrailEnquiry } from "@/lib/naturetrails/notion";
import { tooManyRequests } from "@/lib/naturetrails/rate-limit";
import { checkEnquiry, type TrailEnquiry } from "@/lib/naturetrails/schema";

export const runtime = "nodejs";

const MAX_BYTES = 20_000;
const MIN_FILL_MS = 3000;
const UNAVAILABLE =
  "Sorry, we couldn't save your enquiry just now. Nothing you typed is lost. Please try again in a moment.";

const reply = (status: number, body: EnquiryResponse) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: NextRequest) {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const origin = request.headers.get("origin");
  if (!origin || !host || !URL.canParse(origin) || new URL(origin).host !== host) {
    return reply(403, { ok: false, message: "Please send the form from our website." });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooManyRequests(ip)) {
    return reply(429, { ok: false, message: "That's a lot of tries in a short time. Please wait ten minutes and send it again.", retry: true });
  }

  let data: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BYTES) return reply(413, { ok: false, message: "That's too long for us to save. Please shorten your comments." });
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    data = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { ok: false, message: "We couldn't read that. Please try again.", retry: true });
  }

  // Bots fill the hidden field or send at once. A person who trips this is told, not silently dropped.
  const elapsed = Number(data.elapsedMs);
  if (data.website || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return reply(400, { ok: false, message: "That was very quick. Please check your details and send again.", retry: true });
  }

  const checked = checkEnquiry(data);
  if ("errors" in checked) {
    return reply(422, { ok: false, message: "Please check the highlighted fields.", errors: checked.errors });
  }
  const { enquiry } = checked;

  if (!isTrailNotionConfigured()) {
    console.error("Nature trail enquiry not saved: NOTION_TOKEN or NOTION_NATURE_TRAILS_DATA_SOURCE_ID is not set.");
    return reply(503, { ok: false, message: UNAVAILABLE, retry: true });
  }

  const reference = referenceFor(enquiry);
  const sourceUrl = /^\/[\w\-/]*$/.test(enquiry.from) ? new URL(enquiry.from, origin).href : "";
  try {
    const saved = await saveTrailEnquiry(enquiry, reference, sourceUrl);
    if (!saved.existing) after(() => alertTeam(enquiry, reference, saved.url));
  } catch (err) {
    console.error(`Nature trail enquiry ${reference} not saved to Notion:`, err);
    return reply(503, { ok: false, message: UNAVAILABLE, retry: true });
  }
  return reply(200, { ok: true, reference });
}

async function alertTeam(e: TrailEnquiry, reference: string, notionUrl: string) {
  try {
    await sendAlertEmail({
      subject: `Nature trail enquiry ${reference}: ${e.audienceName}, ${e.pickupName}`,
      replyTo: e.email || undefined,
      notionUrl,
      rows: [
        ["Reference", reference],
        ["Name", e.name],
        ["Mobile", e.mobile],
        ["Email", e.email],
        ["Who is coming", e.audienceName],
        ["Organisation", e.organisation],
        ["Starting point", e.pickupName],
        ["Preferred date", e.preferredDate],
        ["Other date", e.alternativeDate],
        ["Adults", String(e.adults)],
        ["Children", String(e.children)],
        ["Special requirements", e.specialRequirements],
        ["Language support", e.languageSupport],
        ["Comments", e.comments],
      ],
    });
  } catch (err) {
    // The enquiry is safe in Notion; a missed email shouldn't fail the form.
    console.error(`Nature trail alert email failed for ${reference}:`, err);
  }
}
