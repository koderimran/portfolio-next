import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUNDLE } from "@/data/shared/package";
import { OFFER } from "@/data/shared/offer";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

describe("Package offer", () => {
  it("is a percentage off the quote of the WooCommerce Store Package", () => {
    expect(OFFER.percent).toBe(20);
    expect(BUNDLE.name).toBe("WooCommerce Store Package");
    // The wording follows the percentage, so changing OFFER.percent cannot leave a stale "20%" in the copy.
    expect(OFFER.headline).toContain(`${OFFER.percent}%`);
    expect(OFFER.headline).toContain("package");
  });

  it("states no price and puts no pressure on the visitor that the owner has not set", () => {
    // A deadline or a "limited" claim belongs here only when the offer really has one.
    expect(JSON.stringify(OFFER)).not.toMatch(/[$€£৳]|hurry|last chance|\bends\b|expires|limited|only \d|countdown|today only/i);
  });

  it("is a full-width band after the Services section on the home page, before the work, and leads to the package page", () => {
    // The home page is src/features/home/home-page.tsx: Services section, then the band, then Selected work.
    const home = read("src/features/home/home-page.tsx");
    const services = home.indexOf("<HomeServicesSection />");
    const section = home.indexOf("<HomePackage />");
    const work = home.indexOf("<HomeWork />");

    expect(services).toBeGreaterThan(-1);
    expect(section).toBeGreaterThan(services);
    expect(work).toBeGreaterThan(section);
    expect(read("src/features/home/services/HomeServicesSection.tsx")).toContain("<HomeServices />");
    expect(read("src/features/home/work/HomeWork.tsx")).toContain("eyebrow={HOME.work.eyebrow}");
    // The component is the section itself (full width), not a card inside a boxed section.
    expect(home).not.toMatch(/<section[^>]*container-page[^>]*>\s*<HomePackage \/>/);

    const component = read("src/features/home/package/HomePackage.tsx");
    expect(component).toContain("href={BUNDLE.path}");
    // One primary button in the section.
    expect(component.match(/<Button\b/g)?.length).toBe(1);
    expect(component.match(/variant="primary"/g)?.length).toBe(1);
    // A full-bleed section with the normal container inside (not a card), moving gradient from the ambient system.
    expect(component).toMatch(/<section[^>]*bg-\[linear-gradient\(to_bottom,transparent_0%,transparent_40%,var\(--secondary\)_100%\)\] dark:bg-none/);
    expect(component).toContain("container-page");
    expect(component).toContain('<AmbientGlow variant="package" />');
    expect(component).not.toContain("rounded-[2rem]");

    // It has no colour of its own: transparent over the page gradient, so it merges with the sections around it.
    // The gradient is a Tailwind class (transparent to the flat `--secondary` below, light theme only: `dark:bg-none`),
    // and the section sets no border and no fixed colour.
    expect(component).not.toMatch(/<section[^>]*(oklch\(|\bborder\b)/);
    expect(read("src/app/globals.css")).not.toContain("home-package-band");
    // Like every other home section, the band is bounded by full-width hairlines: the Services section above keeps
    // its bottom rule (the band's top line), and the band has its own `section-divider` rule (its bottom line).
    const servicesSection = read("src/features/home/services/HomeServicesSection.tsx");
    expect(servicesSection).toMatch(/<section className="section-divider /);
    expect(component).toMatch(/<section[^>]*className="section-divider /);

    // The ambient variant fades out at the band's top and bottom, and stands still on phones and with reduced motion.
    const ambient = read("src/styles/components/ambient.css");
    expect(ambient).toMatch(/\.ambient-package \{[^}]*mask-image: linear-gradient\(to bottom, transparent/);
    expect(ambient).toMatch(/prefers-reduced-motion: reduce\) \{[\s\S]*?\.ambient-package \.ambient-glow \{ animation: none/);
    expect(ambient).toMatch(/width < 768px\) \{[\s\S]*?\.ambient-package \.ambient-glow \{ animation: none/);
  });

  it("does not repeat the offer box or the two notes in the home band", () => {
    const component = read("src/features/home/package/HomePackage.tsx");

    expect(component).not.toContain("OFFER.headline");
    expect(component).not.toContain("OFFER.fineprint");
    expect(component).not.toContain("OFFER.label");
    expect(JSON.stringify(OFFER.home)).not.toMatch(/free 30|replies within|scope-based quote/i);
    expect("notes" in OFFER.home).toBe(false);
  });

  it("replaced the old ticket banner: no HomeOffer component and no ticket styles are left", () => {
    expect(existsSync(join(ROOT, "src/components/sections/HomeOffer.tsx"))).toBe(false);
    expect(read("src/app/page.tsx")).not.toContain("HomeOffer");
    expect(read("src/features/home/home-page.tsx")).not.toContain("HomeOffer");
    expect(read("src/app/globals.css")).not.toContain("offer-ticket");
  });

  it("is shown on the package page too, from the same OFFER, so the visitor finds it where it applies", () => {
    // The package page (/offer/woocommerce-store) is src/features/woocommerce-store/: the page file renders
    // package-landing/PackageLanding.tsx, which holds the markup.
    const landing = read("src/features/woocommerce-store/package-landing/PackageLanding.tsx");

    expect(landing).toContain("OFFER.headline");
    expect(landing).toContain("OFFER.fineprint");
    // On by default; a page leaves it out with showOffer={false}. The package page shows it today.
    expect(landing).toContain("showOffer = true");
    expect(read("src/features/woocommerce-store/woocommerce-store-page.tsx")).not.toMatch(/<PackageLanding[^>]*showOffer/);
    expect(read(`src/app${BUNDLE.path}/page.tsx`)).not.toMatch(/<PackageLanding[^>]*showOffer/);
  });

  it("is not part of the package's structured data", () => {
    expect(read("src/lib/seo.ts")).not.toContain("@/data/shared/offer");
  });
});
