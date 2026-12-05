/**
 * Dr Farrukh Skin Clinic — site content.
 *
 * VERIFIED = from the clinic's own Facebook (hiring poster: "send CV via
 * WhatsApp to 0306-9498587") and Instagram, Waze, top-rated.online and
 * branches.pk (research file, 5 Dec 2026).
 * UNIVERSAL = standard services/content every skin clinic website has.
 * Do not invent prices, degrees, testimonials, services, hours or claims.
 *
 * NOTES — read before reusing these facts:
 * - Phone 0306 9498587 is the main WhatsApp (own Facebook hiring poster +
 *   own Instagram + Waze + top-rated.online + branches.pk). Second number
 *   0333 4890924 is also verified — shown as an alternate number only.
 * - Address: "Expo Center Road, near Mughal Eye Hospital, Block J,
 *   Phase 2, Johar Town, Lahore". House number varies by source (109 vs
 *   110) — deliberately NOT shown.
 * - Hours: 12:00 PM–8:00 PM (Instagram, Sep 2026). No day range could be
 *   verified — no days are claimed anywhere on this site; every hours
 *   mention says "call or WhatsApp to confirm today's timings".
 * - Rating: 4.3 stars from 115 Google reviews (research file). No
 *   individual review text was supplied, so there is NO reviews section:
 *   nothing is paraphrased or invented.
 * - Doctor: Dr. Farrukh Altaf — MBBS, FCPS (Dermatology). No experience
 *   years, no hospital affiliation verified — none claimed. Listings point
 *   to hamidaaltafhospital.com (a hospital site); that is NOT linked or
 *   claimed as the clinic's website — the clinic has NO website of its
 *   own, which is why this preview exists.
 * - No email address could be verified — intentionally absent.
 * - No Instagram/Facebook handles were supplied — the accounts exist but
 *   their handles are unverified, so NO social links are shown.
 * - Services (7) are the clinic's listed treatments: facials, laser hair
 *   removal, anti-ageing, hair transplant, acne treatment, pigmentation,
 *   skin allergy.
 */

export const clinic = {
  name: "Dr Farrukh Skin Clinic",
  shortName: "Dr Farrukh Skin Clinic",
  tagline: "Skin, hair & laser care · Johar Town, Lahore",
  // VERIFIED (own Facebook hiring poster + own Instagram + Waze +
  // top-rated.online + branches.pk): 0306 9498587.
  phoneDisplay: "0306 9498587",
  phoneTel: "+923069498587",
  // VERIFIED (research file): second number, shown as an alternate.
  altPhoneDisplay: "0333 4890924",
  altPhoneTel: "+923334890924",
  whatsappUrl:
    "https://wa.me/923069498587?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Dr%20Farrukh%20Skin%20Clinic.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923069498587?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Dr%20Farrukh%20Skin%20Clinic.",
  // No verifiable email — intentionally absent.
  // VERIFIED (research file): Expo Center Road, near Mughal Eye
  // Hospital, Block J, Phase 2, Johar Town, Lahore. House number
  // (109 vs 110) varies by source — not shown.
  address:
    "Expo Center Road, near Mughal Eye Hospital, Block J, Phase 2, Johar Town, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dr+Farrukh+Skin+Clinic+Johar+Town+Lahore",
  // VERIFIED (research file): 4.3 stars from 115 Google reviews.
  rating: "4.3",
  ratingNote: "115 Google reviews",
  // VERIFIED (research file): Dr. Farrukh Altaf, MBBS, FCPS
  // (Dermatology).
  doctor: {
    name: "Dr. Farrukh Altaf",
    title: "Dermatologist — MBBS, FCPS (Dermatology)",
    initials: "FA",
    bio: "Dr. Farrukh Altaf — MBBS, FCPS in Dermatology — leads the clinic's skin, hair and laser care. Every plan starts with a proper assessment of your skin, and is explained in plain words before anything is done.",
  },
};

// VERIFIED (Instagram, Sep 2026): 12:00 PM–8:00 PM. No day range
// verified — no days claimed; always confirm today's timings.
export const hoursNote =
  "Open 12:00 PM – 8:00 PM · call or WhatsApp to confirm today's timings.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED from the research file (facials, laser
// hair removal, anti-ageing, hair transplant, acne treatment,
// pigmentation, skin allergy). Blurbs are factual definitions, not
// claims.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Facials",
    blurb:
      "A professional facial cleanses, exfoliates and hydrates the skin — a guided way to refresh dull or tired skin, chosen around your skin type.",
    items: [
      "Deep cleansing and exfoliation",
      "Hydration for your skin type",
      "A fresh, rested look",
    ],
    // Stock photo (Unsplash): a facial mask being applied in a clinic.
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A facial mask being applied in a skin clinic (stock photo)",
  },
  {
    title: "Hair Transplant",
    blurb:
      "Hair transplant moves healthy hair follicles to thinning areas — a planned, surgical option for hair loss, assessed by a dermatologist first.",
    items: [
      "Assessment before any procedure",
      "A plan built around your hair loss",
      "Aftercare explained properly",
    ],
    // Stock photo (Unsplash): a smiling man with healthy-looking hair.
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A smiling man with healthy-looking hair (stock photo)",
  },
  {
    title: "Laser Hair Removal",
    blurb:
      "Laser hair removal uses focused light to target hair follicles and slow regrowth — a longer-lasting option than shaving or waxing, planned session by session.",
    items: [
      "Face and body areas",
      "Planned sessions, not one-offs",
      "Done under a dermatologist",
    ],
  },
  {
    title: "Anti-Ageing",
    blurb:
      "Treatments that target fine lines, dullness and loss of firmness — chosen after looking at your skin, not off a shelf.",
    items: [
      "Fine lines and wrinkles",
      "Firmness and glow",
      "A personalised plan",
    ],
  },
  {
    title: "Acne Treatment",
    blurb:
      "Assessment-led care for acne — finding the cause first, then a plan that fits your skin, your routine and how severe it is.",
    items: [
      "Acne assessment first",
      "A plan that fits your skin",
      "Follow-up to track progress",
    ],
  },
  {
    title: "Pigmentation",
    blurb:
      "Care for uneven skin tone, dark spots and melasma — assessed properly, with sun protection advice as part of the plan.",
    items: [
      "Dark spots and melasma",
      "Uneven skin tone",
      "Sun protection advice",
    ],
  },
  {
    title: "Skin Allergy",
    blurb:
      "Assessment and care for skin allergies, rashes and irritation — finding what triggers it, and a plan to calm it down.",
    items: [
      "Allergy assessment",
      "Rashes and irritation",
      "Triggers explained",
    ],
  },
];

// VERIFIED numbers only — Google rating and review count from the
// research file, the count of treatments listed on this site, and the
// daily hours (12:00 PM–8:00 PM) from Instagram.
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 4.3, decimals: 1, suffix: " / 5", label: "Google rating", sub: "From 115 Google reviews" },
  { value: 115, label: "Google reviews", sub: "Rated 4.3 out of 5" },
  { value: 7, label: "Treatments offered", sub: "Skin, hair & laser care" },
  { value: 8, label: "Hours open a day", sub: "12:00 PM – 8:00 PM" },
];

// No real photo of this clinic exists publicly. The hero and service
// images are stock (Unsplash), noted in code and in the footer.
export const heroImage = {
  // Stock photo (Unsplash): a facial mask being brushed onto a patient.
  src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=80",
  alt: "A facial treatment being applied in a skin clinic (stock photo)",
};

// Stock photo (Unsplash): a calm spa still life — towel, lotion, tulips.
export const careImage = {
  src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80",
  alt: "A calm spa still life with a towel, lotion and tulips (stock photo)",
};

// Stock photo (Unsplash): a smiling woman with healthy skin and hair.
export const firstVisitImage = {
  src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1600&q=80",
  alt: "A smiling woman with healthy skin and hair (stock photo)",
};

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "12:00 PM – 8:00 PM. Call or WhatsApp 0306 9498587 to confirm today's timings before you visit.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and the clinic discusses the cost with you upfront — no surprises at the desk. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0306 9498587 and we will find you the nearest slot.",
  },
  {
    q: "Do you do laser hair removal?",
    a: "Yes — laser hair removal is a listed treatment here. Ask us about it when you book and we will explain how the sessions work.",
  },
  {
    q: "Do you treat acne and pigmentation?",
    a: "Yes — acne treatment and pigmentation care are both listed treatments. Every plan starts with an assessment of your skin.",
  },
  {
    q: "Do you do hair transplants?",
    a: "Yes — hair transplant is a listed treatment here. It starts with a consultation and assessment with Dr. Farrukh Altaf before anything is decided.",
  },
  {
    q: "Where exactly are you?",
    a: "Expo Center Road, near Mughal Eye Hospital, Block J, Phase 2, Johar Town, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "Is there another number I can reach you on?",
    a: "Yes — the clinic is also reachable on 0333 4890924. The main WhatsApp number is 0306 9498587.",
  },
];
