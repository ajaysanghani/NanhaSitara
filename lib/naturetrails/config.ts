import type { NatureTrail, PickupLocation, TrailEvent, TrailVariant } from "./types";

/*
  NATURE TRAILS SETTINGS: this is the file to edit.

  Anything set to null is not settled yet. The pages then say "Shared when we confirm"
  instead of guessing. Fill a value in and it appears on every page that needs it.

  To add a pickup location: copy a block in `pickups`, add a matching block in `variants`,
  and add its page text in lib/naturetrails/content.ts (pickupCopy). The page
  /naturetrails/<slug>, the form option and the location card then appear by themselves.
*/

export const TRAILS_PATH = "/NatureTrail-Borivali-Thane";
export const pickupPath = (slug: string) => `/naturetrails/${slug}`;

export const settings = {
  /** WhatsApp number with country code, digits only, such as "919800000000". null hides the button. */
  whatsappNumber: null as string | null,
  /** Who leads the walk, and how they are qualified. */
  guide: null as string | null,
  /** Languages you can promise. Until then the page only offers to take a request. */
  confirmedLanguages: null as string[] | null,
  minimumAge: null as string | null,
  minimumGroupSize: null as number | null,
  rainPlan: null as string | null,
  safetyArrangements: null as string | null,
  cancellationPolicy: null as string | null,
  /** Weekdays the park is closed, 0 is Sunday. Monday, as listed by Incredible India in December 2026. */
  parkClosedWeekdays: [1],
};

export const trail: NatureTrail = {
  id: "sgnp",
  slug: "sanjay-gandhi-national-park",
  title: "Nature trail at Sanjay Gandhi National Park",
  description:
    "A guided nature trail at Sanjay Gandhi National Park for schools, colleges, housing societies, families, individuals and visitors to Mumbai.",
  destination: "Sanjay Gandhi National Park",
  duration: null,
  itinerary: [
    {
      id: "gather",
      title: "Gather, and slow down",
      text: "Meet your group and guide, hear how to walk gently in a forest, and put the phones away.",
      photo: "shaded-trail",
    },
    {
      id: "enter",
      title: "Step under the trees",
      text: "The light changes first, then the sound. Start with the trees: bark, leaves, seeds and who depends on them.",
      photo: "dense-forest",
    },
    {
      id: "look",
      title: "Look closer",
      text: "Turn from the big view to the small one. Webs, wings, fungi and fallen leaves show how a forest holds together.",
      photo: "spot-swordtail",
    },
    {
      id: "listen",
      title: "Stand still, and listen",
      text: "Watch for birds and other wildlife from a safe distance. Animals keep their own timetable, so we never promise a sighting.",
      photo: "dwarf-kingfisher",
    },
    {
      id: "share",
      title: "Share what you found",
      text: "Work on a small task together, swap observations, and leave with better questions than you came with.",
      photo: "walkers-yeoor",
    },
  ],
  learningThemes: [
    { title: "Observe", text: "Notice details, patterns, sounds, colours and movement." },
    { title: "Explore", text: "Get curious about a place you don't know yet." },
    { title: "Understand", text: "See how plants, animals, soil and water depend on each other." },
    { title: "Connect", text: "Find where people fit into that picture." },
    { title: "Collaborate", text: "Work together, and look out for one another." },
    { title: "Care", text: "Look after what you have come to know." },
  ],
  inclusions: [],
  exclusions: [],
  safetyGuidelines: [
    "Stay with your group and on the permitted path.",
    "Watch wildlife from a distance. Never feed, follow or touch it.",
    "Take everything you brought back home with you.",
  ],
  active: true,
};

export const pickups: PickupLocation[] = [
  {
    id: "borivali",
    name: "Borivali",
    slug: "borivali",
    address: null,
    coordinates: null,
    reportingTime: null,
    departureTime: null,
    returnTime: null,
    transportDetails: null,
    active: true,
  },
  {
    id: "thane",
    name: "Thane",
    slug: "thane",
    address: null,
    coordinates: null,
    reportingTime: null,
    departureTime: null,
    returnTime: null,
    transportDetails: null,
    active: true,
  },
];

const base = {
  natureTrailId: "sgnp",
  pickupLocationId: null,
  audienceCategory: null,
  languageOptions: [],
  pricing: null,
  availability: null,
  capacity: null,
  itineraryOverrides: {},
} satisfies Partial<TrailVariant>;

export const variants: TrailVariant[] = [
  { ...base, id: "borivali", name: "Nature trail from Borivali", pickupLocationId: "borivali", active: true },
  { ...base, id: "thane", name: "Nature trail from Thane", pickupLocationId: "thane", active: true },
  { ...base, id: "custom", name: "Customised for our group", active: true },
  // Ready for later. Set active to true to offer them on the form.
  { ...base, id: "direct", name: "Direct arrival at the park", active: false },
  { ...base, id: "education", name: "Special educational edition", audienceCategory: "school", active: false },
  { ...base, id: "international", name: "International visitor edition", audienceCategory: "international", active: false },
];

/**
 * Open walks that individuals can join. Example:
 * { id: "2027-02-07-borivali", trailVariantId: "borivali", eventDate: "2027-02-07",
 *   availableCapacity: null, registrationDeadline: "2027-02-04", eventStatus: "open" }
 */
export const events: TrailEvent[] = [];

export const activePickups = pickups.filter((p) => p.active);
export const activeVariants = variants.filter((v) => v.active);
export const getPickup = (slug: string) => activePickups.find((p) => p.slug === slug);
export const variantFor = (pickupId: string) => activeVariants.find((v) => v.pickupLocationId === pickupId);

/** The shared itinerary with a variant's own wording applied. */
export function itineraryFor(variant?: TrailVariant) {
  return trail.itinerary.map((step) => ({ ...step, text: variant?.itineraryOverrides[step.id] ?? step.text }));
}
