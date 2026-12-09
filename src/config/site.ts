/**
 * How the site runs, and the facts about the owner that are used in many places (the footer, the contact page,
 * the structured data, the share card). Plain values only: this folder imports nothing from src/data or src/lib,
 * so data and lib can read it and it can never read them back. The wording of the pages is in src/data.
 */

/** The owner photo lives in public/ (a plain URL), the same file in both themes. */
const portrait = "/koder-imran-portrait.png";

/** The live address: canonical URLs, the share card, the structured data and the sitemap links all start with it. */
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
};

/** The two logo files in public/images: the brush logo for the light theme, the neon brush logo for the dark one. */
export const LOGO = {
  light: "/images/koder-imran-brush.png",
  dark: "/images/koder-imran-neon-brush.png",
} as const;

/** The Google Fonts stylesheet of the two site fonts (Bricolage Grotesque for display, Manrope for text), linked in app/layout.tsx. */
export const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Manrope:wght@400..800&display=swap";

/** Shown when the image of a project fails to load (components/sections/WorkGrid.tsx). */
export const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=85";

/**
 * DEMO DATA: project-এর problem, result আর DEMO_STATS-এর সংখ্যাগুলো (data/shared/works.ts, data/pages/portfolio.ts)
 * শুধু layout দেখানোর জন্য বানানো। আসল তথ্য বসিয়ে SHOW_DEMO_BADGE = false করুন। আসল না হলে এগুলো live site-এ রাখবেন না।
 */
export const SHOW_DEMO_BADGE = true;
