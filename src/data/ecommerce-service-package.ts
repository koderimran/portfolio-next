/**
 * The E-commerce Service Package: website redesign, tracking implementation and ads management sold as one
 * package. It is built only from what the individual services already promise (see SERVICES in services.ts), and
 * it has no fixed price: like every service here it is a scope-based quote. The landing page, the Services
 * hero link, the sitemap and the structured data all read this one object.
 *
 * Keep it honest: no prices, discounts, percentages, client numbers or results. A real offer (a discount, a
 * deadline) belongs here only once the owner has given its exact terms.
 */
export const BUNDLE = {
  name: "E-commerce Service Package",
  /** Public URL path; also the file name of its route (src/app/ecommerce-service-package/page.tsx). */
  path: "/ecommerce-service-package",
  /** One sentence: the hero text, the schema description. */
  summary:
    "Your store redesigned, your tracking set up properly and your Google Ads running on clean data, all from one specialist and one plan.",
  /** Short facts under the hero buttons. */
  highlights: ["Shopify & WooCommerce", "GA4 & Tag Manager", "Google Ads", "Clients worldwide"],
  /** The tools named across the three parts. */
  tools: ["Shopify", "WordPress", "WooCommerce", "GA4", "Google Tag Manager", "Google Ads", "Merchant Center", "Meta CAPI", "Looker Studio"],
  parts: [
    {
      key: "redesign",
      title: "Website redesign",
      tagline: "A store that makes buying easy",
      summary: "A faster, clearer Shopify or WordPress / WooCommerce store, redesigned around how your customers shop.",
      items: [
        "Storefront redesign on Shopify or WordPress / WooCommerce",
        "Product, collection and landing-page layouts built to convert",
        "Theme customisation and custom sections",
        "Checkout, speed and mobile usability improvements",
        "On-page SEO essentials",
      ],
      tools: ["Shopify", "Liquid", "WordPress", "WooCommerce", "Elementor Pro"],
    },
    {
      key: "tracking",
      title: "Tracking implementation",
      tagline: "Numbers you can trust",
      summary: "GA4, Google Tag Manager and conversion tracking, so every sale and lead is counted correctly.",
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
      summary: "Google Ads campaigns planned and optimised around your offer, running on the data from the steps before.",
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
  /** The three problems the package solves, in the order a store usually meets them. */
  problems: [
    { key: "store", title: "A store that looks fine but does not convert", text: "Visitors arrive, browse and leave because the layout, the product pages or the checkout get in their way." },
    { key: "tracking", title: "Tracking that does not match reality", text: "Missing or double-counted events make it impossible to tell which pages, products or campaigns really bring sales." },
    { key: "ads", title: "Ads optimised on bad data", text: "When conversions are wrong, Google Ads learns from the wrong signals and budget flows to the wrong places." },
  ],
  /** Why one package beats three separate jobs; every point restates what the rest of the site already says. */
  reasons: [
    { title: "One specialist, one plan", text: "Your store, your data and your ads are planned together, so nothing gets lost between agencies." },
    { title: "Clean data before ad spend", text: "Tracking is built and tested before campaigns go live, so ads are optimised on numbers you can trust." },
    { title: "A store built to convert", text: "The redesign is shaped by what the tracking shows and what the ads need, not by looks alone." },
  ],
  process: [
    { title: "Discovery and store audit", text: "I review your store, your current tracking and your ad accounts, then we agree on goals and a scope-based quote." },
    { title: "Redesign and build", text: "The storefront is redesigned and built on Shopify or WordPress / WooCommerce, with speed and mobile use in mind." },
    { title: "Tracking set up and tested", text: "GA4, Tag Manager and conversion events are implemented and checked before any ad budget goes live." },
    { title: "Ads launch and optimisation", text: "Google Ads campaigns launch on clean data and are reviewed and optimised on an ongoing basis." },
  ],
  /** The one offer on the site today: the free audit that already runs through the Contact page. */
  offer: {
    eyebrow: "Your first step",
    title: "Start with a",
    /** Second part of the heading, shown in the accent colour. */
    titleAccent: "free 30-minute audit",
    text: "Before any quote, I look at your website, your tracking and your Google Ads account and send clear recommendations to help you move forward.",
    points: [
      "Store review: what slows visitors down or blocks sales",
      "Tracking check: what GA4 and Tag Manager are missing today",
      "Ads review: where budget could work harder",
      "One scope-based quote for the whole package, with deliverables confirmed",
    ],
    cta: "Book my free audit",
  },
  audiences: [
    { key: "launch", title: "A new store launching", text: "A Shopify or WooCommerce store being built from scratch, with tracking and the first campaigns planned from day one." },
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
      q: "What is the E-commerce Service Package?",
      a: "It is Koder Imran's bundled service for online stores: website redesign, tracking implementation and Google Ads management delivered together by one specialist, instead of hiring three different people for them.",
    },
    {
      q: "Which platforms does the package cover?",
      a: "The redesign is done on Shopify or on WordPress with WooCommerce. Tracking and ads work with either platform.",
    },
    {
      q: "Can you work on my existing store?",
      a: "Yes. The Shopify and WordPress services cover new builds as well as improvements to an existing store, and the audit at the start shows what is worth changing first.",
    },
    {
      q: "Can I order only one part of the package?",
      a: "Yes. Web analytics and tracking, paid ads management, Shopify design and WordPress design are all available as separate services on the Services page. The package is for stores that want all three parts to work together.",
    },
    {
      q: "How much does the E-commerce Service Package cost?",
      a: "There is no fixed price list. Every store is different, so the package is a scope-based quote, confirmed after a free call about your store, your tracking and your ads.",
    },
    {
      q: "How do I get started?",
      a: "Book the free 30-minute audit through the Contact page. You tell me about your store, your goals and your current tracking and ad accounts, and I come back with recommendations and a scope-based quote.",
    },
  ],
} as const;

/**
 * Wording of the package page (src/app/ecommerce-service-package/page.tsx) that is not part of the package itself:
 * section headings, labels and buttons. A heading with a coloured ending is `{ lead, accent }`. The offer strip and
 * the free-audit block read OFFER (offer.ts) and `BUNDLE.offer`.
 */
export const PACKAGE_PAGE = {
  hero: {
    title: { lead: "Redesign, Tracking & Ads for Your Online Store, ", accent: "in One Package." },
    secondary: "See what’s included",
  },
  tools: "Tools I work with",
  problem: {
    eyebrow: "The problem",
    title: { lead: "Where online stores ", accent: "lose sales." },
    text: "A redesign, tracking and ads are usually bought one at a time, from different people. The gaps between them are where the money leaks.",
    closing: "One package closes all three gaps, in the right order.",
  },
  parts: {
    eyebrow: "What’s included",
    title: { lead: "Three parts, ", accent: "one package." },
    text: "Each part is a full service on its own. In the package they are planned together and delivered in the right order.",
    /** "Part 1 of 3". */
    part: "Part",
    of: "of",
  },
  why: {
    eyebrow: "Why one package",
    title: { lead: "One specialist, one plan, ", accent: "one result." },
    text: "Hiring three people for three jobs means three briefs, three hand-offs and nobody looking at the whole picture.",
    separateJobs: "Three separate jobs",
    /** Small labels shown on phones in front of each cell of the comparison. */
    separateLabel: "Separate: ",
    packageLabel: "Package: ",
    singleText: "Need only one part? Each one is also available on its own.",
    singleLink: "See the single services",
  },
  process: { eyebrow: "Process", title: "From first call to growth, in four steps" },
  audit: { free: "· Free", replies: "Replies within 24 hours" },
  audience: {
    eyebrow: "Who it’s for",
    title: { lead: "Built for stores at ", accent: "every stage." },
    text: "If one of these sounds like your store, the package fits.",
  },
  imran: {
    portraitAlt: "Portrait of Imran, the specialist behind the E-commerce Service Package",
    title: { lead: "One specialist behind your store, your data and ", accent: "your ads." },
    paragraph:
      "Most businesses lose money in the gaps: a slow store, broken tracking, or ads optimised on bad data. I close those gaps by handling the website, the tracking and the ads together.",
  },
  faq: { eyebrow: "FAQ", title: "Questions about the package" },
  cta: { lead: "Grow Your Store with", accent: "Redesign, Tracking & Ads" },
} as const;
