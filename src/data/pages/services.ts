/**
 * Copy of the Services page (src/app/services/page.tsx) and the labels of its service panels. The services
 * themselves are in shared/services.ts and their process steps in shared/process.ts.
 */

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

/** Labels of one service panel on the Services page and of its package comparison window (features/services/grid/ServiceGrid.tsx). */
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
