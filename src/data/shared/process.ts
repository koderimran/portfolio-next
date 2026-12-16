/**
 * Every process step of the site, in one file: the four steps of each service (Home and Services pages show them
 * all with tabs, each /services/<slug> page shows only its own) and the four steps of the WooCommerce Store
 * Package. The section headings differ per page, so they stay in the page's own file (pages/home.ts, pages/services.ts,
 * pages/service-pages.ts, pages/woocommerce-store.ts). The markup is components/sections/process/ProcessSteps.tsx
 * (the list) and components/sections/process/Process.tsx (the list with the service tabs).
 */

export type ProcessStep = { title: string; text: string };

/** The four steps of each service, keyed by slug: the home page and the Services page (tabs) and the service pages read this one table. */
export const SERVICE_PROCESSES: Record<string, ProcessStep[]> = {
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

/** The four steps of the WooCommerce Store Package (its page, /offer/woocommerce-store). */
export const PACKAGE_PROCESS = [
  { title: "Discovery and store audit", text: "I review your WooCommerce store, your current tracking and your ad accounts, then we agree on goals and a scope-based quote." },
  { title: "Redesign and build", text: "The storefront is redesigned and built on WordPress with WooCommerce, with speed and mobile use in mind." },
  { title: "Tracking set up and tested", text: "GA4, Tag Manager and conversion events are implemented and checked before any ad budget goes live." },
  { title: "Ads launch and optimisation", text: "Google Ads campaigns launch on clean data and are reviewed and optimised on an ongoing basis." },
] as const;

/** Labels of the process tabs and steps (components/sections/process/Process.tsx). */
export const PROCESS_COPY = {
  groupLabel: "Choose a service to view its process",
  phase: "PHASE",
} as const;
