// Site-wide configuration for the PHI-free marketing zone.

export const SITE = {
  name: "FitClinicMD",
  tagline: "Physician-guided peptide and weight-management care, delivered.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fitclinicmd.com",
  // The PHI application — a separate zone, separate host. CTAs hand off here
  // and never carry health context in the URL.
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://app.fitclinicmd.com",
  email: "hello@fitclinicmd.com",
} as const;

// Medical reviewer shown as a byline on education pages (an E-E-A-T / AI-citation
// signal). Set this to the medical director's name + credentials once named —
// e.g. "Jane Smith, MD — Medical Director". Until then the pages show only the
// "Last updated" date and NEVER a fabricated reviewer. One-line change to turn on.
export const MEDICAL_REVIEWER = "";

// Is the patient app deployed and accepting signups? Until it is, the app host
// (app.fitclinicmd.com) does not resolve, so pointing CTAs at it produces dead
// links. Pre-launch we route "Get started" to the contact page as a
// request-early-access action and hide "Sign in" (there are no patients yet).
// Flip on by setting NEXT_PUBLIC_APP_LIVE=true once the app is deployed.
export const APP_LIVE = process.env.NEXT_PUBLIC_APP_LIVE === "true";

export const signupUrl = APP_LIVE ? `${SITE.appUrl}/signup` : "/contact";
export const loginUrl = `${SITE.appUrl}/login`;

// External booking calendar (LocumTele) the "start your booking" capture step
// (/start) hands off to. Set NEXT_PUBLIC_BOOKING_URL to the live LocumTele link.
// Until it is set, /start still captures the lead and emits the notice — it just
// shows a "we'll be in touch to schedule" confirmation instead of forwarding, so
// no lead is lost pre-launch and nothing points at a dead calendar.
export const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";
export const bookingConfigured = bookingUrl.length > 0;

// The service options a visitor can express interest in, shared by the
// pre-booking capture step and the request-information form so the labels the
// conversion agent receives stay consistent. TRT is listed as "coming soon"
// until it clears the LegitScript review and is on the site.
export const SERVICE_OPTIONS = [
  "GLP-1 weight management",
  "Peptide therapy",
  "TRT (coming soon)",
  "Not sure yet",
] as const;

// "Sign in" and "Get started" are separate decisions, so they get separate
// switches. Sign in is a door for people who already have an account — staff,
// providers, a partner's referred patient. Get started opens self-signup on a
// HIPAA telehealth app to anyone who finds the page, which is a launch
// decision: it needs payments switched on and a provider licensed in the
// visitor's state, or the person signs up and nobody can treat them.
//
// NEXT_PUBLIC_SHOW_SIGN_IN=true shows the sign-in links on their own.
// NEXT_PUBLIC_APP_LIVE=true does that AND opens signup.
export const showSignIn = APP_LIVE || process.env.NEXT_PUBLIC_SHOW_SIGN_IN === "true";

// The peptide library is the largest body of content on the site — 14 peptide
// pages, 19 blend pages, and two section pages. Until 2026-08-25 it was reachable
// only from the homepage finder and a link on /treatments: absent from the primary
// nav, absent from the footer, and absent from the sitemap.
//
// Peptides leads the nav AND has a pill in the header (see Header.tsx). That is
// deliberate duplication, not an oversight: peptides are the current focus, and
// the library is what people arrive looking for. Two routes to it beats one.
// "Our providers" is temporarily hidden (Todd, 2026-10-28) until GenHealth
// confirms how physician info will be handled; the /providers page itself is
// gated too. "Learn" is promoted into the primary nav — education is central to
// the positioning, so it must be easy to reach, not buried in the footer.
export const NAV = [
  { href: "/peptides", label: "Peptides" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/learn", label: "Learn" },
  { href: "/treatments", label: "Treatments" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
] as const;

export const FOOTER_NAV = [
  {
    heading: "Care",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/treatments/peptides", label: "Peptide therapy" },
      { href: "/treatments/weight-management", label: "Weight management" },
      { href: "/pricing", label: "Pricing" },
      { href: "/treatments/hormone-therapy", label: "Testosterone therapy" },
      { href: "/peptides", label: "Peptide library" },
      { href: "/glp-1", label: "GLP-1s" },
      { href: "/peptides/fda-status", label: "Peptides and the FDA" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/learn", label: "Learn" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/legal/privacy", label: "Notice of Privacy Practices" },
      { href: "/legal/terms", label: "Terms of Service" },
      { href: "/legal/telehealth-consent", label: "Telehealth Consent" },
    ],
  },
] as const;
