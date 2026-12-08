/** The owner photo lives in public/ (a plain URL), the same file in both themes. */
const portrait = "/koder-imran-portrait.png";

const SITE_URL = "https://koderimran.com";
/** Social cards need an absolute URL; the bundled image path is relative. */
const absolute = (path: string) => (/^https?:/.test(path) ? path : `${SITE_URL}${path}`);

export const SITE = {
  name: "Imran",
  brand: "Koder Imran",
  url: SITE_URL,
  role: "Google Ads, Web Analytics & E-commerce Web Specialist",
  email: "koderimran@gmail.com",
  phone: "+8801737919566",
  location: "Khilkhet, Dhaka, Bangladesh",
  /** One transparent cut-out for both themes; the hero blends it with a mask per theme. */
  portrait,
  portraitUrl: absolute(portrait),
  /** 1200x630 share card (public/og-image.jpg): the preview image for Google, social apps and AI answers. */
  ogImage: `${SITE_URL}/og-image.jpg`,
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/koderimran/" },
    { label: "Facebook", href: "https://www.facebook.com/koderimran" },
    { label: "Instagram", href: "https://www.instagram.com/koderimran" },
    { label: "X", href: "https://x.com/koderimran" },
  ],
};

/** The two logo files in public/images: the brush logo for the light theme, the neon brush logo for the dark one. */
export const LOGO = {
  light: "/images/koder-imran-brush.png",
  dark: "/images/koder-imran-neon-brush.png",
} as const;

/** The menu of the header (components/layout/Header.tsx). A link is also marked as current on the pages below it. */
export const NAV = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

/** The call-to-action button of the header and the default second button of a page hero. */
export const BOOK_CALL = { label: "Book a free call", href: "/contact" } as const;

/** Labels of the header (components/layout/Header.tsx). */
export const HEADER = {
  logoAlt: "Koder Imran logo",
  homeLabel: "Koder Imran — home",
  menuLabel: "Toggle menu",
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
