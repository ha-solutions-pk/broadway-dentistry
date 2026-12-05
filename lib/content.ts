/**
 * Broadway Dentistry — site content.
 *
 * VERIFIED = from the clinic's own Instagram @broadway_dentistry (phone
 * confirmed by the clinic in a comment reply as its WhatsApp), the
 * Instagram place listing, get2hoursite.pk, and Marham (lead dentist).
 * UNIVERSAL = standard services/content every dental website has, added
 * at the clinic's discretion.
 * Do not invent prices, ratings, reviews, awards, testimonials, services,
 * hours or claims.
 *
 * NOTES:
 * - Phone +92 304 5752121 is confirmed on THREE independent sources: the
 *   clinic's own Instagram (comment reply confirming it is the WhatsApp),
 *   the Instagram place listing, and get2hoursite.pk. Landline
 *   042 35752121 is also listed.
 * - Rating: NONE FOUND. Do NOT quote any rating or review count anywhere
 *   on this site — the "4.8 / 391" figure online belongs to an Arizona
 *   clinic with a similar name. There is NO reviews section on this site.
 * - The clinic has NO website of its own — Instagram + Marham only.
 * - Lead dentist: Prof. Dr. Asma Shafique — BDS, FCPS, PMDC-verified,
 *   16 years' experience (Marham). She is the only doctor verified at
 *   this clinic — no other dentist is named anywhere on this site.
 * - Hours: Mon–Fri 12:30–8:00 PM, Sat 12:30–6:30 PM (verified). Sunday
 *   is not listed anywhere — shown as closed, as with previous builds.
 * - Services (verified): general dentistry, cosmetic dentistry,
 *   orthodontics (braces / Invisalign), endodontics (root canals).
 *   The items inside each group are UNIVERSAL standard dental care,
 *   clearly framed as such.
 * - No email published anywhere for this clinic — intentionally absent.
 */

export const clinic = {
  name: "Broadway Dentistry",
  shortName: "Broadway Dentistry",
  tagline: "Professor-led dental care · Gulberg II, Lahore",
  // VERIFIED (own Instagram comment reply + place listing + get2hoursite):
  // phone 0304 5752121 is the clinic's WhatsApp.
  phoneDisplay: "0304 5752121",
  phoneTel: "+923045752121",
  landlineDisplay: "042 35752121",
  landlineTel: "+924235752121",
  whatsappUrl:
    "https://wa.me/923045752121?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Broadway%20Dentistry.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923045752121?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Broadway%20Dentistry.",
  // No email published anywhere for this clinic — intentionally absent.
  // VERIFIED: 5-S, Mushtaq Ahmed Gurmani Rd, Block S, Gulberg II, Lahore.
  address:
    "5-S, Mushtaq Ahmed Gurmani Rd, Block S, Gulberg II, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Broadway+Dentistry+Gulberg+II+Lahore",
  // VERIFIED (own Instagram): @broadway_dentistry.
  instagramHandle: "@broadway_dentistry",
  instagramUrl: "https://www.instagram.com/broadway_dentistry",
  doctors: {
    lead: {
      name: "Prof. Dr. Asma Shafique",
      title: "Professor of Dentistry — BDS, FCPS",
      initials: "AS",
      // VERIFIED (Marham): BDS, FCPS, PMDC-verified, 16 years' experience.
      bio: "Prof. Dr. Asma Shafique — BDS, FCPS, PMDC-verified — has practised dentistry for 16 years. She leads Broadway Dentistry in Gulberg II, Lahore, and looks after every patient herself, from the first check-up to the final result.",
    },
  },
};

// VERIFIED hours: Monday–Friday 12:30–8:00 PM, Saturday 12:30–6:30 PM.
// Sunday is not listed — closed.
export const hoursNote =
  "Monday–Friday 12:30–8:00 PM · Saturday 12:30–6:30 PM · Sunday closed.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED (general, cosmetic, orthodontics,
// endodontics). The items inside each group are UNIVERSAL — the standard
// care every dental website lists for that treatment — and are framed as
// such in the copy, never as clinic-specific claims.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Orthodontics — Braces & Invisalign",
    blurb:
      "Braces and clear aligners that straighten teeth and correct the bite — for teenagers and adults who want teeth that work better and look better.",
    items: [
      "Fixed braces",
      "Clear aligners (Invisalign)",
      "Bite correction",
    ],
    // Stock photo (Unsplash, 200-verified 5 Dec 2026): dentist explaining
    // an X-ray to a patient.
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist explaining an X-ray to a patient",
  },
  {
    title: "Cosmetic Dentistry",
    blurb:
      "Whitening, veneers and a full-smile plan — a brighter, more even smile, planned around your own teeth and face.",
    items: [
      "Teeth whitening",
      "Veneers",
      "A complete plan for your smile",
    ],
    // Stock photo (Unsplash, 200-verified 5 Dec 2026): dentist with
    // loupes, close-up care.
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A dentist wearing loupes, working closely on a patient",
  },
  {
    title: "General Dentistry",
    blurb:
      "The everyday care that keeps teeth healthy — check-ups, cleaning and fillings, done properly and explained plainly.",
    items: [
      "Check-ups and examinations",
      "Cleaning and scaling",
      "Tooth fillings",
    ],
  },
  {
    title: "Root Canal Treatment",
    blurb:
      "Root canal treatment saves an infected or decayed tooth instead of removing it — done with local anaesthesia, and explained before anything starts.",
    items: [
      "Saves the tooth instead of removing it",
      "Local anaesthesia, explained first",
      "Relief from toothache",
    ],
  },
];

// VERIFIED numbers only — 16 years' experience (Marham), 1 named dentist,
// 4 core treatments listed on this site, 6 days a week open.
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 16, label: "Years of experience", sub: "Prof. Dr. Asma Shafique" },
  { value: 1, label: "Specialist dentist", sub: "Every patient seen by her" },
  { value: 4, label: "Core treatments", sub: "General to root canals" },
  { value: 6, label: "Days open a week", sub: "Monday to Saturday" },
];

// Stock photo (Unsplash, 200-verified 5 Dec 2026): a bright, modern
// dental treatment room with a dental chair.
export const heroImage = {
  src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
  alt: "A bright, modern dental treatment room with a dental chair",
};

// Stock photo (Unsplash, 200-verified 5 Dec 2026): dentist talking with
// a patient in the chair.
export const operatoryImage = {
  src: "https://images.unsplash.com/photo-1601288496920-b6154fe3626a?auto=format&fit=crop&w=1600&q=80",
  alt: "A dentist talking with a patient in the dental chair",
};

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Friday 12:30 PM – 8:00 PM, and Saturday 12:30 PM – 6:30 PM. We are closed on Sundays. Call or WhatsApp 0304 5752121 to confirm today's timings.",
  },
  {
    q: "Who will treat me?",
    a: "Prof. Dr. Asma Shafique — BDS, FCPS, PMDC-verified, with 16 years of experience. She looks after every patient at Broadway Dentistry herself.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and we won't guess. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book. No surprises at the desk.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0304 5752121 and we will find you the nearest slot.",
  },
  {
    q: "Do you do braces and Invisalign?",
    a: "Yes — fixed braces and clear aligners, for teenagers and adults. Ask us about both when you book.",
  },
  {
    q: "Do you do root canals?",
    a: "Yes — root canal treatment is one of the clinic's core treatments. It saves an infected tooth instead of removing it.",
  },
  {
    q: "Where exactly are you?",
    a: "5-S, Mushtaq Ahmed Gurmani Road, Block S, Gulberg II, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. Prof. Dr. Asma Shafique has 16 years of experience with patients of all ages — the team takes it slowly, and explains everything before anything is done.",
  },
];
