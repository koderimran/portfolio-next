/**
 * Copy of the home page (src/app/page.tsx), of the marquee of skills and figures under the hero
 * (components/sections/SkillsMarquee.tsx) and of the service cards (components/sections/HomeServices.tsx).
 * A heading with a coloured ending is `{ lead, accent }`: `lead` is the plain start (keep its trailing space),
 * `accent` is the part set in green serif italic. In `hero.intro` an `{ strong }` part is set in bold.
 * The "Complete solution" band after the Services section reads shared/offer.ts, the FAQ reads shared/faq.ts, the reviews
 * read shared/testimonials.ts, the projects read shared/works.ts and the process reads shared/process.ts.
 */
/**
 * The picture beside each word of the marquee. A key names what the picture shows (not a brand): the component keeps the
 * table from key to drawing (SkillsMarquee.tsx), so this file stays plain data.
 */
export type MarqueeIcon =
  | "analytics" | "tags" | "shop" | "website" | "cart" | "search" | "social" | "pixel" | "server" | "video" | "report" | "merchant"
  | "projects" | "rating" | "experience";

/** A tool or platform (`name`) or a figure (`k` the number, `v` what it counts), each with its picture. */
export type MarqueeItem =
  | { readonly name: string; readonly icon: MarqueeIcon }
  | { readonly k: string; readonly v: string; readonly icon: MarqueeIcon };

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
   * the three figures (projects, rating, experience) set between them. An item with a `name` is a tool; an item with
   * `k` and `v` is a figure, `k` the number and `v` what it counts. Every item has an `icon`, a key of `MarqueeIcon`
   * (a picture of what it does, not a logo). The row opens with the first item at the start, so it opens with a figure.
   * `label` names the list for screen readers; `pause` and `play` are the labels of the button that stops and starts the row.
   */
  marquee: {
    label: "Skills, tools and key figures",
    pause: "Pause the moving row",
    play: "Play the moving row",
    items: [
      { k: "100+", v: "Projects delivered", icon: "projects" },
      { name: "GA4", icon: "analytics" },
      { name: "Google Tag Manager", icon: "tags" },
      { name: "Shopify", icon: "shop" },
      { k: "5★", v: "Average client rating", icon: "rating" },
      { name: "WordPress", icon: "website" },
      { name: "WooCommerce", icon: "cart" },
      { name: "Google Ads", icon: "search" },
      { k: "4+ yrs", v: "Hands-on experience", icon: "experience" },
      { name: "Facebook Ads", icon: "social" },
      { name: "Meta Pixel", icon: "pixel" },
      { name: "Meta CAPI", icon: "server" },
      { name: "TikTok Ads", icon: "video" },
      { name: "Looker Studio", icon: "report" },
      { name: "Merchant Center", icon: "merchant" },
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
