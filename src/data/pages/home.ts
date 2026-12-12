/**
 * Copy of the home page (src/app/page.tsx), of the skills marquee and the figures under the hero
 * (components/sections/SkillsMarquee.tsx) and of the service cards (components/sections/HomeServices.tsx).
 * A heading with a coloured ending is `{ lead, accent }`: `lead` is the plain start (keep its trailing space),
 * `accent` is the part set in green serif italic. In `hero.intro` an `{ strong }` part is set in bold.
 * The "Complete solution" band after the Services section reads shared/offer.ts, the FAQ reads shared/faq.ts, the reviews
 * read shared/testimonials.ts, the projects read shared/works.ts and the process reads shared/process.ts.
 */
export const HOME = {
  hero: {
    portraitAlt: "Imran, Google Ads and e-commerce web specialist",
    /** Shown over the photo; `srPrefix` is read by screen readers only. */
    location: { srPrefix: "Based in ", label: "Dhaka" },
    greeting: { lead: "Hi, I'm ", name: "Imran." },
    title: { line1: "The Right Expertise", line2: { lead: "For Your ", accent: "Next Move." } },
    intro: [
      "I help e-commerce brands scale with high-converting ",
      { strong: "Shopify & WordPress" },
      " stores, precision ",
      { strong: "GA4 & GTM" },
      " tracking, and ROI-focused ",
      { strong: "Google Ads" },
      " campaigns.",
    ],
    primaryCta: { label: "Get a free audit", href: "/contact" },
    secondaryCta: { label: "See my work", href: "/portfolio" },
    trust: "Trusted by clients in the USA, UK & Europe",
  },
  /** The tools and platforms in the moving row under the hero (components/sections/SkillsMarquee.tsx). `label` names the list for screen readers. */
  skills: {
    label: "Skills and tools",
    items: [
      "GA4",
      "Google Tag Manager",
      "Shopify",
      "WordPress",
      "WooCommerce",
      "Google Ads",
      "Facebook Ads",
      "Meta Pixel",
      "Meta CAPI",
      "TikTok Ads",
      "Looker Studio",
      "Merchant Center",
    ],
  },
  /** The three figures under the marquee. */
  stats: [
    { k: "100+", v: "Projects delivered" },
    { k: "5★", v: "Average client rating" },
    { k: "4+ yrs", v: "Hands-on experience" },
  ],
  services: {
    eyebrow: "Services",
    title: { lead: "Everything your online business ", accent: "needs to grow." },
    text: "One specialist for your store, your data and your ads — so nothing gets lost between agencies.",
  },
  /** The four service cards under the Services heading. */
  serviceCard: {
    badge: "3 Flexible Packages Available",
    audienceLabel: "Who it’s for",
    quote: "Scope-based quote",
    deliverables: "Project-specific deliverables confirmed",
    explore: "Explore service",
    discuss: "Discuss your project",
  },
  work: {
    eyebrow: "Selected work",
    title: { lead: "Websites and campaigns built for ", accent: "measurable growth." },
    browseAll: { label: "Browse all projects", href: "/portfolio" },
  },
  process: {
    eyebrow: "How I work",
    title: "A process built around your service",
    text: "Choose a service to explore the steps, from the first conversation to launch and ongoing improvement.",
  },
  faq: { eyebrow: "FAQ", title: "Questions clients ask" },
} as const;
