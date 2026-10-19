"use server";

import { headers } from "next/headers";
import { sendEnquiryAlert } from "@/lib/alert";
import { fieldDefs, getEnquiryForm, type Enquiry, type EnquiryState } from "@/lib/enquiry";
import { isNotionConfigured, saveEnquiry } from "@/lib/notion";

const MAX_LENGTH = 2000;
const MIN_FILL_MS = 3000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9][0-9\s-]{5,18}[0-9]$/;

const failed = (message: string, errors: Record<string, string> = {}): EnquiryState => ({
  status: "error",
  message,
  errors,
});

export async function submitEnquiry(_prev: EnquiryState, data: FormData): Promise<EnquiryState> {
  const str = (key: string) => {
    const value = data.get(key);
    return typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "";
  };

  const form = getEnquiryForm(str("type"));
  if (!form) return failed("Please choose who you are.", { type: "Please choose one option." });

  const name = str("name").slice(0, 120);
  const errors: Record<string, string> = {};
  const phone = str("phone");
  const email = str("email").toLowerCase();

  if (!name) errors.name = "Please enter your name.";
  if (phone && !PHONE.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (email && !EMAIL.test(email)) errors.email = "Please enter a valid email address.";
  if (form.contact === "phone" && !phone) errors.phone = "Please enter a phone number we can call or WhatsApp.";
  if (form.contact === "email" && !email) errors.email = "Please enter your email address.";
  if (form.contact === "either" && !phone && !email) errors.email = "Please give a phone number or an email address.";

  const enquiry: Enquiry = {
    type: form.type,
    notionType: form.notionType,
    name,
    phone: phone || undefined,
    email: email || undefined,
    programmes: [],
    childAges: [],
  };
  const fields = enquiry as unknown as Record<string, unknown>;

  for (const spec of form.fields) {
    const def = fieldDefs[spec.name];
    const raw = str(spec.name);
    let missing = !raw;

    if (def.kind === "multi") {
      const labels = data
        .getAll(spec.name)
        .map((v) => def.options?.find((o) => o.value === v)?.label)
        .filter((label): label is string => Boolean(label));
      fields[spec.name] = labels;
      missing = labels.length === 0;
    } else if (def.kind === "checkbox") {
      fields[spec.name] = data.get(spec.name) === "on";
      missing = false;
    } else if (!raw) {
      // Nothing to store.
    } else if (def.kind === "number") {
      const n = Number(raw);
      if (Number.isInteger(n) && n >= 0 && n <= 1_000_000) fields[spec.name] = n;
      else errors[spec.name] = "Please enter a whole number.";
    } else if (def.kind === "select") {
      if (def.options?.some((o) => o.value === raw)) fields[spec.name] = raw;
      else errors[spec.name] = "Please choose one of the options.";
    } else {
      fields[spec.name] = def.kind === "textarea" ? raw : raw.slice(0, 200);
    }

    if (spec.required && missing) errors[spec.name] = "Please fill this in.";
  }

  if (data.get("consent") !== "on") errors.consent = "Please tick the box so we can contact you.";

  if (Object.keys(errors).length > 0) {
    return failed("Please check the highlighted fields.", errors);
  }

  // Bots fill the hidden field or submit instantly. Let them think it worked.
  const startedAt = Number(str("startedAt"));
  if (str("website") || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "success", name };
  }

  const from = str("from").slice(0, 200);
  if (from.startsWith("/") && !from.startsWith("//")) {
    const h = await headers();
    const host = h.get("x-forwarded-host") ?? h.get("host");
    const proto = h.get("x-forwarded-proto") ?? "https";
    if (host) enquiry.source = `${proto}://${host}${from}`;
  }

  if (!isNotionConfigured()) {
    console.error("Enquiry not saved: NOTION_TOKEN or NOTION_DATA_SOURCE_ID is not set.");
    return failed("Sorry, we couldn't send your message right now. Please try again later.");
  }

  let notionUrl: string;
  try {
    notionUrl = await saveEnquiry(enquiry);
  } catch (err) {
    console.error("Enquiry not saved to Notion:", err);
    return failed("Sorry, we couldn't send your message right now. Please try again later.");
  }

  try {
    await sendEnquiryAlert(enquiry, notionUrl);
  } catch (err) {
    // The enquiry is safe in Notion; a missed email shouldn't fail the form.
    console.error("Enquiry alert email failed:", err);
  }

  return { status: "success", name };
}
