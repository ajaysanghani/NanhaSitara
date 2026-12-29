import "server-only";
import { z } from "zod";
import { activePickups, activeVariants } from "./config";
import { audiences, otherGroup } from "./content";
import { addDays, ageGroups, heardFrom, languages, pickupPreferences, todayInIndia } from "./form";

const audienceNames = Object.fromEntries([...audiences, otherGroup].map((a) => [a.id, a.notionName]));
const pickupNames = Object.fromEntries(activePickups.map((p) => [p.id, p.name]));

const text = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters.`).optional().default("");
const optionalChoice = (values: readonly string[]) =>
  z.union([z.literal(""), z.enum(values as [string, ...string[]])], "Please choose one of the options.").optional().default("");
const count = z.coerce.number("Please enter a number.").int("Please enter a whole number.").min(0, "This can't be below zero.").max(2000, "Please enter a smaller number.");

const isRealDate = (value: string) => {
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
};
const futureDate = z
  .string("Please choose a date.")
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date.")
  .refine(isRealDate, "Please choose a real date.")
  .refine((v) => v > todayInIndia(), "Please choose a date after today.")
  .refine((v) => v <= addDays(todayInIndia(), 366), "Please choose a date within the next year.");

/** Checks each field and turns ids into the names used in Notion. */
const enquirySchema = z
  .object({
    name: z.string("Please enter your name.").trim().min(1, "Please enter your name.").max(120, "Please keep this under 120 characters."),
    mobile: z
      .string()
      .trim()
      .regex(/^(\+?[0-9][0-9\s()-]{6,20}[0-9])?$/, "Please enter a valid mobile number.")
      .optional()
      .default(""),
    email: z.union([z.literal(""), z.email("Please enter a valid email address.").max(200)], "Please enter a valid email address.").optional().default(""),
    country: text(80),
    language: optionalChoice(languages),
    audience: z.string("Please choose who is coming.").refine((v) => Object.hasOwn(audienceNames, v), "Please choose who is coming."),
    organisation: text(200),
    contactPerson: text(120),
    pickup: z.string("Please choose a starting point.").refine((v) => Object.hasOwn(pickupNames, v), "Please choose a starting point."),
    variant: z.string().optional().default(""),
    preferredDate: futureDate,
    alternativeDate: z.union([z.literal(""), futureDate], "Please choose a date after today, within the next year.").optional().default(""),
    adults: count,
    children: count,
    ageGroups: z.array(z.enum(ageGroups)).max(ageGroups.length).optional().default([]),
    pickupPreference: optionalChoice(pickupPreferences),
    specialRequirements: text(1500),
    languageSupport: text(300),
    comments: text(1500),
    heardFrom: optionalChoice(heardFrom),
    privacyConsent: z.literal(true, "Please tick this so we can handle your enquiry."),
    contactConsent: z.literal(true, "Please tick this so we can reply to you."),
    from: z.string().max(200).optional().default(""),
  })
  .transform((v) => ({
    ...v,
    email: v.email.toLowerCase(),
    ageGroups: v.children > 0 ? v.ageGroups : [],
    audienceName: audienceNames[v.audience],
    pickupName: pickupNames[v.pickup],
    variantName: activeVariants.find((x) => x.id === v.variant)?.name ?? "",
    total: v.adults + v.children,
  }));

export type TrailEnquiry = z.output<typeof enquirySchema>;

/** Rules that involve more than one field. Read from the raw input, so they show up with the other messages. */
function crossFieldErrors(data: Record<string, unknown>): Record<string, string> {
  const errors: Record<string, string> = {};
  const filled = (key: string) => typeof data[key] === "string" && data[key].trim() !== "";
  if (!filled("mobile") && !filled("email")) errors.mobile = "Please give a mobile number or an email address.";
  if (Number(data.adults) === 0 && Number(data.children) === 0) errors.adults = "Please tell us how many people are coming.";
  if (data.audience === "international" && !filled("country")) errors.country = "Please tell us your country.";
  if (["school", "college", "society"].includes(String(data.audience)) && !filled("organisation")) errors.organisation = "Please enter the name.";
  if (filled("variant")) {
    const variant = activeVariants.find((v) => v.id === data.variant);
    if (!variant || (variant.pickupLocationId && variant.pickupLocationId !== data.pickup)) errors.variant = "Please choose one of the options.";
  }
  return errors;
}

/** Checks a submission. Errors hold one message per field. */
export function checkEnquiry(data: Record<string, unknown>): { enquiry: TrailEnquiry } | { errors: Record<string, string> } {
  const errors = crossFieldErrors(data);
  const result = enquirySchema.safeParse(data);
  for (const issue of result.error?.issues ?? []) errors[String(issue.path[0] ?? "form")] ??= issue.message;
  return result.success && Object.keys(errors).length === 0 ? { enquiry: result.data } : { errors };
}
