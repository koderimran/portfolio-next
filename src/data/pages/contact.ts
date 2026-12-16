/** Copy of the Contact page and its form (features/contact/contact-section/ContactSection.tsx). The email, phone and location are in config/site.ts. */
export const CONTACT = {
  eyebrow: "Contact",
  title: "Let's grow your business.",
  text: "Tell me about your project. I usually reply within 24 hours with next steps and a free quick audit.",
  form: {
    needLabel: "What do you need help with?",
    /** The choices; the first one is selected at the start. */
    needs: ["Google Ads", "GA4 / Tracking", "Shopify store", "WordPress / WooCommerce", "Not sure yet"],
    name: "Your name",
    email: "Email",
    website: "Website URL (optional)",
    message: "Tell me about your goals, budget and timeline",
    submit: "Send message",
  },
  /** The email that opens in the visitor's mail app when the form is sent. `{need}` is the chosen service. */
  mail: { subject: "Project inquiry: {need}", name: "Name", email: "Email", website: "Website", service: "Service" },
  /** Name of the page in the breadcrumb trail of its structured data. */
  breadcrumb: "Contact",
} as const;
