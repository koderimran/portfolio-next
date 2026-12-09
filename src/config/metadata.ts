import { SITE } from "@/config/site";

/**
 * Site-wide settings of the head of every page, read by src/lib/seo.ts and app/layout.tsx. The title and
 * description of each page are wording, so they are in src/data/shared/seo.ts.
 */

/** The language of the site: `<html lang>` and `inLanguage` in the structured data. */
export const LANG = "en";
/** The locale of the Open Graph card. */
export const LOCALE = "en_US";

/** The share card (public/og-image.jpg, 1200x630, under 300 KB): the preview image for Google, social apps and AI answers. */
export const OG_IMAGE = {
  url: `${SITE.url}/og-image.jpg`,
  type: "image/jpeg",
  width: 1200,
  height: 630,
} as const;

/** The X (Twitter) account of the site and its owner. */
export const TWITTER_HANDLE = "@koderimran";

/** Lets Google show full-size image previews and long snippets (also what answer engines quote from). */
export const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/** The vocabulary of every JSON-LD block. */
export const SCHEMA_URL = "https://schema.org";

/** The favicon, a plain file in public/. */
export const FAVICON = { url: "/favicon.png", type: "image/png" } as const;
