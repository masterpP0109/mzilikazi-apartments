import { NIGHTLY_RATE_LABEL } from "./constants";

export interface AccommodationOffer {
  id: string;
  badge: string;
  title: string;
  summary: string;
  rateNote: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

/**
 * Seasonal December campaign configuration.
 * Keep URL reusable each year; populate `extendedStayOffer` and `validityDates`
 * only once exact promotional terms are client-approved.
 */
export const DECEMBER_SPECIAL = {
  slug: "december-accommodation-special",
  title: "December Accommodation Specials in Victoria Falls",
  approvedNightlyRate: `${NIGHTLY_RATE_LABEL} per apartment per night`,
  capacityNote: "Two-bedroom private apartments for up to 4 guests",
  extendedStayOffer: null as string | null,
  validityDates: null as string | null,
  enquiryHref:
    "/contact?preference=December%20Accommodation%20Special&source=/offers/december-accommodation-special",
  highlights: [
    "Private two-bedroom apartment sleeping up to four guests",
    "Fully equipped self-catering kitchen & microwave",
    "Wi-Fi, air conditioning, and washing machine included",
    "Cleaner provided during your stay",
    "Electric fence, dura wall security, and on-site parking",
    "Private chef and Victoria Falls Airport (VFA) transfers available on request",
  ],
};

export const ACCOMMODATION_OFFERS: AccommodationOffer[] = [
  {
    id: "december-special",
    badge: "Seasonal campaign",
    title: "December Accommodation Specials",
    summary:
      "Celebrate the festive season in Victoria Falls with private two-bedroom space for families, couples, and small groups.",
    rateNote: `${NIGHTLY_RATE_LABEL} per apartment per night (up to 4 guests)`,
    highlights: [
      "Direct availability confirmation for December & festive dates",
      "Multi-night stays (4+ nights) and airport transfer options quoted on request",
      "Full self-catering kitchen to dine in or explore town restaurants",
    ],
    ctaLabel: "Check December Availability",
    ctaHref: "/offers/december-accommodation-special",
    secondaryLabel: "Enquire directly",
    secondaryHref: DECEMBER_SPECIAL.enquiryHref,
  },
  {
    id: "extended-stays",
    badge: "4+ nights & weekly stays",
    title: "Weekly & Extended-Stay Apartments",
    summary:
      "Settling in for four nights, a week, or a project assignment? Enjoy furnished apartments with laundry, Wi-Fi, and cleaning included.",
    rateNote: `Standard rate ${NIGHTLY_RATE_LABEL}/night — ask about multi-night stays`,
    highlights: [
      "Two separate bedrooms and dedicated lounge & dining space",
      "Washing machine, full kitchen, and cleaner provided",
      "Tailored quotes for weekly, corporate, and extended stays",
    ],
    ctaLabel: "Request Extended-Stay Quote",
    ctaHref:
      "/contact?preference=Extended%20Stay%20Enquiry&source=/offers",
    secondaryLabel: "Corporate & longer stays",
    secondaryHref: "/corporate-stays-victoria-falls",
  },
  {
    id: "family-value",
    badge: "Up to 4 guests per suite",
    title: "Family & Group Self-Catering Value",
    summary:
      "Pay per two-bedroom apartment rather than booking multiple hotel rooms — keeping families and friends together under one roof.",
    rateNote: `${NIGHTLY_RATE_LABEL} per apartment per night for up to 4 guests`,
    highlights: [
      "Save on dining with a fully equipped kitchen and breakfast counter",
      "Children welcome when accompanied by an adult",
      "Secure courtyard parking for up to four vehicles across the property",
    ],
    ctaLabel: "Explore Family Stays",
    ctaHref: "/family-group-accommodation-victoria-falls",
    secondaryLabel: "Compare all 3 suites",
    secondaryHref: "/apartments",
  },
  {
    id: "stay-and-transfers",
    badge: "Stay & Ride",
    title: "Accommodation & Airport Transfer Arrangements",
    summary:
      "Pair your apartment stay with arranged Victoria Falls Airport (VFA) pickups, Rainforest drops, or Kazungula Chobe border transfers.",
    rateNote: "Combined stay & route quote confirmed upfront before payment",
    highlights: [
      "Air-conditioned passenger minivan with luggage space",
      "Flight arrival coordination straight to your apartment",
      "Custom town and excursion shuttles arranged on request",
    ],
    ctaLabel: "View Transfer Routes",
    ctaHref: "/transfers",
    secondaryLabel: "Enquire about Stay & Transfers",
    secondaryHref:
      "/contact?preference=Accommodation%20%26%20Airport%20Transfer&source=/offers",
  },
];
