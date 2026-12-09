/**
 * The page copy of the four service pages (/services/<slug>), one entry per service in SERVICES (shared/services.ts).
 *
 * What a service includes (deliverables, outcomes, tools) is NOT repeated here: the pages read it from SERVICES,
 * the packages from shared/services.ts and the process steps from shared/process.ts, so a service has one source for each fact. This file only
 * holds what is specific to the page: the heading, the problems it solves, who it is for, why work with Imran and
 * the questions (the FAQ becomes the page's FAQPage markup, so every answer is also what answer engines quote).
 *
 * Keep it honest, like the rest of the site: only facts that are already on it. No prices, discounts, results,
 * client names or numbers, no delivery times and no promises of rankings or sales. Every service is a
 * scope-based quote that starts with the free 30-minute audit.
 */

import { SITE } from "@/data/shared/site";

export type PageItem = { title: string; text: string };
export type PageFaq = { q: string; a: string };

export type ServicePage = {
  /** Short name, also the end of the closing call to action ("Let's work on your Analytics & Tracking"). */
  label: string;
  /** H1: the plain part, then the part shown in the accent colour. The plain part carries the keywords. */
  heading: string;
  headingAccent: string;
  /** H2 of the overview, written as the question the page answers (the answer is `answer` in SERVICES). */
  overviewTitle: string;
  /** "Best for" line: shown on the page and on the home card ("Who it's for"). */
  bestFor: string;
  /** Four short facts under the hero buttons. */
  highlights: string[];
  problems: PageItem[];
  reasons: PageItem[];
  audiences: PageItem[];
  faqs: PageFaq[];
};

const START: PageFaq = {
  q: "How do I get started?",
  a: "Book the free 30-minute audit through the Contact page. You tell me about your goals and your current setup, and I come back with clear recommendations and a scope-based quote.",
};

const cost = (q: string, extra = ""): PageFaq => ({
  q,
  a: `There is no fixed price list. Every project is different, so it is a scope-based quote with the deliverables confirmed, after a free 30-minute call about your website, tracking and ads.${extra}`,
});

export const SERVICE_PAGES: Record<string, ServicePage> = {
  "web-analytics-tracking": {
    label: "Analytics & Tracking",
    heading: "GA4, Tag Manager & Conversion Tracking,",
    headingAccent: "Set Up Properly.",
    overviewTitle: "What is advanced web analytics and tracking?",
    bestFor: "E-commerce teams, lead-generation businesses and marketers who need trustworthy conversion data.",
    highlights: ["GA4 & Tag Manager", "Google Ads & Meta", "Looker Studio", "Clients worldwide"],
    problems: [
      { title: "Numbers that disagree", text: "GA4, Google Ads and your store report different totals, so nobody is sure which figure to believe." },
      { title: "Events nobody has tested", text: "Tags were added over time. Some fire twice, some never fire, and no one has checked the journey from first visit to purchase or enquiry." },
      { title: "Ads learning from poor signals", text: "When Google Ads and Meta receive incomplete conversion data, they optimise towards the wrong results." },
    ],
    reasons: [
      { title: "Built around your goals", text: "I start from the actions that matter to your business, not from a list of default tags." },
      { title: "Tested before you rely on it", text: "Events and conversions are validated and the setup is documented, so you can use the data with confidence." },
      { title: "Reporting you can use", text: "Looker Studio dashboards bring the numbers together around your goals instead of a dozen separate reports." },
    ],
    audiences: [
      { title: "Online stores", text: "Stores that need product views, add-to-cart, checkout and purchases tracked correctly across GA4 and the ad platforms." },
      { title: "Lead-generation businesses", text: "Service businesses that need form submissions and enquiries counted as conversions, not just page views." },
      { title: "Teams running paid ads", text: "Marketers who want Google Ads and Meta to optimise on conversion data they can trust." },
    ],
    faqs: [
      {
        q: "What does web analytics and advanced tracking include?",
        a: "It covers GA4 setup, audit and configuration; Google Tag Manager setup and event implementation; e-commerce and lead-generation conversion tracking; Google Ads conversion tracking with enhanced conversions; Meta Pixel, Conversions API and Consent Mode support; and Looker Studio dashboards with tracking QA.",
      },
      {
        q: "What is the difference between GA4 and Google Tag Manager?",
        a: "GA4 is the analytics tool that records and reports what visitors do on your website. Google Tag Manager is the container that deploys GA4, Google Ads, Meta and other tags and events from one place, so tracking can be added or changed without editing the site code each time. I set both up to work together.",
      },
      {
        q: "Can you audit or fix my existing GA4 and Tag Manager setup?",
        a: "Yes. GA4 setup, audit and configuration is part of the service, and tracking QA checks that events and conversions are recorded correctly. The free 30-minute audit at the start shows what is missing or broken before any quote.",
      },
      {
        q: "Which websites can you set tracking up for?",
        a: "Online stores and lead-generation websites, including Shopify and WordPress / WooCommerce sites. E-commerce tracking follows the shopper from product view to purchase, and lead tracking counts form submissions and enquiries as conversions.",
      },
      cost("How much does GA4 and conversion tracking setup cost?"),
      START,
    ],
  },

  "ads-management-optimization": {
    label: "Paid Ads",
    heading: "Google Ads Management & Optimization",
    headingAccent: "Built Around Your Goals.",
    overviewTitle: "What does paid ads management and optimisation mean?",
    bestFor: "Businesses ready to reach high-intent customers, generate qualified leads or grow online sales.",
    highlights: ["Search & Shopping", "Performance Max", "Merchant Center", "Clients worldwide"],
    problems: [
      { title: "Spend without direction", text: "Campaigns run without a structure built around your offer, audience and goals, so the budget is spread thin." },
      { title: "Weak conversion signals", text: "If conversions are missing or counted twice, Google Ads optimises towards the wrong results and budget flows to the wrong places." },
      { title: "Shopping held back by the feed", text: "Merchant Center errors and disapproved products stop your products from showing in Shopping." },
    ],
    reasons: [
      { title: "Strategy before spend", text: "The account audit, goals, keywords and audiences are agreed before campaigns go live." },
      { title: "Decisions guided by data", text: "Search-term reviews and performance data drive every optimisation, not guesswork." },
      { title: "Measurement included", text: "Conversion tracking and enhanced conversions are part of the work, so reporting reflects real outcomes." },
    ],
    audiences: [
      { title: "Businesses reaching high-intent buyers", text: "Companies that want to be found by people already searching for what they sell." },
      { title: "Online stores", text: "Stores using Search, Shopping and Performance Max to grow online sales." },
      { title: "Lead-generation businesses", text: "Service providers who want qualified leads, not just clicks." },
    ],
    faqs: [
      {
        q: "What does Google Ads management include?",
        a: "A Google Ads account audit and campaign strategy; Search, Shopping and Performance Max campaign setup; keyword research, ad copy and audience strategy; Google Merchant Center feed setup and issue resolution; conversion tracking with enhanced conversions; and search-term reviews, optimisation and performance reporting.",
      },
      {
        q: "Which Google Ads campaign types do you manage?",
        a: "Search, Shopping and Performance Max. Search campaigns reach people actively looking for what you sell, Shopping campaigns show your products from your Merchant Center feed, and Performance Max uses Google's automation across its channels.",
      },
      {
        q: "Do I need conversion tracking before running Google Ads?",
        a: "Accurate conversion tracking is what lets campaigns learn from real results, so it is part of the service: Google Ads conversion tracking and enhanced conversions are set up, or an existing setup is reviewed, as the campaigns are built.",
      },
      {
        q: "Will Google Ads bring me sales or leads?",
        a: "Results depend on your offer, your market, your budget and your website, so I focus on what can be controlled: a clear strategy, clean measurement, regular optimisation and honest reporting. The free audit shows where your account has the most room to improve.",
      },
      cost("How much does Google Ads management cost?", " Your advertising budget is the amount you choose to spend on Google Ads itself, and you set it."),
      START,
    ],
  },

  "shopify-design-tracking-ads": {
    label: "Shopify",
    heading: "Shopify Store Design with",
    headingAccent: "Tracking Built In.",
    overviewTitle: "What is Shopify store design, tracking and ads?",
    bestFor: "Product brands and retailers launching a Shopify store or improving an existing shopping experience.",
    highlights: ["Shopify & Liquid", "GA4 e-commerce events", "Marketing pixels", "Clients worldwide"],
    problems: [
      { title: "A store that feels unfinished", text: "A default theme and uneven pages make a store feel less trustworthy, and shoppers hesitate." },
      { title: "Pages that do not convert", text: "Product and collection pages that bury the details shoppers need slow them down on the way to checkout." },
      { title: "No view of store performance", text: "Without GA4 and e-commerce events you cannot see which pages, products or campaigns lead to sales." },
    ],
    reasons: [
      { title: "Design and data together", text: "The storefront and its tracking are planned as one job, so what you build can also be measured." },
      { title: "Shaped around your brand", text: "Theme customisation and custom sections fit the store to your products instead of the other way round." },
      { title: "Ready for marketing", text: "Marketing apps and pixels are integrated, so campaigns can start on a store that is ready for them." },
    ],
    audiences: [
      { title: "New Shopify stores", text: "Brands launching a first store that need the setup, theme and core pages done well from day one." },
      { title: "Existing stores", text: "Shops with traffic that need better product pages, speed and usability." },
      { title: "Brands running ads", text: "Retailers who want the store, the tracking and the ads to work together." },
    ],
    faqs: [
      {
        q: "What does the Shopify store service include?",
        a: "Shopify store setup and theme customisation; custom sections and storefront improvements; product, collection and landing-page optimisation; GA4, Google Tag Manager and e-commerce event tracking; marketing app and pixel integrations; and store speed, usability and on-page SEO improvements.",
      },
      {
        q: "Can you improve my existing Shopify store?",
        a: "Yes. The service covers new store setup as well as improvements to an existing store, such as theme customisation, custom sections, product and collection page optimisation, and speed and usability work. The free audit shows what is worth changing first.",
      },
      {
        q: "Do you set up tracking and ad pixels on Shopify?",
        a: "Yes. GA4, Google Tag Manager and e-commerce event tracking are part of the service, together with marketing app and pixel integrations, so you can see which pages, products and campaigns lead to sales.",
      },
      {
        q: "Should I choose Shopify or WooCommerce?",
        a: "Shopify is a hosted platform built around selling products. WordPress with WooCommerce gives you more flexibility over the site and its content. I build on both, so the recommendation can fit your products, your content and your plans rather than the platform.",
      },
      cost("How much does Shopify store design cost?"),
      START,
    ],
  },

  "wordpress-design-tracking-ads": {
    label: "WordPress",
    heading: "WordPress & WooCommerce Websites,",
    headingAccent: "Designed to Perform.",
    overviewTitle: "What is WordPress website design, tracking and ads?",
    bestFor: "Small businesses, service providers and online sellers who need a flexible WordPress or WooCommerce website.",
    highlights: ["WordPress & WooCommerce", "Elementor Pro", "GA4 & Tag Manager", "Clients worldwide"],
    problems: [
      { title: "A site that does not support the business", text: "An outdated or generic website leaves visitors unsure what to do next." },
      { title: "No way to see what works", text: "Without analytics and conversion tracking, forms, enquiries and store actions go unmeasured." },
      { title: "Slow pages and technical gaps", text: "Speed and technical SEO issues hold back both the user experience and your visibility." },
    ],
    reasons: [
      { title: "Tailored, not template-only", text: "Theme customisation and tailored page layouts, built with Elementor Pro where it fits." },
      { title: "Built to be measured", text: "GA4, Google Tag Manager and conversion tracking are part of the build, not an afterthought." },
      { title: "One specialist, start to finish", text: "The same person designs the site, sets up the tracking and keeps improving it." },
    ],
    audiences: [
      { title: "Small businesses", text: "Companies that need a professional, responsive website that reflects the business." },
      { title: "Service providers", text: "Businesses that win work through enquiries and need forms and calls to action measured." },
      { title: "Online sellers", text: "Sellers who need a WooCommerce store with strong product pages and a smooth checkout." },
    ],
    faqs: [
      {
        q: "What does the WordPress website service include?",
        a: "WordPress website and WooCommerce store design; theme customisation and tailored page layouts; landing pages, product pages and checkout improvements; GA4, Google Tag Manager and conversion tracking; plugin, payment and marketing integrations; and technical SEO, speed and ongoing improvements.",
      },
      {
        q: "Can you build a WooCommerce online store?",
        a: "Yes. The service covers WooCommerce stores as well as business websites, including product pages, checkout improvements, plugin and payment integrations, and tracking.",
      },
      {
        q: "Can you improve my existing WordPress website?",
        a: "Yes. Whether you need a new website, an online store or improvements to an existing build, the work covers theme customisation, tailored layouts, speed, technical SEO and ongoing improvements.",
      },
      {
        q: "Do you add analytics and conversion tracking to WordPress sites?",
        a: "Yes. GA4, Google Tag Manager and conversion tracking are implemented as part of the service, so form submissions, enquiries and store actions can be measured.",
      },
      cost("How much does a WordPress website cost?"),
      START,
    ],
  },
};

/** The copy of one service page, or undefined for a slug that is not a service. */
export const servicePage = (slug: string): ServicePage | undefined => SERVICE_PAGES[slug];

/**
 * Wording shared by all four service pages (src/app/services/[slug]/page.tsx): section headings, labels and buttons.
 * A heading with a coloured ending is `{ lead, accent }`. `{label}` is the short name of the service.
 */
export const SERVICE_PAGE_COPY = {
  breadcrumb: { label: "Breadcrumb", home: "Home", services: "Services" },
  hero: { primary: "Get a free audit", secondary: "See what’s included" },
  glance: {
    eyebrow: "At a glance",
    bestFor: "Best for",
    pricing: "Pricing",
    pricingValue: "Scope-based quote, confirmed after a free call",
    firstStep: "First step",
    firstStepValue: "Free 30-minute audit",
    deliveredBy: "Delivered by",
    deliveredByValue: "Imran · Dhaka, Bangladesh · clients worldwide",
    tools: "Tools",
  },
  answer: { eyebrow: "The short answer", outcome: "What you get ·" },
  problems: {
    eyebrow: "The problem",
    title: { lead: "Common problems ", accent: "this solves." },
    text: "If one of these sounds familiar, this service is built for it.",
  },
  included: {
    eyebrow: "What’s included",
    title: { lead: "Everything the service ", accent: "covers." },
    text: "Each item below is part of the service. The exact scope is confirmed in your quote.",
    deliverables: "deliverables",
  },
  process: { eyebrow: "Process", title: "From first call to launch, in four steps" },
  packages: {
    eyebrow: "Flexible packages",
    title: { lead: "Three ways to ", accent: "get started." },
    text: "Pick the package that fits your stage. Every project is a scope-based quote, and the final deliverables are confirmed before work begins.",
    package: "Package",
    quote: "Scope-based quote",
    request: "Request a quote",
  },
  audience: { eyebrow: "Who it’s for", title: { lead: "Made for businesses ", accent: "like yours." } },
  why: { title: { lead: "One specialist, ", accent: "start to finish." } },
  others: {
    eyebrow: "More services",
    title: { lead: "Explore the rest of ", accent: "the work." },
    text: "Each service works on its own. Together they cover your website, your data and your ads.",
    view: "View service",
    packageText: "Website redesign, tracking and ads for an online store, delivered together as one package.",
    viewPackage: "View package",
  },
  faq: { eyebrow: "FAQ", title: "Questions about {label}" },
  cta: { lead: "Let’s Work on Your", button: "Get a free audit" },
} as const;
