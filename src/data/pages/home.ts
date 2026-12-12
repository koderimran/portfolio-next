/**
 * Copy of the home page (src/app/page.tsx), of the marquee of skills and figures under the hero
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
  /**
   * The moving row under the hero (components/sections/SkillsMarquee.tsx): the tools and platforms Imran works with, with
   * the three figures (projects, rating, experience) set between them. A plain string is a tool; `{ k, v }` is a figure,
   * `k` the number and `v` what it counts. The row opens with the first item in the middle, so it opens with a figure.
   * `label` names the list for screen readers; `pause` and `play` are the labels of the button that stops and starts the row.
   */
  marquee: {
    label: "Skills, tools and key figures",
    pause: "Pause the moving row",
    play: "Play the moving row",
    items: [
      { k: "100+", v: "Projects delivered" },
      "GA4",
      "Google Tag Manager",
      "Shopify",
      { k: "5★", v: "Average client rating" },
      "WordPress",
      "WooCommerce",
      "Google Ads",
      { k: "4+ yrs", v: "Hands-on experience" },
      "Facebook Ads",
      "Meta Pixel",
      "Meta CAPI",
      "TikTok Ads",
      "Looker Studio",
      "Merchant Center",
    ],
  },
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
