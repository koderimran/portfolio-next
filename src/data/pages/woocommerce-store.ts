import type { PackageCopy } from "@/data/shared/package";

/**
 * Wording of the WooCommerce Store Package page (src/app/offer/woocommerce-store/page.tsx, markup in
 * features/woocommerce-store/package-landing/PackageLanding.tsx) that is not part of the package itself: section headings, labels and
 * buttons. A heading with a coloured ending is `{ lead, accent }`. What the package is lives in `BUNDLE`
 * (shared/package.ts) and its four steps are PACKAGE_PROCESS (shared/process.ts); the offer strip and the free-audit
 * block read OFFER (shared/offer.ts) and `BUNDLE.offer`.
 */
export const WOOCOMMERCE_PAGE: PackageCopy = {
  hero: {
    title: { lead: "Redesign, Tracking & Ads for Your WooCommerce Store, ", accent: "in One Package." },
    secondary: "See what’s included",
  },
  tools: "Tools I work with",
  problem: {
    eyebrow: "The problem",
    title: { lead: "Where WooCommerce stores ", accent: "lose sales." },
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
    title: { lead: "Built for WooCommerce stores at ", accent: "every stage." },
    text: "If one of these sounds like your store, the package fits.",
  },
  imran: {
    portraitAlt: "Portrait of Imran, the specialist behind the WooCommerce Store Package",
    title: { lead: "One specialist behind your store, your data and ", accent: "your ads." },
    paragraph:
      "Most businesses lose money in the gaps: a slow store, broken tracking, or ads optimised on bad data. I close those gaps by handling the website, the tracking and the ads together.",
  },
  faq: { eyebrow: "FAQ", title: "Questions about the package" },
  cta: { lead: "Grow Your WooCommerce Store with", accent: "Redesign, Tracking & Ads" },
};
