import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUNDLE } from "@/data/shared/package";
import { PACKAGE_PROCESS } from "@/data/shared/process";
import { WOOCOMMERCE_STORE, WOOCOMMERCE_PAGE, WOOCOMMERCE_PROCESS } from "@/data/pages/woocommerce-store";
import { ID, abs, breadcrumbJsonLd, bundleJsonLd, faqPageJsonLd, jsonLdScript, packageId, pageMetadata, serviceId, serviceJsonLd, servicePath, servicesJsonLd, siteJsonLd, type PagePath } from "@/lib/seo";
import { PAGE_SEO } from "@/data/shared/seo";
import { SERVICE_PAGES } from "@/data/pages/service-pages";
import { FAQS } from "@/data/shared/faq";
import { SERVICES } from "@/data/shared/services";

const ROOT = process.cwd();
const paths = Object.keys(PAGE_SEO) as PagePath[];

describe("Page titles and descriptions", () => {
  it("stay inside the length Google shows without cutting them off", () => {
    for (const p of paths) {
      const { title, description } = PAGE_SEO[p];
      expect(title.length, `${p} title`).toBeGreaterThanOrEqual(30);
      expect(title.length, `${p} title`).toBeLessThanOrEqual(65);
      expect(description.length, `${p} description`).toBeGreaterThanOrEqual(100);
      expect(description.length, `${p} description`).toBeLessThanOrEqual(160);
    }
  });

  it("are unique, so no two pages compete for the same result", () => {
    const titles = paths.map((p) => PAGE_SEO[p].title);
    const descriptions = paths.map((p) => PAGE_SEO[p].description);
    expect(new Set(titles).size).toBe(paths.length);
    expect(new Set(descriptions).size).toBe(paths.length);
  });
});

describe("pageMetadata", () => {
  it("gives every page one canonical URL that matches its Open Graph URL", () => {
    for (const p of paths) {
      const meta = pageMetadata(p);
      expect(meta.alternates?.canonical, `${p} canonical`).toBe(abs(p));
      expect((meta.openGraph as { url?: string }).url, `${p} og:url`).toBe(abs(p));
      expect(meta.title, `${p} title`).toBe(PAGE_SEO[p].title);
      expect(meta.description, `${p} description`).toBe(PAGE_SEO[p].description);
    }
  });

  it("repeats the share card and robots rules on every page, because Next.js replaces a parent's card as a whole", () => {
    for (const p of paths) {
      const meta = pageMetadata(p);
      expect(meta.openGraph, `${p} openGraph`).toBeDefined();
      expect(meta.twitter, `${p} twitter`).toBeDefined();
      expect(meta.other?.robots, `${p} robots`).toContain("max-image-preview:large");
    }
  });
});

describe("Structured data", () => {
  it("is valid JSON and cannot close its own script tag", () => {
    const script = jsonLdScript({ name: "</script><b>x" });

    expect(script.type).toBe("application/ld+json");
    expect(script.children).not.toContain("<");
    expect(JSON.parse(script.children).name).toBe("</script><b>x");
  });

  it("describes the website, Imran and the business, with every service and the package as an offer", () => {
    const graph = siteJsonLd()["@graph"];
    const business = graph.find((n) => n["@id"] === ID.business) as { hasOfferCatalog: { itemListElement: { itemOffered: { name: string } }[] } };

    expect(graph.map((n) => n["@type"])).toEqual(["WebSite", "Person", "ProfessionalService"]);
    expect(business.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toEqual([...SERVICES.map((s) => s.title), BUNDLE.name]);
    expect(servicesJsonLd()["@graph"].map((s) => s.name)).toEqual(SERVICES.map((s) => s.title));
  });

  it("matches the visible FAQ question for question", () => {
    expect(faqPageJsonLd().mainEntity.map((q) => q.name)).toEqual(FAQS.map((f) => f.q));
    expect(faqPageJsonLd(BUNDLE.faqs).mainEntity.map((q) => q.name)).toEqual(BUNDLE.faqs.map((f) => f.q));
  });

  it("lists the package under Services in its breadcrumb", () => {
    const trail = breadcrumbJsonLd(BUNDLE.path, BUNDLE.name, { name: "Services", path: "/services" }).itemListElement;

    expect(trail.map((c) => [c.position, c.name, c.item])).toEqual([
      [1, "Home", abs("/")],
      [2, "Services", abs("/services")],
      [3, BUNDLE.name, abs(BUNDLE.path)],
    ]);
  });

  it("never carries ratings or reviews: the review and work numbers on the site are demo data", () => {
    const all = JSON.stringify([siteJsonLd(), servicesJsonLd(), bundleJsonLd(), faqPageJsonLd(), ...SERVICES.map(serviceJsonLd)]);

    expect(all).not.toMatch(/aggregateRating|ratingValue|reviewCount|"Review"/);
  });

  it("never states a price for the package: it is a scope-based quote", () => {
    expect(JSON.stringify(bundleJsonLd())).not.toMatch(/"price|priceCurrency|lowPrice|highPrice/);
  });
});

describe("E-commerce Service Package", () => {
  it("is a page of its own, at the path its route file is named after", () => {
    expect(BUNDLE.path in PAGE_SEO).toBe(true);
    expect(existsSync(join(ROOT, `src/app${BUNDLE.path}/page.tsx`))).toBe(true);
    expect(BUNDLE.name).toBe("E-commerce Service Package");
  });

  it("bundles website redesign, tracking implementation and ads management", () => {
    expect(BUNDLE.parts.map((p) => p.key)).toEqual(["redesign", "tracking", "ads"]);
    for (const part of BUNDLE.parts) expect(part.items.length, part.title).toBeGreaterThanOrEqual(3);
    expect(bundleJsonLd().hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toEqual(BUNDLE.parts.map((p) => p.title));
  });

  it("is a landing page with enough to read: problems, offer, comparison, audiences, process and FAQ", () => {
    expect(BUNDLE.problems.length).toBe(3);
    expect(BUNDLE.reasons.length).toBe(3);
    expect(BUNDLE.audiences.length).toBe(3);
    expect(PACKAGE_PROCESS.length).toBe(4);
    expect(BUNDLE.offer.points.length).toBeGreaterThanOrEqual(3);
    expect(BUNDLE.comparison.rows.length).toBeGreaterThanOrEqual(4);
    expect(BUNDLE.faqs.length).toBeGreaterThanOrEqual(5);
  });

  it("makes no price or discount claim: the only offer is the free audit and a scope-based quote", () => {
    // A real discount belongs in BUNDLE only once the owner has given its exact terms.
    expect(JSON.stringify(BUNDLE)).not.toMatch(/[$€£৳]|\d\s?%|discount|\bsave\b|\bcheap|coupon|limited time/i);
    expect(`${BUNDLE.offer.title} ${BUNDLE.offer.titleAccent}`).toBe("Start with a free 30-minute audit");
  });

  it("is reached through a link on the Services page, not a popup", () => {
    const services = readFileSync(join(ROOT, "src/app/services/page.tsx"), "utf8");

    expect(services).toContain("href={BUNDLE.path}");
    expect(services).not.toMatch(/Dialog|Modal/);
    expect(existsSync(join(ROOT, "src/components/sections/BundleModal.tsx"))).toBe(false);
  });

  it("has exactly one h1 (the markup is PackageLanding, shared with the WooCommerce Store Package)", () => {
    const landing = readFileSync(join(ROOT, "src/components/sections/PackageLanding.tsx"), "utf8");

    expect(landing.match(/<h1[\s>]/g)?.length).toBe(1);
  });

  it("keeps its structured data on the id it always had", () => {
    expect(packageId(BUNDLE)).toBe(ID.bundle);
    expect(bundleJsonLd()["@id"]).toBe(ID.bundle);
    expect(bundleJsonLd().serviceType).toBe(BUNDLE.serviceType);
  });
});

describe("WooCommerce Store Package", () => {
  it("is a page of its own under /offer, with its own entry in PAGE_SEO and the sitemap", () => {
    expect(WOOCOMMERCE_STORE.path).toBe("/offer/woocommerce-store");
    expect(WOOCOMMERCE_STORE.path in PAGE_SEO).toBe(true);
    expect(existsSync(join(ROOT, `src/app${WOOCOMMERCE_STORE.path}/page.tsx`))).toBe(true);
    expect(readFileSync(join(ROOT, "public/sitemap.xml"), "utf8")).toContain(`<loc>${abs(WOOCOMMERCE_STORE.path)}</loc>`);
    expect(readFileSync(join(ROOT, "public/llms.txt"), "utf8")).toContain(abs(WOOCOMMERCE_STORE.path));
  });

  it("is indexable and canonical to itself, not to the E-commerce Service Package", () => {
    const meta = pageMetadata(WOOCOMMERCE_STORE.path as PagePath);

    expect(meta.alternates?.canonical).toBe(abs(WOOCOMMERCE_STORE.path));
    expect(JSON.stringify(meta)).not.toMatch(/noindex/i);
    expect(PAGE_SEO[WOOCOMMERCE_STORE.path as PagePath].title).not.toBe(PAGE_SEO[BUNDLE.path as PagePath].title);
    expect(PAGE_SEO[WOOCOMMERCE_STORE.path as PagePath].description).not.toBe(PAGE_SEO[BUNDLE.path as PagePath].description);
  });

  it("has the same shape as the package: three parts, problems, reasons, audiences, process and FAQ", () => {
    expect(WOOCOMMERCE_STORE.parts.map((p) => p.key)).toEqual(["redesign", "tracking", "ads"]);
    for (const part of WOOCOMMERCE_STORE.parts) expect(part.items.length, part.title).toBeGreaterThanOrEqual(3);
    expect(WOOCOMMERCE_STORE.problems.map((p) => p.key)).toEqual(["store", "tracking", "ads"]);
    expect(WOOCOMMERCE_STORE.reasons.length).toBe(3);
    expect(WOOCOMMERCE_STORE.audiences.map((a) => a.key)).toEqual(["launch", "traffic", "spend"]);
    expect(WOOCOMMERCE_PROCESS.length).toBe(4);
    expect(WOOCOMMERCE_STORE.comparison.rows.length).toBeGreaterThanOrEqual(4);
    expect(WOOCOMMERCE_STORE.faqs.length).toBeGreaterThanOrEqual(5);
  });

  it("is about WooCommerce only: no Shopify in the offer except the FAQ that points Shopify stores to the other package", () => {
    const { faqs, ...rest } = WOOCOMMERCE_STORE;
    const text = JSON.stringify({ rest, page: WOOCOMMERCE_PAGE, process: WOOCOMMERCE_PROCESS });

    expect(text).not.toMatch(/shopify|liquid/i);
    expect(faqs.filter((f) => /shopify/i.test(`${f.q} ${f.a}`)).length).toBe(1);
    expect(WOOCOMMERCE_STORE.tools).toContain("WooCommerce");
  });

  it("makes no price, discount or result claim: the only offer is the free audit and a scope-based quote", () => {
    // The 20% client offer is OFFER (shared/offer.ts), shown by the page component, and is not text of this package.
    const all = JSON.stringify([WOOCOMMERCE_STORE, WOOCOMMERCE_PAGE, WOOCOMMERCE_PROCESS]);

    expect(all).not.toMatch(/[$€£৳]|\d\s?%|discount|\bsave\b|\bcheap|coupon|limited time/i);
    expect(`${WOOCOMMERCE_STORE.offer.title} ${WOOCOMMERCE_STORE.offer.titleAccent}`).toBe("Start with a free 30-minute audit");
  });

  it("tells search engines only what the page says: its own Service, FAQ and breadcrumb, no price", () => {
    const service = bundleJsonLd(WOOCOMMERCE_STORE);

    expect(service["@id"]).toBe(packageId(WOOCOMMERCE_STORE));
    expect(service["@id"]).not.toBe(ID.bundle);
    expect(service.url).toBe(abs(WOOCOMMERCE_STORE.path));
    expect(service.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toEqual(WOOCOMMERCE_STORE.parts.map((p) => p.title));
    expect(JSON.stringify(service)).not.toMatch(/"price|priceCurrency|lowPrice|highPrice|discount/);
    expect(faqPageJsonLd(WOOCOMMERCE_STORE.faqs).mainEntity.map((q) => q.name)).toEqual(WOOCOMMERCE_STORE.faqs.map((f) => f.q));
    const route = readFileSync(join(ROOT, `src/app${WOOCOMMERCE_STORE.path}/page.tsx`), "utf8");
    expect(route).toContain("webPageJsonLd(");
    expect(route).toContain("breadcrumbJsonLd(");
    expect(route).toContain("faqPageJsonLd(");
    expect(route).toContain("bundleJsonLd(WOOCOMMERCE_STORE)");
  });
});

describe("Service pages", () => {
  const pages = SERVICES.map((s) => ({ service: s, page: SERVICE_PAGES[s.slug], path: servicePath(s.slug) }));

  it("has one page per service, at /services/<slug>, with its own title and description", () => {
    expect(servicePath("web-analytics-tracking")).toBe("/services/web-analytics-tracking");
    for (const { service, page, path } of pages) {
      expect(path in PAGE_SEO, `${service.slug} in PAGE_SEO`).toBe(true);
      expect(page, `${service.slug} copy`).toBeDefined();
    }
    // Every PAGE_SEO key under /services/ belongs to a service, so no page is left without copy.
    const servicePaths = paths.filter((p) => p.startsWith("/services/"));
    expect([...servicePaths].sort()).toEqual(pages.map((p) => p.path).sort());
  });

  it("has a route file that reads the slug, and a 404 for any other slug", () => {
    const file = join(ROOT, "src/app/services/[slug]/page.tsx");

    expect(existsSync(file)).toBe(true);
    const route = readFileSync(file, "utf8");
    expect(route).toContain("notFound()");
    expect(route).toContain("generateStaticParams");
    expect(route).toContain("export const dynamicParams = false");
    expect(route).toContain("serviceJsonLd(service)");
    expect(route.match(/<h1[\s>]/g)?.length).toBe(1);
  });

  it("is written out enough to rank and to be quoted: problems, audiences, reasons and 6 questions", () => {
    for (const { service, page } of pages) {
      expect(page?.problems.length, `${service.slug} problems`).toBe(3);
      expect(page?.audiences.length, `${service.slug} audiences`).toBe(3);
      expect(page?.reasons.length, `${service.slug} reasons`).toBe(3);
      expect(page?.highlights.length, `${service.slug} highlights`).toBe(4);
      expect(page?.faqs.length, `${service.slug} faqs`).toBeGreaterThanOrEqual(6);
      expect(new Set(page?.faqs.map((f) => f.q)).size, `${service.slug} unique questions`).toBe(page?.faqs.length);
    }
  });

  it("states no price, discount, result or number: every service is a scope-based quote", () => {
    expect(JSON.stringify(SERVICE_PAGES)).not.toMatch(/[$€£৳]|\d\s?%|discount|\bsave\b|\bcheap|coupon|limited time|guarantee/i);
    expect(JSON.stringify(SERVICES.map(serviceJsonLd))).not.toMatch(/"price|priceCurrency|lowPrice|highPrice/);
  });

  it("marks the service up with the same @id on its page, the Services page and the offer catalog", () => {
    for (const { service } of pages) {
      const node = serviceJsonLd(service);

      expect(node["@id"]).toBe(serviceId(service.slug));
      expect(node.url).toBe(abs(servicePath(service.slug)));
      expect(node.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toEqual(service.deliverables);
      expect(servicesJsonLd()["@graph"].some((s) => s["@id"] === node["@id"])).toBe(true);
    }
    for (const { service } of pages) expect(JSON.stringify(siteJsonLd())).toContain(`"@id":"${serviceId(service.slug)}"`);
  });

  it("builds each FAQ markup from the visible questions", () => {
    for (const { page } of pages) expect(faqPageJsonLd(page?.faqs).mainEntity.map((q) => q.name)).toEqual(page?.faqs.map((f) => f.q));
  });

  it("is linked from the home cards, the footer and the Services page, and the menu keeps /services", () => {
    const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

    expect(read("src/components/sections/HomeServices.tsx")).toContain("href={`/services/${");
    expect(read("src/components/layout/Footer.tsx")).toContain("href={`/services/${");
    expect(read("src/components/sections/ServiceGrid.tsx")).toContain("href={`/services/${");
    expect(read("src/config/navigation.ts")).toContain('{ to: "/services", label: "Services" }');
    expect(read("src/components/sections/HomeServices.tsx")).not.toContain("/services#service-");
  });
});

describe("Crawler files", () => {
  const read = (file: string) => readFileSync(join(ROOT, "public", file), "utf8");

  it("sitemap.xml lists every page, and every route file is a page", () => {
    const sitemap = read("sitemap.xml");
    const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(listed).toEqual(paths.map(abs));

    // A new page.tsx in src/app needs an entry in PAGE_SEO (and so in the sitemap).
    // `services/[slug]/page.tsx` is the page of every service: one path per entry of SERVICES.
    const walk = (dir: string): string[] =>
      readdirSync(join(ROOT, "src/app", dir), { withFileTypes: true }).flatMap((e) => {
        const rel = join(dir, e.name);
        return e.isDirectory() ? walk(rel) : e.name === "page.tsx" ? [dir] : [];
      });
    const routes = walk("").flatMap((dir) => {
      if (dir === "") return ["/"];
      if (dir === join("services", "[slug]")) return SERVICES.map((s) => servicePath(s.slug));
      return [`/${dir}`];
    });
    expect([...routes].sort()).toEqual([...paths].sort());
  });

  it("robots.txt allows crawling and points at the sitemap", () => {
    const robots = read("robots.txt");

    expect(robots).toMatch(/^User-agent: \*\nAllow: \/$/m);
    expect(robots).toContain(`Sitemap: ${abs("/sitemap.xml")}`);
    expect(robots).not.toMatch(/^Disallow: \/\s*$/m);
  });

  it("llms.txt links every service page and the package page", () => {
    const llms = read("llms.txt");

    for (const s of SERVICES) expect(llms).toContain(`](${abs(servicePath(s.slug))})`);
    expect(llms).toContain(abs(BUNDLE.path));
  });

  it("the share image is a light 1200x630 JPEG", () => {
    const file = join(ROOT, "public/og-image.jpg");
    expect(existsSync(file)).toBe(true);
    // Some apps (WhatsApp) skip share images over about 300 KB.
    expect(statSync(file).size).toBeLessThan(300 * 1024);
    expect(readFileSync(file).subarray(0, 2).toString("hex")).toBe("ffd8");
  });
});
