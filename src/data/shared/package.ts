/**
 * The WooCommerce Store Package: store redesign, tracking implementation and ads management for stores on WordPress
 * with WooCommerce, sold as one package. It is the one package of the site (the E-commerce Service Package page was
 * removed at the owner's request and its address redirects here). It is built only from what the individual services
 * already promise (see SERVICES in shared/services.ts), and it has no fixed price: like every service here it is a
 * scope-based quote. The landing page (src/app/offer/woocommerce-store/page.tsx), the Services hero link, the footer,
 * the home band, the sitemap and the structured data all read this one object. The copy of the landing page itself
 * is in pages/woocommerce-store.ts; its four process steps are PACKAGE_PROCESS in shared/process.ts.
 *
 * Keep it honest: no prices, discounts, percentages, client numbers or results. A real offer (a discount, a
 * deadline) belongs here only once the owner has given its exact terms. The client offer (OFFER, shared/offer.ts)
 * is shown next to the package, not stored in it.
 */
export const BUNDLE = {
  name: "WooCommerce Store Package",
  /** Public URL path; also the folder of its route (src/app/offer/woocommerce-store/page.tsx). */
  path: "/offer/woocommerce-store",
  summary:
    "Your WooCommerce store redesigned, your tracking set up properly and your Google Ads running on clean data, all from one specialist and one plan.",
  serviceType: "WooCommerce store redesign, tracking implementation and ads management",
  highlights: ["WordPress & WooCommerce", "GA4 & Tag Manager", "Google Ads", "Clients worldwide"],
  tools: ["WordPress", "WooCommerce", "Elementor Pro", "GA4", "Google Tag Manager", "Google Ads", "Merchant Center", "Meta CAPI", "Looker Studio"],
  parts: [
    {
      key: "redesign",
      title: "WooCommerce store redesign",
      tagline: "A store that makes buying easy",
      summary: "A faster, clearer WooCommerce store on WordPress, redesigned around how your customers shop.",
      items: [
        "WooCommerce storefront redesign on WordPress",
        "Product, category and landing-page layouts built to convert",
        "Theme customisation and tailored page layouts",
        "Cart, checkout, speed and mobile usability improvements",
        "Plugin, payment and marketing integrations",
      ],
      tools: ["WordPress", "WooCommerce", "Elementor Pro"],
    },
    {
      key: "tracking",
      title: "Tracking implementation",
      tagline: "Numbers you can trust",
      summary: "GA4, Google Tag Manager and conversion tracking on your WooCommerce store, so every sale and lead is counted correctly.",
      items: [
        "GA4 setup, audit and configuration",
        "Google Tag Manager and e-commerce event tracking, from view_item to purchase",
        "Google Ads conversion tracking and enhanced conversions",
        "Meta Pixel, Conversions API and Consent Mode support",
        "Looker Studio dashboards and tracking QA",
      ],
      tools: ["GA4", "Google Tag Manager", "Meta CAPI", "Looker Studio"],
    },
    {
      key: "ads",
      title: "Ads management",
      tagline: "Campaigns that learn from clean data",
      summary: "Google Ads campaigns planned and optimised around your WooCommerce offer, running on the data from the steps before.",
      items: [
        "Google Ads account audit and campaign strategy",
        "Search, Shopping and Performance Max campaign setup",
        "Google Merchant Center feed setup and issue resolution",
        "Keyword research, ad copy and audience strategy",
        "Search-term reviews, optimisation and performance reporting",
      ],
      tools: ["Google Ads", "Merchant Center", "Keyword Planner", "GA4"],
    },
  ],
  problems: [
    { key: "store", title: "A WooCommerce store that looks fine but does not convert", text: "Visitors arrive, browse and leave because the layout, the product pages or the checkout get in their way." },
    { key: "tracking", title: "Tracking that does not match reality", text: "Missing or double-counted events make it impossible to tell which pages, products or campaigns really bring sales." },
    { key: "ads", title: "Ads optimised on bad data", text: "When conversions are wrong, Google Ads learns from the wrong signals and budget flows to the wrong places." },
  ],
  reasons: [
    { title: "One specialist, one plan", text: "Your WooCommerce store, your data and your ads are planned together, so nothing gets lost between agencies." },
    { title: "Clean data before ad spend", text: "Tracking is built and tested before campaigns go live, so ads are optimised on numbers you can trust." },
    { title: "A store built to convert", text: "The redesign is shaped by what the tracking shows and what the ads need, not by looks alone." },
  ],
  offer: {
    eyebrow: "Your first step",
    title: "Start with a",
    titleAccent: "free 30-minute audit",
    text: "Before any quote, I look at your WooCommerce store, your tracking and your Google Ads account and send clear recommendations to help you move forward.",
    points: [
      "Store review: what slows visitors down or blocks sales",
      "Tracking check: what GA4 and Tag Manager are missing today",
      "Ads review: where budget could work harder",
      "One scope-based quote for the whole package, with deliverables confirmed",
    ],
    cta: "Book my free audit",
  },
  audiences: [
    { key: "launch", title: "A new WooCommerce store launching", text: "A WooCommerce store being built from scratch, with tracking and the first campaigns planned from day one." },
    { key: "traffic", title: "A store with traffic but weak sales", text: "Visitors come but too few buy. Redesign what holds them back, then measure it and advertise on top." },
    { key: "spend", title: "A brand spending on ads without trusted data", text: "The ad budget is running but you do not believe the numbers. Fix the data first, then optimise the campaigns." },
  ],
  /** Package against hiring the three jobs separately. Qualitative only: no numbers. */
  comparison: {
    rows: [
      { label: "Planning", separate: "Three briefs and three timelines for you to coordinate", bundle: "One plan and one timeline for store, data and ads" },
      { label: "Hand-offs", separate: "Context gets lost every time work changes hands", bundle: "The same specialist carries context from store to tracking to ads" },
      { label: "Tracking", separate: "Added at the end, or not at all", bundle: "Built and tested before any ad budget goes live" },
      { label: "Ads", separate: "Optimised on whatever data happens to exist", bundle: "Optimised on tested, trusted conversion data" },
      { label: "Contact", separate: "Updates from several people in several places", bundle: "One point of contact from first call to growth" },
      { label: "Quote", separate: "Three quotes to compare", bundle: "One scope-based quote for everything" },
    ],
  },
  faqs: [
    {
      q: "What is the WooCommerce Store Package?",
      a: "It is Koder Imran's bundled service for WooCommerce stores: store redesign, tracking implementation and Google Ads management delivered together by one specialist, instead of hiring three different people for them.",
    },
    {
      q: "Can you work on my existing WooCommerce store?",
      a: "Yes. The WordPress service covers new WooCommerce builds as well as improvements to an existing store, and the audit at the start shows what is worth changing first.",
    },
    {
      q: "My store is not on WooCommerce. Can you still help?",
      a: "This package is built for WooCommerce stores on WordPress. For a Shopify store, the Shopify Store Design, Tracking & Ads service covers the storefront and its tracking, and Google Ads management is available as a separate service.",
    },
    {
      q: "Can I order only one part of the package?",
      a: "Yes. Web analytics and tracking, paid ads management and WordPress design are all available as separate services on the Services page. The package is for stores that want all three parts to work together.",
    },
    {
      q: "How much does the WooCommerce Store Package cost?",
      a: "There is no fixed price list. Every store is different, so the package is a scope-based quote, confirmed after a free call about your store, your tracking and your ads.",
    },
    {
      q: "How do I get started?",
      a: "Book the free 30-minute audit through the Contact page. You tell me about your store, your goals and your current tracking and ad accounts, and I come back with recommendations and a scope-based quote.",
    },
  ],
} as const;

/** A heading with a coloured ending: `lead` is the plain start (keep its trailing space), `accent` is set in the serif italic. */
type Heading = { lead: string; accent: string };

/**
 * What a package landing page is about (features/woocommerce-store/package-landing/PackageLanding.tsx): `BUNDLE` above is its content, and
 * another page under /offer would have its own. The parts, problems and audiences carry a `key` that picks their icon and drawing.
 */
export type PackageContent = {
  name: string;
  /** Public URL path; also the folder of its route in src/app. */
  path: string;
  summary: string;
  /** The kind of service for the structured data. */
  serviceType: string;
  highlights: readonly string[];
  tools: readonly string[];
  parts: readonly { key: "redesign" | "tracking" | "ads"; title: string; tagline: string; summary: string; items: readonly string[]; tools: readonly string[] }[];
  problems: readonly { key: "store" | "tracking" | "ads"; title: string; text: string }[];
  reasons: readonly { title: string; text: string }[];
  offer: { eyebrow: string; title: string; titleAccent: string; text: string; points: readonly string[]; cta: string };
  audiences: readonly { key: "launch" | "traffic" | "spend"; title: string; text: string }[];
  comparison: { rows: readonly { label: string; separate: string; bundle: string }[] };
  faqs: readonly { q: string; a: string }[];
};

/** The wording of a package landing page that is not part of the package itself: section headings, labels and buttons. */
export type PackageCopy = {
  hero: { title: Heading; secondary: string };
  tools: string;
  problem: { eyebrow: string; title: Heading; text: string; closing: string };
  parts: { eyebrow: string; title: Heading; text: string; part: string; of: string };
  why: { eyebrow: string; title: Heading; text: string; separateJobs: string; separateLabel: string; packageLabel: string; singleText: string; singleLink: string };
  process: { eyebrow: string; title: string };
  audit: { free: string; replies: string };
  audience: { eyebrow: string; title: Heading; text: string };
  imran: { portraitAlt: string; title: Heading; paragraph: string };
  faq: { eyebrow: string; title: string };
  cta: { lead: string; accent: string };
};
