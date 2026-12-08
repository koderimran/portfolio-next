/**
 * The four services (what each one includes) and the tables the Services page and the service pages share:
 * the Basic / Standard / Premium packages and the four process steps of each service. Plain data on purpose
 * (no "use client", no JSX): server components read it too, and a server component cannot read a value that is
 * exported from a "use client" file. The copy of each /services/<slug> page is in service-pages.ts.
 */

export type Service = {
  slug: string;
  title: string;
  short: string;
  answer: string;
  outcomes: string[];
  deliverables: string[];
  tools: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "web-analytics-tracking",
    title: "Web Analytics & Advanced Tracking",
    short: "Reliable GA4, GTM and conversion tracking that turns customer actions into clear, usable data.",
    answer:
      "I build dependable measurement systems with GA4, Google Tag Manager and platform pixels, tracking the customer journey from first visit to lead or purchase. You get cleaner data, clearer attribution and reporting you can use to make better decisions.",
    outcomes: ["More reliable conversion data", "Clearer customer journey insights", "Reporting built around business goals"],
    deliverables: [
      "GA4 setup, audit and configuration",
      "Google Tag Manager setup and event implementation",
      "E-commerce and lead-generation conversion tracking",
      "Google Ads conversion tracking and enhanced conversions",
      "Meta Pixel, Conversions API and Consent Mode support",
      "Looker Studio dashboards and tracking QA",
    ],
    tools: ["GA4", "Google Tag Manager", "Google Ads", "Meta CAPI", "Looker Studio"],
  },
  {
    slug: "ads-management-optimization",
    title: "Paid Ads Management & Optimization",
    short: "Strategic Search, Shopping and Performance Max campaigns focused on qualified leads and profitable sales.",
    answer:
      "I plan, launch and continuously optimise Google Ads campaigns around your offer, audience and commercial goals. From account structure and keyword strategy to Shopping feeds, conversion measurement and ongoing optimisation, every decision is guided by performance data.",
    outcomes: ["Better-qualified traffic", "More efficient campaign spend", "Ongoing performance improvements"],
    deliverables: [
      "Google Ads account audit and campaign strategy",
      "Search, Shopping and Performance Max campaign setup",
      "Keyword research, ad copy and audience strategy",
      "Google Merchant Center feed setup and issue resolution",
      "Conversion tracking and enhanced conversions",
      "Search-term reviews, optimisation and performance reporting",
    ],
    tools: ["Google Ads", "Merchant Center", "Keyword Planner", "GA4", "Looker Studio"],
  },
  {
    slug: "shopify-design-tracking-ads",
    title: "Shopify Store Design, Tracking & Ads",
    short: "A polished Shopify storefront supported by accurate tracking and a stronger customer journey.",
    answer:
      "I create and improve Shopify stores with thoughtful storefront design, conversion-focused product and collection pages, useful integrations and reliable analytics. From theme customisation to tracking and performance improvements, the store is built to support sustainable growth.",
    outcomes: ["A clearer shopping experience", "Better visibility into store performance", "A flexible store built to grow"],
    deliverables: [
      "Shopify store setup and theme customisation",
      "Custom sections and storefront improvements",
      "Product, collection and landing-page optimisation",
      "GA4, GTM and e-commerce event tracking",
      "Marketing app and pixel integrations",
      "Store speed, usability and on-page SEO improvements",
    ],
    tools: ["Shopify", "Liquid", "GA4", "Google Tag Manager", "Klaviyo"],
  },
  {
    slug: "wordpress-design-tracking-ads",
    title: "WordPress Website Design, Tracking & Ads",
    short: "Professional WordPress websites and WooCommerce stores designed for usability, visibility and measurable results.",
    answer:
      "I design and develop WordPress business websites and WooCommerce stores, then strengthen them with analytics, conversion tracking and practical optimisation. Whether you need a new website, an online store or improvements to an existing build, the focus stays on performance and a smooth user experience.",
    outcomes: ["A professional, responsive website", "A smoother path from visit to enquiry or purchase", "Clearer insight into website performance"],
    deliverables: [
      "WordPress website and WooCommerce store design",
      "Theme customisation and tailored page layouts",
      "Landing pages, product pages and checkout improvements",
      "GA4, GTM and conversion tracking implementation",
      "Plugin, payment and marketing integrations",
      "Technical SEO, speed and ongoing improvements",
    ],
    tools: ["WordPress", "WooCommerce", "Elementor Pro", "GA4", "Google Tag Manager"],
  },
];

/** The Basic / Standard / Premium packages of each service: the Services page and the service pages read this one table. */
export const SERVICE_PACKAGES: Record<string, { name: string; summary: string; features: string[] }[]> = {
  "web-analytics-tracking": [
    { name: "Basic", summary: "Get the essential measurement foundations in place.", features: ["GA4 property setup or audit", "Google Tag Manager installation", "Core page-view and form events", "Basic conversion configuration", "Testing and handover notes"] },
    { name: "Standard", summary: "Measure the actions that matter across your customer journey.", features: ["Everything in Basic", "Lead or e-commerce event tracking", "Google Ads conversion tracking", "Cross-domain setup when required", "Tracking validation and QA"] },
    { name: "Premium", summary: "Build a more complete measurement and reporting system.", features: ["Everything in Standard", "Enhanced conversions where eligible", "Custom event and parameter setup", "Looker Studio reporting dashboard", "Documentation and walkthrough"] },
  ],
  "ads-management-optimization": [
    { name: "Basic", summary: "A clear starting point for a focused campaign.", features: ["Account and goal review", "Keyword and audience research", "One campaign setup", "Ad copy and extensions", "Launch checks"] },
    { name: "Standard", summary: "A structured campaign setup with conversion measurement.", features: ["Everything in Basic", "Multi-campaign structure", "Conversion tracking review or setup", "Landing-page recommendations", "Initial optimisation and reporting"] },
    { name: "Premium", summary: "Ongoing campaign management focused on learning and improvement.", features: ["Everything in Standard", "Ongoing optimisation", "Search-term and budget reviews", "Performance reporting", "Regular strategy check-ins"] },
  ],
  "shopify-design-tracking-ads": [
    { name: "Basic", summary: "Launch a clean, professional Shopify storefront.", features: ["Shopify setup and theme configuration", "Core pages and navigation", "Product and collection setup", "Responsive layout", "Essential app configuration"] },
    { name: "Standard", summary: "Create a stronger storefront with reliable measurement.", features: ["Everything in Basic", "Theme customisation and custom sections", "GA4 and GTM setup", "E-commerce event tracking", "Product and collection optimisation"] },
    { name: "Premium", summary: "A more complete store experience built to support growth.", features: ["Everything in Standard", "Advanced storefront improvements", "Marketing pixel integrations", "Speed and usability optimisation", "SEO essentials and handover support"] },
  ],
  "wordpress-design-tracking-ads": [
    { name: "Basic", summary: "Build a responsive website for your business.", features: ["WordPress installation and configuration", "Theme setup and page design", "Core business pages", "Responsive layout", "Essential plugin configuration"] },
    { name: "Standard", summary: "Improve the website experience and measure key actions.", features: ["Everything in Basic", "Custom page sections and layouts", "GA4 and GTM integration", "Lead or form conversion tracking", "On-page SEO essentials"] },
    { name: "Premium", summary: "A complete website or WooCommerce build with growth foundations.", features: ["Everything in Standard", "WooCommerce setup when required", "Product and checkout improvements", "Performance and technical SEO review", "Marketing integrations and handover"] },
  ],
};

/** The four steps of each service: the Services page and the service pages read this one table. */
export const SERVICE_PROCESSES: Record<string, { title: string; text: string }[]> = {
  "web-analytics-tracking": [
    { title: "Measurement discovery", text: "We map your business goals, customer journey and the actions that matter across your website or store." },
    { title: "Tracking plan", text: "I define the GA4 events, conversion actions, parameters and platforms needed for reliable measurement." },
    { title: "Implementation", text: "I configure GA4, Google Tag Manager and the required advertising pixels or integrations." },
    { title: "Testing & handover", text: "I validate events and conversion data, resolve issues and document the setup so you can use it confidently." },
  ],
  "ads-management-optimization": [
    { title: "Account & goal audit", text: "We review your offer, audience, account history and business goals to understand what needs attention." },
    { title: "Campaign strategy", text: "I plan the campaign structure, keywords, audiences, budget and messaging around your objectives." },
    { title: "Build & launch", text: "I set up campaigns, ads, assets and conversion measurement, then check everything before launch." },
    { title: "Optimise & report", text: "I review search terms and performance data, make informed improvements and share clear reporting." },
  ],
  "shopify-design-tracking-ads": [
    { title: "Store discovery", text: "We define your products, audience, store requirements and the shopping experience your customers need." },
    { title: "Design & development", text: "I shape the storefront, customise the theme and build clear product, collection and content pages." },
    { title: "Integrations & tracking", text: "I configure essential apps, payment and marketing integrations, plus GA4 and e-commerce tracking where required." },
    { title: "Testing & launch", text: "I test the shopping journey across devices, check key store functions and prepare the storefront for launch." },
  ],
  "wordpress-design-tracking-ads": [
    { title: "Discovery & planning", text: "We clarify your website goals, audience, content needs and the structure that will support your business." },
    { title: "Design & development", text: "I create responsive page layouts and build your WordPress website or WooCommerce store around the agreed scope." },
    { title: "Integrations & tracking", text: "I configure essential plugins and integrations, then implement analytics and conversion tracking as needed." },
    { title: "Quality check & launch", text: "I test forms, navigation, store functions and responsive layouts before launch and handover." },
  ],
};

/** Short names of the services on the process tabs (Services page and home page). Keyed by slug. */
export const SERVICE_PROCESS_LABELS: Record<string, string> = {
  "web-analytics-tracking": "Analytics & Tracking",
  "ads-management-optimization": "Paid Ads",
  "shopify-design-tracking-ads": "Shopify",
  "wordpress-design-tracking-ads": "WordPress",
};

/** Copy of the Services page (src/app/services/page.tsx). */
export const SERVICES_PAGE = {
  hero: {
    eyebrow: "Services",
    title: "Websites, Ads & Analytics — All Under One Roof.",
    text: "Get professional website design, expert Google Ads management, and accurate analytics and conversion tracking, all delivered by one dedicated specialist to help your business grow.",
    /** The secondary (outline) button; the primary one is the link to the package page. */
    cta: "Let’s Get Started",
    bundleCta: "View Bundle Package",
  },
  process: { eyebrow: "Process", title: "From first call to growth" },
  /** Name of the page in the breadcrumb trail of its structured data. */
  breadcrumb: "Services",
} as const;

/** Labels of one service panel on the Services page and of its package comparison window (components/sections/ServiceGrid.tsx). */
export const SERVICE_PANEL = {
  tagline: "Personalised service · Worldwide",
  aboutLabel: "About the service",
  fullPage: "Read the full service page",
  included: "What’s included",
  outcomes: "Expected outcomes",
  tools: "Tools & technologies",
  packages: {
    eyebrow: "Flexible options",
    title: "Choose your package",
    count: "3 options",
    /** `{service}` is the service title. */
    groupLabel: "{service} packages",
    /** `{name}` is Basic, Standard or Premium. */
    packageLabel: "{name} package",
    quote: "Scope-based quote",
    compare: "Compare packages",
    request: "Request a quote",
  },
  compare: {
    eyebrow: "Package comparison",
    title: "Compare what’s included",
    close: "Close package comparison",
    tasks: "Tasks & features",
    included: "Included",
    notIncluded: "Not included",
    note: "Every project is scoped around your goals and requirements. Final deliverables and pricing are confirmed in your quote.",
    closeButton: "Close",
    request: "Request a quote",
  },
  /** The plain card (not detailed) used when the grid is shown without panels. */
  card: { explore: "Explore service" },
} as const;

/** Labels of the process tabs and steps (components/sections/Process.tsx). */
export const PROCESS_COPY = {
  groupLabel: "Choose a service to view its process",
  phase: "PHASE",
} as const;
