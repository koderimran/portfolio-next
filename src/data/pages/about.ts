import { SITE } from "@/data/shared/site";

/** Copy of the About page (src/app/about/page.tsx). The FAQ answers are in shared/faq.ts. */
export const ABOUT = {
  hero: {
    eyebrow: "About me",
    title: "Hi, I'm Imran.",
    portraitAlt: "Portrait of Imran",
    paragraphs: [
      `I'm a web developer and digital marketer from ${SITE.location}. I help e-commerce brands and service businesses build websites that convert, set up analytics they can trust, and run Google Ads that are profitable.`,
      "Most businesses lose money in the gaps — a slow store, broken tracking, or ads optimised on bad data. I close those gaps by handling the website, the tracking and the ads together.",
    ],
  },
  skills: [
    "Google Ads",
    "Performance Max",
    "Merchant Center",
    "GA4",
    "Google Tag Manager",
    "Meta CAPI",
    "Looker Studio",
    "Shopify",
    "Liquid",
    "WordPress",
    "WooCommerce",
    "Elementor Pro",
    "Speed optimisation",
    "Technical SEO",
  ],
  faq: { eyebrow: "FAQ", title: "Working with me" },
  /** Name of the page in the breadcrumb trail of its structured data. */
  breadcrumb: "About",
} as const;
