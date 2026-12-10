import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { SOCIALS } from "@/config/social";
import { FAVICON, LANG, LOCALE, OG_IMAGE, ROBOTS, SCHEMA_URL, TWITTER_HANDLE } from "@/config/metadata";
import { SERVICES, type Service } from "@/data/shared/services";
import { FAQS } from "@/data/shared/faq";
import { BUNDLE, type PackageContent } from "@/data/shared/package";
import { PAGE_SEO, OG_ALT, ADDRESS, KNOWS_ABOUT } from "@/data/shared/seo";

/**
 * Everything search engines and answer engines (Google, Bing, ChatGPT, Perplexity, Gemini, Claude) read
 * from a page lives here: titles, descriptions, canonical URLs, social cards and structured data (JSON-LD).
 * Pages export `metadata = pageMetadata("/path")` and render `<JsonLd data={[...]} />`, and never write these
 * tags by hand, so every page stays consistent. See the SEO rules in AGENTS.md before changing anything here.
 */

export type PagePath = keyof typeof PAGE_SEO;

/** Absolute URL of a page. The home page keeps its trailing slash; the sitemap and canonical tags match this exactly. */
export const abs = (path: string) => (path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`);

/** Stable @id values: every JSON-LD block on every page points at the same three entities. */
export const ID = {
  website: `${SITE.url}/#website`,
  person: `${SITE.url}/#person`,
  business: `${SITE.url}/#business`,
  bundle: `${SITE.url}${BUNDLE.path}#service`,
} as const;

/** The page of one service: PAGE_SEO key, canonical URL and route (src/app/services/[slug]/page.tsx). */
export type ServicePath = Extract<PagePath, `/services/${string}`>;
export const servicePath = (slug: string) => `/services/${slug}` as ServicePath;

/** Stable @id of a service: its own page, so the offer catalog, the Services page and the page itself agree. */
export const serviceId = (slug: string) => `${abs(servicePath(slug))}#service`;

const SAME_AS = SOCIALS.map((s) => s.href);
const IMAGE = { "@type": "ImageObject", url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height };

/** A JSON-LD <script> (rendered by components/JsonLd.tsx). "<" is escaped so no text in the data can ever close the tag early. */
export function jsonLdScript(data: object) {
  return { type: "application/ld+json", children: JSON.stringify(data).replace(/</g, "\\u003c") };
}

/**
 * Site-wide entities (root route): the website, Imran as a person and Koder Imran as the business.
 * Only facts that are on the site: no ratings, reviews, prices or client counts (the Portfolio and review
 * numbers are demo data and must never be marked up as real).
 */
export function siteJsonLd() {
  return {
    "@context": SCHEMA_URL,
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ID.website,
        url: abs("/"),
        name: SITE.brand,
        alternateName: [SITE.name, "koderimran.com"],
        description: PAGE_SEO["/"].description,
        inLanguage: LANG,
        publisher: { "@id": ID.person },
      },
      {
        "@type": "Person",
        "@id": ID.person,
        name: SITE.name,
        alternateName: SITE.brand,
        url: abs("/about"),
        image: SITE.portraitUrl,
        jobTitle: SITE.role,
        email: SITE.email,
        telephone: SITE.phone,
        address: ADDRESS,
        nationality: { "@type": "Country", name: "Bangladesh" },
        knowsAbout: KNOWS_ABOUT,
        sameAs: SAME_AS,
        worksFor: { "@id": ID.business },
      },
      {
        "@type": "ProfessionalService",
        "@id": ID.business,
        name: SITE.brand,
        url: abs("/"),
        image: OG_IMAGE.url,
        description: PAGE_SEO["/"].description,
        email: SITE.email,
        telephone: SITE.phone,
        address: ADDRESS,
        areaServed: "Worldwide",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: SITE.email,
          telephone: SITE.phone,
          areaServed: "Worldwide",
          availableLanguage: "English",
        },
        founder: { "@id": ID.person },
        knowsAbout: KNOWS_ABOUT,
        sameAs: SAME_AS,
        serviceType: SERVICES.map((s) => s.title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: [
            ...SERVICES.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", "@id": serviceId(s.slug), name: s.title, description: s.answer, url: abs(servicePath(s.slug)) },
            })),
            {
              "@type": "Offer",
              itemOffered: { "@type": "Service", "@id": ID.bundle, name: BUNDLE.name, description: BUNDLE.summary, url: abs(BUNDLE.path) },
            },
          ],
        },
      },
    ],
  };
}

type Crumb = { name: string; path: PagePath };

/** @id of a page's breadcrumb trail, so the page can point at it. */
export const breadcrumbId = (path: PagePath) => `${abs(path)}#breadcrumb`;

/** Home > (parent >) Page trail (Google shows it in place of the plain URL in results). */
export function breadcrumbJsonLd(page: Exclude<PagePath, "/">, name: string, parent?: Crumb) {
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }, ...(parent ? [parent] : []), { name, path: page }];
  return {
    "@context": SCHEMA_URL,
    "@type": "BreadcrumbList",
    "@id": breadcrumbId(page),
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

/** The page itself (WebPage, AboutPage, ContactPage, CollectionPage), tied to the site and its owner. */
export function webPageJsonLd(path: PagePath, type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage", extra: object = {}) {
  return {
    "@context": SCHEMA_URL,
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name: PAGE_SEO[path].title,
    description: PAGE_SEO[path].description,
    inLanguage: LANG,
    isPartOf: { "@id": ID.website },
    primaryImageOfPage: IMAGE,
    ...extra,
  };
}

/** Question and answer pairs, straight from the visible FAQ so the markup always matches the page. */
export function faqPageJsonLd(items: readonly { q: string; a: string }[] = FAQS) {
  return {
    "@context": SCHEMA_URL,
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** One Service per entry of SERVICES (the Services page), with the same @id as the offer catalog and the service pages. */
export function servicesJsonLd() {
  return {
    "@context": SCHEMA_URL,
    "@graph": SERVICES.map((s) => ({
      "@type": "Service",
      "@id": serviceId(s.slug),
      url: abs(servicePath(s.slug)),
      name: s.title,
      serviceType: s.title,
      description: s.answer,
      areaServed: "Worldwide",
      provider: { "@type": "ProfessionalService", "@id": ID.business, name: SITE.brand, url: abs("/") },
    })),
  };
}

/**
 * One Service on its own page: the same @id as in the offer catalog and on the Services page, plus what it
 * includes (every deliverable is an offered Service). No price: every service is a scope-based quote.
 */
export function serviceJsonLd(service: Service) {
  const path = servicePath(service.slug);
  return {
    "@context": SCHEMA_URL,
    "@type": "Service",
    "@id": serviceId(service.slug),
    url: abs(path),
    name: service.title,
    serviceType: service.title,
    description: service.answer,
    areaServed: "Worldwide",
    mainEntityOfPage: { "@id": `${abs(path)}#webpage` },
    provider: { "@type": "ProfessionalService", "@id": ID.business, name: SITE.brand, url: abs("/") },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title}: what is included`,
      itemListElement: service.deliverables.map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item } })),
    },
  };
}

/** Stable @id of a package: its own page. For `BUNDLE` it is `ID.bundle`. */
export const packageId = (bundle: Pick<PackageContent, "path">) => `${abs(bundle.path)}#service`;

/** A package (BUNDLE, or the WooCommerce Store Package) as one Service made of its three parts (no price: it is a scope-based quote). */
export function bundleJsonLd(bundle: PackageContent = BUNDLE) {
  return {
    "@context": SCHEMA_URL,
    "@type": "Service",
    "@id": packageId(bundle),
    url: abs(bundle.path),
    name: bundle.name,
    serviceType: bundle.serviceType,
    description: bundle.summary,
    areaServed: "Worldwide",
    provider: { "@type": "ProfessionalService", "@id": ID.business, name: SITE.brand, url: abs("/") },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${bundle.name}: what is included`,
      itemListElement: bundle.parts.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.title, description: p.summary } })),
    },
  };
}

/** Title, description, share card and robots rules: the part of the head every page has in the same shape. */
function baseMetadata(title: string, description: string, url: string | undefined, ogType: "website" | "profile"): Metadata {
  return {
    title,
    description,
    authors: [{ name: SITE.name }],
    openGraph: {
      title,
      description,
      ...(url ? { url } : {}),
      type: ogType,
      siteName: SITE.brand,
      locale: LOCALE,
      images: [{ url: OG_IMAGE.url, type: OG_IMAGE.type, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_ALT }],
    } as NonNullable<Metadata["openGraph"]>,
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title,
      description,
      images: [{ url: OG_IMAGE.url, alt: OG_ALT }],
    },
    // Let Google show full-size image previews and long snippets (also what answer engines quote from).
    other: { robots: ROBOTS },
  };
}

/**
 * The whole SEO block of one page for Next.js: title, description, canonical, Open Graph, Twitter card and robots
 * rules. A page exports it as `metadata` (the JSON-LD goes in the page itself, with <JsonLd />).
 * Next.js replaces a parent's `openGraph` and `twitter` as a whole, so every field is set here.
 */
export function pageMetadata(path: PagePath, opts: { ogType?: "website" | "profile" } = {}): Metadata {
  const { title, description } = PAGE_SEO[path];
  const url = abs(path);
  return { ...baseMetadata(title, description, url, opts.ogType ?? "website"), alternates: { canonical: url } };
}

/** Defaults of the root layout (pages that set no metadata of their own, like the 404 page, inherit these). */
export function rootMetadata(): Metadata {
  const { title, description } = PAGE_SEO["/"];
  return {
    ...baseMetadata(title, description, undefined, "website"),
    metadataBase: new URL(SITE.url),
    icons: { icon: [{ url: FAVICON.url, type: FAVICON.type }] },
  };
}
