import { SITE } from "@/config/site";

/**
 * Wording that appears on several pages: the header, the closing call-to-action band, the footer and the "who you'll
 * work with" block. The facts (name, email, links, menu, logos) are in src/config; the wording of one page is in
 * src/data/pages.
 */

/** The call-to-action button of the header and the default second button of a page hero. */
export const BOOK_CALL = { label: "Book a free call", href: "/contact" } as const;

/** Labels of the header (components/layout/Header.tsx). */
export const HEADER = {
  logoAlt: "Koder Imran logo",
  homeLabel: "Koder Imran — home",
  menuLabel: "Toggle menu",
  /** Name of the main navigation, for screen readers (the desktop links and the phone menu hold the same links). */
  navLabel: "Main",
  /** Label of the theme button while the light theme is on / while the dark theme is on. */
  switchToDark: "Switch to dark theme",
  switchToLight: "Switch to light theme",
} as const;

/** The closing call-to-action band (components/sections/CtaBand.tsx). A page can replace `lead`, `accent` and `button`. */
export const CTA_BAND = {
  lead: "Power Your Business Growth with",
  accent: "Websites, Ads & Analytics",
  button: "Get a free audit",
  href: "/contact",
  strong: "Free 30-Minute Audit",
  text: " of your website, tracking or Google Ads account — with clear recommendations to help you move forward.",
} as const;

/** Labels of the footer (components/layout/Footer.tsx). The links come from SITE, SERVICES and BUNDLE. */
export const FOOTER = {
  navLabel: "Footer",
  /** Follows "{SITE.name} — {SITE.role}. ". */
  intro: "Helping e-commerce brands and service businesses grow with measurable results.",
  contact: "Contact",
  services: "Services",
  social: "Social",
  /** Follows "© {year} {SITE.name}. ". */
  rights: "All rights reserved.",
  backToTop: "Back to top",
} as const;

/** The "who you'll work with" block of the service pages and the package page: the bio and three small facts. */
export const WORK_WITH = {
  eyebrow: "Who you’ll work with",
  bio: `I’m Imran, a web developer and digital marketer from ${SITE.location}. I help e-commerce brands and service businesses build websites that convert, set up analytics they can trust, and run Google Ads that are profitable.`,
  worldwide: "Working with clients worldwide",
  replies: "Replies within 24 hours",
  more: "More about Imran",
} as const;
