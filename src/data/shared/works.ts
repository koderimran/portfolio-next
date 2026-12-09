/**
 * The projects shown on the home page (Selected work, components/sections/WorkGrid.tsx) and on the Portfolio page,
 * and the labels of the home project cards. The copy of the Portfolio page itself is in pages/portfolio.ts.
 * DEMO DATA: the problem and result of every project are demo text, shown with a badge while
 * SHOW_DEMO_BADGE (pages/portfolio.ts) is true.
 */

export type WorkService = "Store Design" | "Tracking" | "Google Ads";

export type Work = {
  name: string;
  url: string;
  tag: string;
  img: string;
  /** কোন কোন service-এর কাজ ছিল (filter tab এর জন্য) */
  services: WorkService[];
  /** DEMO: ক্লায়েন্টের সমস্যা (১ লাইন) */
  problem: string;
  /** DEMO: কাজের ফলাফল (১ লাইন) */
  result: string;
};

export const WORKS: Work[] = [
  {
    name: "Lulu Teaware", url: "http://luluteaware.com/", tag: "E-commerce",
    img: "https://koderimran.com/wp-content/uploads/2026/01/Lulu-Teaware-1024x615.png",
    services: ["Store Design", "Tracking", "Google Ads"],
    problem: "Traffic was coming in, but few visitors turned into buyers.",
    result: "Conversion rate grew from 1.1% to 2.6% after the redesign and tracking fixes.",
  },
  {
    name: "Dutch Giant", url: "http://dutchgiant.com/", tag: "Business website",
    img: "https://koderimran.com/wp-content/uploads/2026/01/Lulu-Teaware-1024x615.png",
    services: ["Store Design", "Tracking"],
    problem: "The old website looked dated and no enquiries were being measured.",
    result: "A modern site with full lead tracking, so every enquiry is now counted.",
  },
  {
    name: "Furniture From Turkey", url: "http://furniturefromturkey.com/", tag: "E-commerce",
    img: "https://koderimran.com/wp-content/uploads/2026/01/Lulu-Teaware-1024x615.png",
    services: ["Store Design", "Google Ads"],
    problem: "Ad spend was high while the store struggled to turn clicks into orders.",
    result: "ROAS improved from 1.8x to 3.4x with a cleaner shopping flow and better campaigns.",
  },
  {
    name: "Emi Code", url: "http://emicode.com/", tag: "Agency website",
    img: "https://koderimran.com/wp-content/uploads/2026/01/Lulu-Teaware-1024x615.png",
    services: ["Store Design"],
    problem: "The agency needed a site that explains its services clearly.",
    result: "A fast, responsive website that presents services and drives contact requests.",
  },
  {
    name: "Theme Skills", url: "http://themeskills.com/", tag: "WordPress",
    img: "https://koderimran.com/wp-content/uploads/2026/01/Lulu-Teaware-1024x615.png",
    services: ["Store Design", "Tracking"],
    problem: "There was no clear view of which pages brought sign-ups.",
    result: "GA4 and GTM events now show the full path from visit to sign-up.",
  },
  {
    name: "Nova Module", url: "http://novamodule.com/", tag: "Corporate website",
    img: "https://koderimran.com/wp-content/uploads/2026/01/Lulu-Teaware-1024x615.png",
    services: ["Store Design", "Google Ads"],
    problem: "The company wanted qualified leads, not just website visits.",
    result: "Cost per lead dropped by 38% with focused Search campaigns and a lead-first site.",
  },
];

/** Labels of the project cards on the home page (components/sections/WorkGrid.tsx). `{name}` is the project name. */
export const WORK_GRID = {
  featuredAlt: "{name} website project by Imran",
  gridAlt: "{name} website designed by Imran",
  /** Shown when a project's own image fails to load. */
  fallbackImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=85",
  featuredBadge: "Featured project",
  featuredKicker: "Selected case study · 01",
  outcome: "Project outcome",
  viewLive: "View live project",
  viewProject: "View project",
  gridBadge: "SELECTED WORK ·",
} as const;
