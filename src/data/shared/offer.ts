/**
 * The client offer: a percentage off the quote when a client chooses the E-commerce Service Package (BUNDLE in
 * shared/package.ts). It is shown in two places that both read this file: the full-width "Complete solution" band after
 * the Services section on the home page (HomePackage.tsx, which only carries the short pill) and the slim offer
 * strip under the hero of the package pages (components/sections/PackageLanding.tsx: the E-commerce Service Package and the
 * WooCommerce Store Package), which says it in full.
 *
 * Changing the offer (the percentage, the wording, ending it) is a one-file edit. Keep it honest: no end date,
 * countdown or "only N left" unless the owner really sets one, and no price anywhere, because every service is
 * a scope-based quote (the percentage comes off that quote). The offer is not marked up as structured data: a
 * discount is not something to claim to search engines, and BUNDLE itself states no discount.
 */
const PERCENT = 20;

export const OFFER = {
  percent: PERCENT,
  /** Small label on the offer pill and the strip. */
  label: "Special client offer",
  /** The offer in one sentence (the strip on the package pages, the box on the home section). */
  headline: `${PERCENT}% off your quote when you choose the package.`,
  fineprint: "Applied to your scope-based quote. Mention this offer when you get in touch.",
  /** The home band ("Complete solution"): for visitors who did not find one service that covers everything their store needs. */
  home: {
    eyebrow: "Complete e-commerce solution",
    /** The small lime pill next to the eyebrow. */
    pill: `${PERCENT}% off the package`,
    title: "Need more than one service? Get your whole store",
    titleAccent: "working as one.",
    text: "Redesign, tracking and ads are usually bought from three different people, and the gaps between them cost you sales. The E-commerce Service Package puts all three in one plan with one specialist, so your store, your data and your ads work together from day one.",
    cta: "Explore the E-commerce Package",
    /** The same button label on phones, where the full one would not fit on one line. */
    ctaShort: "Explore the Package",
    /** Heading of the three-part card next to the copy. */
    cardLabel: "What the package covers",
    cardTag: "One plan",
    /** Small label in front of each part's number: "Part 01". */
    partLabel: "Part",
  },
} as const;
