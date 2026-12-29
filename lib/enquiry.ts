import type { AudienceId } from "@/lib/audiences";
import { programmes } from "@/lib/programmes";
import { stages } from "@/lib/stages";

export type EnquiryType = AudienceId | "volunteer" | "contact";

export type FieldName =
  | "organisation"
  | "designation"
  | "villageOrWard"
  | "cityOrDistrict"
  | "state"
  | "programmes"
  | "childAges"
  | "orgType"
  | "budget"
  | "students"
  | "venue"
  | "skills"
  | "availability"
  | "message";

type Option = { value: string; label: string };

type FieldDef = {
  kind: "text" | "number" | "select" | "multi" | "checkbox" | "textarea";
  label: string;
  options?: Option[];
};

const plain = (values: string[]): Option[] => values.map((v) => ({ value: v, label: v }));

// Option labels match the select options in the Notion database exactly.
export const fieldDefs: Record<FieldName, FieldDef> = {
  organisation: { kind: "text", label: "Organisation" },
  designation: { kind: "text", label: "Your role" },
  villageOrWard: { kind: "text", label: "Village or ward" },
  cityOrDistrict: { kind: "text", label: "City or district" },
  state: { kind: "text", label: "State" },
  programmes: {
    kind: "multi",
    label: "Programmes you're interested in",
    options: programmes.map((p) => ({ value: p.slug, label: p.title })),
  },
  childAges: {
    kind: "multi",
    label: "Your child's age",
    options: stages.map((s) => ({ value: s.slug, label: s.slug === "pre-birth" ? "Pre-birth" : s.ages })),
  },
  orgType: { kind: "select", label: "You are giving as", options: plain(["Individual", "CSR", "Foundation", "Other"]) },
  budget: {
    kind: "select",
    label: "Likely budget",
    options: plain(["Under ₹5 lakh", "₹5–25 lakh", "₹25 lakh–₹1 crore", "Above ₹1 crore", "Not sure yet"]),
  },
  students: { kind: "number", label: "Number of students" },
  venue: { kind: "checkbox", label: "We have a hall or open space we can use" },
  skills: { kind: "textarea", label: "How you'd like to help" },
  availability: { kind: "select", label: "When you're free", options: plain(["Weekdays", "Weekends", "Remote", "Flexible"]) },
  message: { kind: "textarea", label: "Anything else we should know?" },
};

export type FieldSpec = {
  name: FieldName;
  label?: string;
  placeholder?: string;
  required?: boolean;
};

export type EnquiryForm = {
  type: EnquiryType;
  /** Value of the Type select in Notion. */
  notionType: string;
  /** Label in the "I am…" picker. */
  label: string;
  /** Call-to-action text, used on buttons and as the form heading. */
  cta: string;
  intro: string;
  /** Which contact detail must be given. */
  contact: "phone" | "email" | "either";
  fields: FieldSpec[];
};

export const enquiryForms: EnquiryForm[] = [
  {
    type: "parents",
    notionType: "Parent",
    label: "Parent or carer",
    cta: "Join a parent circle",
    intro: "Meet other parents near you and get simple, practical ideas for your child's age.",
    contact: "phone",
    fields: [
      { name: "cityOrDistrict", label: "City or town", required: true },
      { name: "state" },
      { name: "childAges" },
      { name: "programmes" },
      { name: "message" },
    ],
  },
  {
    type: "villages",
    notionType: "Village leader",
    label: "Village leader",
    cta: "Make my village Child Friendly",
    intro: "Tell us about your village and we'll help you plan the first steps with your panchayat and Anganwadi.",
    contact: "phone",
    fields: [
      { name: "designation", placeholder: "Sarpanch, ASHA, Anganwadi worker, teacher…", required: true },
      { name: "villageOrWard", label: "Village", required: true },
      { name: "cityOrDistrict", label: "District", required: true },
      { name: "state", required: true },
      { name: "programmes", label: "Programmes you'd like to start" },
      { name: "message" },
    ],
  },
  {
    type: "schools",
    notionType: "School leader",
    label: "School leader",
    cta: "Bring a programme to my school",
    intro: "We'll work with your staff and parents to run a programme that fits your school's calendar.",
    contact: "either",
    fields: [
      { name: "organisation", label: "School name", required: true },
      { name: "designation", placeholder: "Principal, teacher, SMC member…" },
      { name: "students" },
      { name: "cityOrDistrict", required: true },
      { name: "state" },
      { name: "programmes", label: "Programmes you'd like to run" },
      { name: "message", placeholder: "Grades involved, a preferred month, anything else" },
    ],
  },
  {
    type: "localities",
    notionType: "Locality leader",
    label: "Locality leader",
    cta: "Host a session in my locality",
    intro: "Bring families in your ward or society together for a talk, a play day or a parent circle.",
    contact: "either",
    fields: [
      { name: "organisation", label: "Residents' association, society or group", required: true },
      { name: "villageOrWard", label: "Ward or locality" },
      { name: "cityOrDistrict", label: "City", required: true },
      { name: "state" },
      { name: "venue" },
      { name: "programmes", label: "Programmes you'd like to host" },
      { name: "message" },
    ],
  },
  {
    type: "donors",
    notionType: "Donor",
    label: "Donor or CSR partner",
    cta: "Partner with us",
    intro: "Tell us what you'd like to support. We'll share where funding is needed most and how we report results.",
    contact: "email",
    fields: [
      { name: "orgType", required: true },
      { name: "organisation" },
      { name: "designation", placeholder: "CSR head, trustee, programme officer…" },
      { name: "budget" },
      { name: "state", label: "States or regions you'd like to support" },
      { name: "programmes", label: "Programmes you'd like to fund" },
      { name: "message" },
    ],
  },
  {
    type: "government",
    notionType: "Government",
    label: "Government leader",
    cta: "Request a district briefing",
    intro: "We'll prepare a short briefing on child outcomes and practical next steps for your district or department.",
    contact: "email",
    fields: [
      { name: "designation", label: "Designation", placeholder: "District Collector, CDPO, BEO…", required: true },
      { name: "organisation", label: "Department", required: true },
      { name: "cityOrDistrict", label: "District", required: true },
      { name: "state", required: true },
      { name: "programmes", label: "Areas of interest" },
      { name: "message" },
    ],
  },
  {
    type: "volunteer",
    notionType: "Volunteer",
    label: "Volunteer",
    cta: "Volunteer with us",
    intro: "Storytelling, running a session, design, data or just a few hours a month: every bit helps.",
    contact: "either",
    fields: [
      { name: "skills", required: true },
      { name: "availability" },
      { name: "cityOrDistrict", label: "City", required: true },
      { name: "state" },
      { name: "programmes", label: "Programmes you'd like to help with" },
      { name: "message" },
    ],
  },
  {
    type: "contact",
    notionType: "Contact",
    label: "Something else",
    cta: "Contact us",
    intro: "Questions, ideas or feedback. We read every message.",
    contact: "email",
    fields: [{ name: "message", label: "Your message", required: true }],
  },
];

export function getEnquiryForm(type: string | undefined): EnquiryForm | undefined {
  return enquiryForms.find((f) => f.type === type);
}

/** Pages outside the programmes list. The topic starts off the message, so it reaches Notion without a new select option. */
export const enquiryTopics: Record<string, string> = {
  "nature-trails": "I'd like to plan a Nature Trails jungle tour. Group size and preferred month: ",
};

export function getInvolvedHref(opts: { type?: EnquiryType; programme?: string; topic?: string; from?: string } = {}): string {
  const params = new URLSearchParams();
  if (opts.type) params.set("role", opts.type);
  if (opts.programme) params.set("programme", opts.programme);
  if (opts.topic) params.set("topic", opts.topic);
  if (opts.from) params.set("from", opts.from);
  const query = params.toString();
  return query ? `/get-involved?${query}` : "/get-involved";
}

/** A validated submission, with option values already turned into their Notion labels. */
export type Enquiry = {
  type: EnquiryType;
  notionType: string;
  name: string;
  phone?: string;
  email?: string;
  organisation?: string;
  designation?: string;
  villageOrWard?: string;
  cityOrDistrict?: string;
  state?: string;
  programmes: string[];
  childAges: string[];
  orgType?: string;
  budget?: string;
  students?: number;
  venue?: boolean;
  skills?: string;
  availability?: string;
  message?: string;
  source?: string;
};

export type EnquiryState =
  | { status: "idle" }
  | { status: "error"; message: string; errors: Record<string, string> }
  | { status: "success"; name: string };
