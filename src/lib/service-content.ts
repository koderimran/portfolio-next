/**
 * Plain data tables of the service pages. They live outside `Sections.tsx` (a client component file) on purpose:
 * the Services page and the server-rendered /services/<slug> page both read them, and a server component cannot
 * read a value that is exported from a "use client" file.
 */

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
