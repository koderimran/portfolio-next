/**
 * DEMO DATA: নিচের problem, result আর DEMO_STATS-এর সংখ্যাগুলো শুধু layout দেখানোর জন্য বানানো।
 * আসল তথ্য বসিয়ে SHOW_DEMO_BADGE = false করুন। আসল না হলে এগুলো live site-এ রাখবেন না।
 */
export const SHOW_DEMO_BADGE = true;

/** DEMO: আপনার আসল সংখ্যা দিন। সংখ্যা না থাকলে array খালি রাখুন, section লুকিয়ে যাবে। */
export const DEMO_STATS: { value: string; label: string }[] = [
  { value: "50+", label: "Websites & stores delivered" },
  { value: "3x", label: "Average ROAS on managed accounts" },
  { value: "100%", label: "Tracking QA on every launch" },
];

/** Copy of the Portfolio page (src/app/portfolio/page.tsx). `{name}` is replaced by the project name. */
export const PORTFOLIO = {
  hero: {
    eyebrow: "Selected work",
    title: "Stores, tracking and ads that turn visitors into customers.",
    text: "A selection of recent websites, stores and campaigns, each built to look sharp and to be measured properly.",
    primaryCta: { label: "Get a free audit", href: "/contact" },
    secondaryCta: { label: "Explore services", href: "/services" },
  },
  showcase: {
    eyebrow: "Project showcase",
    title: "Selected projects",
    text: "Different businesses need different digital experiences. These selected builds span e-commerce, business websites and agency or corporate platforms.",
  },
  card: {
    linkLabel: "Visit {name} website",
    imageAlt: "{name} website project",
    /** Follows the number: "01 / Featured project". */
    position: "Featured project",
    visit: "View website",
    challenge: "Challenge: ",
    result: "Result: ",
    demoResult: "Demo result: replace with real data",
  },
  demoStatsNote: "Demo numbers: replace with real data",
  /** Name of the page in the breadcrumb trail of its structured data. */
  breadcrumb: "Portfolio",
} as const;
