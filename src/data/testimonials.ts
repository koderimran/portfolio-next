export const REVIEWS = [
  { name: "Ymuller1", country: "Germany", text: "Just incredible! Not just fast but efficient and delivers on his promise. Do not think twice — just engage him. Highly recommended." },
  { name: "Panito_kolpiup", country: "United Kingdom", text: "Imran was exceedingly professional and delivered an amazing product! I will definitely be coming back for additional website services." },
  { name: "Allison_99", country: "United States", text: "Amazing work! Will definitely get the job done. Excellent result! I am more than pleased and will use again." },
  { name: "Kelydoug", country: "Germany", text: "Amazing work! He did a great job and answered all my questions on time. I loved his work. Well done!" },
  { name: "Purnellw", country: "United States", text: "Very good experience. He helped me and gave me a really good service. Great communication and fast delivery." },
];

/** Copy around the reviews (components/sections/Reviews.tsx); the reviews themselves are REVIEWS above. */
export const REVIEWS_SECTION = {
  eyebrow: "Testimonials",
  /** `accent` is the word set in soft green serif italic. */
  title: { lead: "Why clients ", accent: "choose", tail: " to work with me." },
  cta: {
    title: "Ready to be my next happy client?",
    text: "Let’s talk about your goals and find the right way to move your project forward.",
    button: "Start a project",
    href: "/contact",
  },
  starsLabel: "5 out of 5 stars",
  listLabel: "Client testimonials",
} as const;
