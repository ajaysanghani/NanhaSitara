import type { IconName } from "@/components/Icon";
import { settings, trail } from "./config";
import type { AudienceId } from "./types";

/** Shown wherever a detail in config.ts is still null. */
export const PENDING = "Shared when we confirm";

export const swaps = [
  { from: "Notifications", to: "Birdsong, and everyone going quiet to hear it" },
  { from: "Scrolling", to: "Reading the forest floor, one leaf at a time" },
  { from: "Group chats", to: "An unhurried talk with the person walking beside you" },
  { from: "Four walls", to: "A sky, a breeze and uneven ground under your feet" },
];

/** Opportunities, never promised outcomes. */
export const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "footprints", title: "Body", text: "A real walk in the open air, on ground that asks for balance and a little stamina." },
  { icon: "wind", title: "Mind", text: "Time to slow down, breathe, and give one thing your full attention." },
  { icon: "search", title: "Curiosity", text: "Questions that start with something you can see, and textbook ideas met in real life." },
  { icon: "heart", title: "Confidence", text: "New ground, small challenges, and the patience to wait and watch." },
  { icon: "sprout", title: "Care for nature", text: "Meeting native plants and animals, and seeing why forests matter." },
  { icon: "users", title: "Friendship", text: "Helping each other along, making friends, and a story you all share." },
];

export type Audience = {
  id: AudienceId;
  /** Used as the option name in Notion's "Audience Category" select. */
  notionName: string;
  label: string;
  icon: IconName;
  tone: "forest" | "sun" | "sky" | "clay" | "leaf" | "dusk";
  headline: string;
  text: string;
  points: string[];
  offerTitle: string;
  offer: string;
  cta: string;
};

export const audiences: Audience[] = [
  {
    id: "school",
    notionName: "School",
    label: "Schools",
    icon: "school",
    tone: "forest",
    headline: "Take learning beyond the classroom.",
    text: "Environmental science makes more sense when it is growing in front of you. Students observe, question and record, the way scientists do.",
    points: [
      "Links to EVS, biology, ecology, geography and climate",
      "Observation and inquiry, not a lecture outdoors",
      "Teamwork, confidence and independence",
    ],
    offerTitle: "Ask us about",
    offer: "Grade-wise walks, customised learning activities, and support for teachers and coordinators.",
    cta: "Organise a school nature trail",
  },
  {
    id: "college",
    notionName: "College",
    label: "Colleges",
    icon: "compass",
    tone: "sky",
    headline: "Discover, explore, connect and grow.",
    text: "A day away from the campus and the feed. Come for the biodiversity or the photographs, and go back with a crew.",
    points: [
      "Ecology, conservation and field observation",
      "Photography with a reason to look closely",
      "Leadership, teamwork and new friends",
    ],
    offerTitle: "Good for",
    offer: "College clubs, environment societies, NSS and nature clubs, photography groups and young professionals.",
    cta: "Organise a college nature trail",
  },
  {
    id: "society",
    notionName: "Housing Society",
    label: "Housing societies",
    icon: "building",
    tone: "sun",
    headline: "Bring your community closer to nature.",
    text: "You share a lift and a gate. Share a trail, and neighbours start to become friends.",
    points: [
      "Families spending unhurried time together",
      "Children making friends beyond their usual group",
      "A community memory that isn't another dinner",
    ],
    offerTitle: "Ask us about",
    offer: "Society bookings, family outings, parent and child walks, and community nature days.",
    cta: "Organise a society nature trail",
  },
  {
    id: "family",
    notionName: "Friends and Family",
    label: "Friends and families",
    icon: "users",
    tone: "clay",
    headline: "Make memories beyond screens.",
    text: "The cousins you only see at weddings. The friends who keep saying “let's meet”. This is a good reason.",
    points: [
      "Parents and children discovering the same thing at once",
      "Conversations with nobody looking down",
      "Fresh air and a proper walk",
    ],
    offerTitle: "Good for",
    offer: "Friend circles, cousins, family reunions, birthdays that don't need a hall.",
    cta: "Plan your group outing",
  },
  {
    id: "individual",
    notionName: "Individual Nature Enthusiast",
    label: "On your own",
    icon: "leaf",
    tone: "leaf",
    headline: "Come alone. Leave with new connections.",
    text: "No group? No problem. Join an open walk and meet people who also stop to look at a beetle.",
    points: [
      "Fellow walkers who like to explore",
      "New interests, learnt from each other",
      "A growing community that loves the outdoors",
    ],
    offerTitle: "Open walks",
    offer: "",
    cta: "Join an upcoming nature trail",
  },
  {
    id: "international",
    notionName: "International Visitor",
    label: "International visitors",
    icon: "globe",
    tone: "dusk",
    headline: "Experience Mumbai's natural heritage.",
    text: "Few big cities have a national park inside them. Walk an Indian forest with people who love it, minutes from the traffic.",
    points: [
      "Native plants, animals and landscapes, explained",
      "Local nature lovers to walk and talk with",
      "A side of Mumbai most visitors miss",
    ],
    offerTitle: "Languages",
    offer: "",
    cta: "Plan an international visitor experience",
  },
];

/** On the form only: groups that don't have a section of their own. */
export const otherGroup = { id: "group" as const, notionName: "Corporate or Other Group", label: "Company or other group" };

export const languageNote = settings.confirmedLanguages?.length
  ? `Walks are available in ${settings.confirmedLanguages.join(", ")}. Ask us about others.`
  : "You can ask for English, Hindi, Marathi or another language. We'll tell you what our guides can offer before you confirm.";

export const steps = [
  { title: "Choose your start", text: "Borivali or Thane." },
  { title: "Pick a date and group", text: "Tell us who is coming and when suits you." },
  { title: "Send your enquiry", text: "You get a reference number straight away." },
  { title: "We confirm with you", text: "We check availability, then send joining instructions." },
];

/** Page text that is particular to one pickup location. Everything else is shared. */
export const pickupCopy: Record<string, { headline: string; lead: string; about: string; photo: string; title: string; description: string }> = {
  borivali: {
    headline: "A forest walk that starts in Borivali.",
    lead: "Join the guided nature trail at Sanjay Gandhi National Park from the western side of the city.",
    about:
      "For many people the park simply is “Borivali National Park”. If you live or study along the western suburbs, this is the natural place to begin: trees replace traffic very quickly here.",
    photo: "winding-path",
    title: "Nature Trail from Borivali: Sanjay Gandhi National Park",
    description:
      "Join a guided nature trail at Sanjay Gandhi National Park with a Borivali pickup. For schools, colleges, housing societies, families and individuals in the western suburbs.",
  },
  thane: {
    headline: "A forest walk that starts in Thane.",
    lead: "Join the guided nature trail at Sanjay Gandhi National Park from the Thane side.",
    about:
      "The green hills behind Thane are the same forest that Mumbai knows as its national park. If you live or study in Thane, Mulund or nearby, start from this side and skip the trip across the city.",
    photo: "yeoor-path",
    title: "Nature Trail from Thane: guided walk at the national park",
    description:
      "Start a guided Sanjay Gandhi National Park nature walk from Thane. A Thane pickup for school trips, college clubs, housing societies, families and solo walkers.",
  },
};

const pending = (value: string | null, fallback: string) => value ?? fallback;

/** Operational answers come from config.ts. Until they are set, each one says so plainly. */
export const faqs: { q: string; a: string; group: "about" | "groups" | "practical" }[] = [
  {
    group: "about",
    q: "What is a nature trail?",
    a: "A guided walk where the point is noticing, not covering distance. You stop often, look closely, ask questions and share what you find.",
  },
  {
    group: "about",
    q: "Where does it take place?",
    a: "At Sanjay Gandhi National Park, the forest between Borivali and Thane. The exact route depends on park permissions and the season, and we share it when we confirm.",
  },
  {
    group: "about",
    q: "Is it suitable for children?",
    a: pending(
      settings.minimumAge,
      "It is designed with children and families in mind. Tell us the children's ages on the form and we'll say honestly whether the trail suits them.",
    ),
  },
  {
    group: "about",
    q: "Are the walks guided?",
    a: pending(settings.guide, "Yes, a guide leads the walk. We tell you who will be with your group when we confirm your date."),
  },
  { group: "about", q: "What languages are supported?", a: languageNote },
  {
    group: "groups",
    q: "Can schools organise group visits?",
    a: "Yes. Tell us the grade, the number of students and what they are studying, and we'll plan the walk around it.",
  },
  {
    group: "groups",
    q: "Can colleges organise nature outings?",
    a: "Yes. Clubs, NSS units, environment societies and photography groups are all welcome.",
  },
  {
    group: "groups",
    q: "Can housing societies book together?",
    a: "Yes. One person can send the enquiry for the whole society, with a rough count of adults and children.",
  },
  {
    group: "groups",
    q: "Can I join on my own?",
    a: "Yes, on an open walk. Send your details and we'll write to you about dates you can join.",
  },
  {
    group: "groups",
    q: "Can friends and cousins register together?",
    a: "Yes. Send one enquiry with the total number of people, so we keep you in the same group.",
  },
  {
    group: "groups",
    q: "Can you customise the experience?",
    a: "Yes, for groups. Use the form to tell us what you have in mind and we'll reply with what is possible.",
  },
  {
    group: "practical",
    q: "What should we wear?",
    a: "Closed shoes you have already walked in, and comfortable clothes that cover your arms and legs. Greens and browns help you blend in.",
  },
  {
    group: "practical",
    q: "What should we carry?",
    a: "A refillable water bottle, a cap, any medicines you need, and a small notebook. In the monsoon, add rainwear. We'll send a full list with your joining instructions.",
  },
  {
    group: "practical",
    q: "How long does it last?",
    a: pending(trail.duration, "It depends on the trail and the group. We'll give you the reporting time and finish time when we confirm."),
  },
  {
    group: "practical",
    q: "Is transport included?",
    a: "Pickups are planned from Borivali and Thane. We'll confirm the meeting point, the vehicle and anything it adds to the cost before you decide.",
  },
  {
    group: "practical",
    q: "What happens if it rains?",
    a: pending(settings.rainPlan, "We'll tell you the rain plan for your date when we confirm, and contact you if conditions or the park's instructions change."),
  },
  {
    group: "practical",
    q: "What are the safety arrangements?",
    a: pending(
      settings.safetyArrangements,
      "We go through the arrangements for your group before you confirm, including supervision, first aid and emergency contacts. On the trail, everyone stays with the group, on the permitted path and at a safe distance from wildlife.",
    ),
  },
  {
    group: "practical",
    q: "What are the booking and cancellation policies?",
    a: pending(
      settings.cancellationPolicy,
      "Sending the form is an enquiry, not a booking, and costs nothing. We'll share the price, payment and cancellation terms in writing before you confirm.",
    ),
  },
];

/** Checked in December 2026. */
export const parkFacts = [
  { figure: "103 sq km", text: "of protected forest, with the city on every side" },
  { figure: "1,300+", text: "kinds of plants" },
  { figure: "250+", text: "species of birds" },
];
export const parkFactSources = [
  { label: "Incredible India", href: "https://incredibleindia.gov.in/en/maharashtra/mumbai/sanjay-gandhi-national-park" },
  { label: "Maharashtra Tourism", href: "https://maharashtratourism.gov.in/wildlife/sanjay-gandhi-national-park/" },
];
