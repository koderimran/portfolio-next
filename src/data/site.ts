/** The owner photo lives in public/ (a plain URL), the same file in both themes. */
const portrait = "/koder-imran-portrait.png";

const SITE_URL = "https://koderimran.com";
/** Social cards need an absolute URL; the bundled image path is relative. */
const absolute = (path: string) => (/^https?:/.test(path) ? path : `${SITE_URL}${path}`);

export const SITE = {
  name: "Imran",
  brand: "Koder Imran",
  url: SITE_URL,
  role: "Google Ads, Web Analytics & E-commerce Web Specialist",
  email: "koderimran@gmail.com",
  phone: "+8801737919566",
  location: "Khilkhet, Dhaka, Bangladesh",
  /** One transparent cut-out for both themes; the hero blends it with a mask per theme. */
  portrait,
  portraitUrl: absolute(portrait),
  /** 1200x630 share card (public/og-image.jpg): the preview image for Google, social apps and AI answers. */
  ogImage: `${SITE_URL}/og-image.jpg`,
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/koderimran/" },
    { label: "Facebook", href: "https://www.facebook.com/koderimran" },
    { label: "Instagram", href: "https://www.instagram.com/koderimran" },
    { label: "X", href: "https://x.com/koderimran" },
  ],
};
