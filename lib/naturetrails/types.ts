/** Data models for Nature Trails. One trail is reused by every pickup location and variant. */

export type AudienceId = "school" | "college" | "society" | "family" | "individual" | "international" | "group";

export type NatureTrail = {
  id: string;
  slug: string;
  title: string;
  description: string;
  destination: string;
  /** null until it is settled. The page then says it is shared on confirmation. */
  duration: string | null;
  itinerary: ItineraryStep[];
  learningThemes: { title: string; text: string }[];
  inclusions: string[];
  exclusions: string[];
  safetyGuidelines: string[];
  active: boolean;
};

export type ItineraryStep = { id: string; title: string; text: string; photo: string };

export type PickupLocation = {
  id: string;
  /** Used as the option name in Notion's "Pickup Location" select. */
  name: string;
  slug: string;
  address: string | null;
  coordinates: { lat: number; lng: number } | null;
  reportingTime: string | null;
  departureTime: string | null;
  returnTime: string | null;
  transportDetails: string | null;
  active: boolean;
};

export type TrailVariant = {
  id: string;
  /** Used as the option name in Notion's "Experience Variant" select. */
  name: string;
  natureTrailId: string;
  /** null means any pickup location. */
  pickupLocationId: string | null;
  /** null means any group. */
  audienceCategory: AudienceId | null;
  languageOptions: string[];
  pricing: string | null;
  availability: string | null;
  capacity: number | null;
  /** Replaces the text of a step, by step id. */
  itineraryOverrides: Record<string, string>;
  active: boolean;
};

export type TrailEvent = {
  id: string;
  trailVariantId: string;
  /** YYYY-MM-DD */
  eventDate: string;
  availableCapacity: number | null;
  /** YYYY-MM-DD */
  registrationDeadline: string | null;
  eventStatus: "open" | "full" | "cancelled";
};
