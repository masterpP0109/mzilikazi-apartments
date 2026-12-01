import { NIGHTLY_RATE_LABEL } from "./constants";

export interface PageSeoEntry {
  path: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  title: string;
  description: string;
  absoluteTitle?: boolean;
}

export const PAGE_SEO = {
  home: {
    path: "/",
    primaryKeyword: "Self catering accommodation Victoria Falls",
    supportingKeywords: [
      "Victoria Falls apartments",
      "Victoria Falls holiday apartments",
      "Family accommodation Victoria Falls",
      "Accommodation in Victoria Falls",
    ],
    title: "Self-Catering Accommodation Victoria Falls | Mzilikazi",
    description:
      "Enjoy private two-bedroom self-catering apartments in Victoria Falls for up to four guests. Ideal for families and friends. Enquire about your stay today.",
    absoluteTitle: true,
  },
  apartments: {
    path: "/apartments",
    primaryKeyword: "Victoria Falls holiday apartments",
    supportingKeywords: [
      "2 bedroom apartments Victoria Falls",
      "Victoria Falls self catering apartments",
      "Victoria Falls accommodation for 4 guests",
    ],
    title: "Victoria Falls Holiday Apartments",
    description: `Discover comfortable two-bedroom holiday apartments in Victoria Falls at ${NIGHTLY_RATE_LABEL} per night. Enjoy self-catering facilities, privacy, and space for up to four guests.`,
  },
  offers: {
    path: "/offers",
    primaryKeyword: "Victoria Falls accommodation specials",
    supportingKeywords: [
      "Extended stay accommodation Victoria Falls",
      "Affordable accommodation Victoria Falls",
      "Victoria Falls accommodation and airport transfer packages",
    ],
    title: "Victoria Falls Accommodation Specials & Holiday Packages",
    description:
      "Explore Mzilikazi Apartments' accommodation offers, extended-stay options, and airport transfer arrangements in Victoria Falls. Enquire directly for current rates.",
    absoluteTitle: true,
  },
  decemberSpecial: {
    path: "/offers/december-accommodation-special",
    primaryKeyword: "December accommodation Victoria Falls",
    supportingKeywords: [
      "Victoria Falls December holiday packages",
      "December family holiday packages Victoria Falls",
      "December accommodation specials Victoria Falls",
    ],
    title: "December Accommodation Specials Victoria Falls | Mzilikazi",
    description: `Book December accommodation in Victoria Falls from ${NIGHTLY_RATE_LABEL} per apartment per night. Private two-bedroom self-catering suites for up to four guests — check availability today.`,
    absoluteTitle: true,
  },
  transfers: {
    path: "/transfers",
    primaryKeyword: "Victoria Falls accommodation with transfers",
    supportingKeywords: [
      "Victoria Falls airport transfers",
      "Victoria Falls accommodation with airport transfers",
      "Chobe day trip transfers",
    ],
    title: "Victoria Falls Accommodation with Airport Transfers",
    description:
      "Arrange Victoria Falls Airport (VFA) pickups, town shuttles, and Chobe border transfers alongside your self-catering apartment stay at Mzilikazi Apartments.",
  },
  experiences: {
    path: "/experiences",
    primaryKeyword: "Things to do in Victoria Falls",
    supportingKeywords: [
      "Family activities Victoria Falls",
      "Victoria Falls experiences",
      "Zambezi sunset cruise and Falls tours",
    ],
    title: "Things to Do in Victoria Falls",
    description:
      "Discover Victoria Falls activities, wildlife experiences, sunset cruises and family adventures. Plan your holiday while staying at Mzilikazi Apartments.",
  },
  family: {
    path: "/family-group-accommodation-victoria-falls",
    primaryKeyword: "Family accommodation Victoria Falls",
    supportingKeywords: [
      "Victoria Falls accommodation for families",
      "Victoria Falls accommodation for 4 guests",
      "Private holiday apartment for families Victoria Falls",
    ],
    title: "Family & Group Accommodation in Victoria Falls",
    description:
      "Private two-bedroom family accommodation in Victoria Falls for up to four guests per apartment, with full kitchens, Wi-Fi, air conditioning, and secure parking.",
  },
  corporate: {
    path: "/corporate-stays-victoria-falls",
    primaryKeyword: "Corporate accommodation Victoria Falls",
    supportingKeywords: [
      "Extended stay accommodation Victoria Falls",
      "Weekly accommodation Victoria Falls",
      "Short term furnished apartments Victoria Falls",
    ],
    title: "Corporate & Extended Stay Apartments Victoria Falls",
    description:
      "Furnished two-bedroom self-catering apartments for business travel, conferences, and weekly or extended stays in Victoria Falls, with Wi-Fi and full kitchens.",
  },
  victoriaFalls: {
    path: "/victoria-falls",
    primaryKeyword: "Victoria Falls travel guide",
    supportingKeywords: [
      "Where to stay in Victoria Falls",
      "Victoria Falls accommodation Zimbabwe",
      "Victoria Falls holiday planning",
    ],
    title: "Victoria Falls Travel Guide & Holiday Planning",
    description:
      "Plan your Victoria Falls holiday with practical local guides on where to stay, family trips, budgets, self-catering vs hotels, transfers, and seasonal tips.",
  },
  plan: {
    path: "/plan",
    primaryKeyword: "Victoria Falls holiday planning",
    supportingKeywords: [
      "4 day Victoria Falls itinerary",
      "Where to stay in Victoria Falls",
      "Self catering holiday homes Victoria Falls",
    ],
    title: "Plan Your Victoria Falls Holiday & Stay",
    description:
      "Build your Victoria Falls trip around your group, dates, and interests. Compare two- to five-night itineraries and send one direct accommodation enquiry.",
  },
  ourStory: {
    path: "/our-story",
    primaryKeyword: "Mzilikazi Apartments Victoria Falls",
    supportingKeywords: [
      "Mzilikazi accommodation",
      "Mzilikazi holiday apartments",
      "Local accommodation provider Victoria Falls",
    ],
    title: "About Mzilikazi Apartments Victoria Falls",
    description:
      "Discover Mzilikazi Apartments — a locally hosted self-catering accommodation provider in Victoria Falls offering private two-bedroom holiday apartments.",
  },
  faq: {
    path: "/faq",
    primaryKeyword: "Victoria Falls apartments prices per night",
    supportingKeywords: [
      "Self catering apartments with kitchen Victoria Falls",
      "Affordable self catering accommodation in Victoria Falls",
      "Mzilikazi Apartments FAQs",
    ],
    title: "Victoria Falls Self-Catering Apartment FAQs",
    description: `Answers on nightly apartment rates (${NIGHTLY_RATE_LABEL}), check-in times, self-catering kitchens, family stays, airport transfers, and payment options at Mzilikazi Apartments.`,
  },
  contact: {
    path: "/contact",
    primaryKeyword: "Book Mzilikazi Apartments",
    supportingKeywords: [
      "Direct accommodation enquiries Victoria Falls",
      "Mzilikazi Apartments availability",
    ],
    title: "Book Mzilikazi Apartments Victoria Falls",
    description:
      "Send a direct accommodation enquiry to Mzilikazi Apartments in Victoria Falls to check apartment availability, current rates, transfers, and local experiences.",
  },
  reviewsNew: {
    path: "/reviews/new",
    primaryKeyword: "Mzilikazi Apartments reviews",
    supportingKeywords: ["Victoria Falls self catering guest feedback"],
    title: "Guest Reviews — Mzilikazi Apartments Victoria Falls",
    description:
      "Share your review of staying at Mzilikazi Apartments in Victoria Falls, Zimbabwe.",
  },
} as const satisfies Record<string, PageSeoEntry>;

export const SUITE_SEO: Record<string, PageSeoEntry> = {
  "mzilikazi-suite": {
    path: "/apartments/mzilikazi-suite",
    primaryKeyword: "Mzilikazi Suite Victoria Falls",
    supportingKeywords: [
      "Self catering accommodation Victoria Falls",
      "Two bedroom apartment for 4 guests in Victoria Falls",
    ],
    title: "Mzilikazi Suite Victoria Falls — 2-Bedroom Self-Catering",
    description: `Stay in the Mzilikazi Suite in Victoria Falls — a private two-bedroom self-catering apartment for up to 4 guests with full bathtub, breakfast bar kitchen, and garden entrance at ${NIGHTLY_RATE_LABEL}/night.`,
  },
  "lobengula-suite": {
    path: "/apartments/lobengula-suite",
    primaryKeyword: "Lobengula Suite Victoria Falls",
    supportingKeywords: [
      "Holiday apartment for families Victoria Falls",
      "Family accommodation Victoria Falls",
    ],
    title: "Lobengula Suite Victoria Falls — Family Holiday Apartment",
    description: `Book the Lobengula Suite in Victoria Falls — a spacious two-bedroom holiday apartment for families and groups of up to 4 guests with en-suite bathroom, full kitchen, and courtyard at ${NIGHTLY_RATE_LABEL}/night.`,
  },
  "nkulumane-suite": {
    path: "/apartments/nkulumane-suite",
    primaryKeyword: "Nkulumane Suite Victoria Falls",
    supportingKeywords: [
      "Private holiday apartment Victoria Falls",
      "Victoria Falls holiday rentals",
    ],
    title: "Nkulumane Suite Victoria Falls — Private Holiday Apartment",
    description: `Relax in the Nkulumane Suite in Victoria Falls — a private two-bedroom apartment for up to 4 guests with double and twin bed flexibility and marble-tiled en-suite showers at ${NIGHTLY_RATE_LABEL}/night.`,
  },
};

export const EXPERIENCE_SEO: Record<string, PageSeoEntry> = {
  "victoria-falls-tour": {
    path: "/experiences/victoria-falls-tour",
    primaryKeyword: "Guided Victoria Falls tour",
    supportingKeywords: ["Things to do in Victoria Falls", "Victoria Falls Rainforest tour"],
    title: "Guided Tour of Victoria Falls — Planning Guide",
    description:
      "Plan a guided tour of the Victoria Falls Rainforest during your stay at Mzilikazi Apartments, with practical guidance on timings, park fees, and transport.",
  },
  "sunset-cruise": {
    path: "/experiences/sunset-cruise",
    primaryKeyword: "Zambezi sunset cruise Victoria Falls",
    supportingKeywords: ["Victoria Falls evening activities", "Family activities Victoria Falls"],
    title: "Zambezi Sunset Cruise in Victoria Falls — Guide",
    description:
      "Enjoy a relaxed Zambezi River sunset cruise while staying at Mzilikazi Apartments, with guidance on standard and luxury cruise options and pickup times.",
  },
  "boma-dinner": {
    path: "/experiences/boma-dinner",
    primaryKeyword: "The Boma Dinner Victoria Falls",
    supportingKeywords: ["Victoria Falls dining experiences", "Cultural dinner Victoria Falls"],
    title: "The Boma Dinner & Drum Show Victoria Falls",
    description:
      "Discover dining, traditional music, and interactive drumming at The Boma in Victoria Falls, with transport and evening planning tips for apartment guests.",
  },
  "game-drive": {
    path: "/experiences/game-drive",
    primaryKeyword: "Zambezi National Park game drive",
    supportingKeywords: ["Victoria Falls wildlife safari", "Things to do in Victoria Falls"],
    title: "Victoria Falls Game Drive — Zambezi National Park",
    description:
      "Explore guided morning and afternoon wildlife game drives in Zambezi National Park from your self-catering base at Mzilikazi Apartments.",
  },
  "chobe-day-trip": {
    path: "/experiences/chobe-day-trip",
    primaryKeyword: "Chobe day trip from Victoria Falls",
    supportingKeywords: ["Chobe National Park safari", "Kazungula border transfers"],
    title: "Chobe Day Trip from Victoria Falls — Guide",
    description:
      "Plan a full-day wildlife safari to Chobe National Park from Victoria Falls, including river cruise, game drive, and Kazungula border transfer details.",
  },
  "bungee-jump": {
    path: "/experiences/bungee-jump",
    primaryKeyword: "Victoria Falls Bridge bungee jump",
    supportingKeywords: ["Victoria Falls adventure activities", "Things to do in Victoria Falls"],
    title: "Victoria Falls Bridge Bungee Jump — Visitor Guide",
    description:
      "Everything to check before booking a Victoria Falls Bridge bungee jump, including arrival procedures, border bridge pass, and safety requirements.",
  },
  "zip-line": {
    path: "/experiences/zip-line",
    primaryKeyword: "Victoria Falls zip line",
    supportingKeywords: ["Batoka Gorge activities", "Victoria Falls adventure"],
    title: "Victoria Falls Zip Line — Gorge Adventure Guide",
    description:
      "Learn what to expect on a Victoria Falls gorge zip-line ride, with operator safety checks, transport notes, and planning tips from Mzilikazi Apartments.",
  },
  "village-cultural-visit": {
    path: "/experiences/village-cultural-visit",
    primaryKeyword: "Victoria Falls village cultural visit",
    supportingKeywords: ["Local culture Victoria Falls", "Community visits Victoria Falls"],
    title: "Victoria Falls Village Cultural Visit",
    description:
      "Arrange a respectful, host-led village cultural visit near Victoria Falls during your stay at Mzilikazi Apartments, with pickup and timing arranged directly.",
  },
};

export function resolvePageSeo(
  entry: PageSeoEntry,
  cmsOverride?: { seoTitle?: string | null; seoDescription?: string | null },
): PageSeoEntry {
  return {
    ...entry,
    title: cmsOverride?.seoTitle?.trim() || entry.title,
    description: cmsOverride?.seoDescription?.trim() || entry.description,
  };
}
