/** Form choices and types shared by the browser and the server. Values are the option names in Notion. */

export const ageGroups = ["Under 6", "6 to 9", "10 to 12", "13 to 15", "16 to 18"] as const;
export const languages = ["English", "Hindi", "Marathi", "Other"] as const;
export const pickupPreferences = [
  "Group pickup point",
  "Pickup from our own location",
  "We will reach the park ourselves",
  "Not sure yet",
] as const;
export const heardFrom = [
  "Friend or family",
  "School or college",
  "Housing society",
  "WhatsApp",
  "Instagram or Facebook",
  "Google search",
  "Other",
] as const;

export type EnquiryResponse =
  | { ok: true; reference: string }
  | { ok: false; message: string; errors?: Record<string, string>; retry?: boolean };

/** Today in Mumbai, as YYYY-MM-DD. */
export const todayInIndia = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);

export function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
