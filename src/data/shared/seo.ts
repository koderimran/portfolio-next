/**
 * What search engines and answer engines read about the site, as plain data: the title and description of every
 * page, the share-card alt text and the facts the structured data states about the owner (address, topics).
 * The code that turns this into meta tags and JSON-LD is src/lib/seo.ts.
 */

/** Title (about 50-62 characters) and description (about 120-160) of every page. Keep them unique. */
export const PAGE_SEO = {
  "/": {
    title: "Koder Imran | Google Ads, GA4, Shopify & WordPress Expert",
    description:
      "Koder Imran is a Dhaka-based specialist in Google Ads management, GA4 and GTM tracking, and Shopify and WordPress stores for e-commerce brands worldwide.",
  },
  "/about": {
    title: "About Koder Imran | Google Ads & E-commerce Specialist",
    description:
      "Meet Imran (Koder Imran), a Dhaka-based Google Ads, GA4, Shopify and WordPress specialist who builds, tracks and grows online stores for clients worldwide.",
  },
  "/services": {
    title: "Services: GA4 Tracking, Ads, Shopify & WordPress | Koder Imran",
    description:
      "Four services from one specialist: GA4 and advanced tracking, paid ads management, Shopify store design, and WordPress or WooCommerce websites.",
  },
  "/services/web-analytics-tracking": {
    title: "GA4 & GTM Conversion Tracking Setup | Koder Imran",
    description:
      "GA4, Google Tag Manager and conversion tracking set up properly: e-commerce and lead events, Google Ads and Meta tracking, Looker Studio reporting and QA.",
  },
  "/services/ads-management-optimization": {
    title: "Google Ads Management & Optimization | Koder Imran",
    description:
      "Search, Shopping and Performance Max campaigns planned and optimised around your goals, with Merchant Center feeds and clean conversion tracking.",
  },
  "/services/shopify-design-tracking-ads": {
    title: "Shopify Store Design, Tracking & Ads | Koder Imran",
    description:
      "Shopify store design and theme customisation with GA4 and e-commerce event tracking, pixel integrations and speed improvements from one specialist.",
  },
  "/services/wordpress-design-tracking-ads": {
    title: "WordPress & WooCommerce Website Design | Koder Imran",
    description:
      "Professional WordPress websites and WooCommerce stores with GA4, Google Tag Manager and conversion tracking, technical SEO and speed improvements.",
  },
  "/ecommerce-service-package": {
    title: "E-commerce Service Package: Redesign, Tracking & Ads",
    description:
      "One package for your online store: Shopify or WordPress website redesign, GA4 tracking implementation and Google Ads management from one specialist.",
  },
  "/offer/woocommerce-store": {
    title: "WooCommerce Store Package: Redesign, Tracking & Ads",
    description:
      "One package for your WooCommerce store: WordPress redesign, GA4 tracking implementation and Google Ads management from one specialist.",
  },
  "/portfolio": {
    title: "Portfolio: E-commerce Websites & Ad Projects | Koder Imran",
    description:
      "Selected e-commerce websites, Shopify and WordPress stores, tracking setups and ad campaigns by Koder Imran. See the work, then book a free audit.",
  },
  "/contact": {
    title: "Contact Koder Imran | Free GA4, Google Ads & Website Audit",
    description:
      "Book a free call or audit with Imran for Google Ads, GA4 tracking, Shopify or WordPress/WooCommerce projects. Replies within 24 hours, clients worldwide.",
  },
} as const;

export const OG_ALT = "Koder Imran: Google Ads, GA4 tracking, Shopify and WordPress specialist";
export const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Khilkhet",
  addressLocality: "Dhaka",
  addressRegion: "Dhaka",
  addressCountry: "BD",
};
export const KNOWS_ABOUT = [
  "Google Ads",
  "Google Analytics 4",
  "Google Tag Manager",
  "Conversion tracking",
  "Shopify",
  "WordPress",
  "WooCommerce",
  "E-commerce",
];
