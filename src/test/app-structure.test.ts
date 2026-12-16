import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAGE_SEO } from "@/data/shared/seo";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

// The Next.js App Router matches a URL to a folder with a page.tsx. These checks stand in for the old
// "matches a page for /" routing test: no page may fall back to the 404.
describe("App structure", () => {
  it("has a root layout, a 404 page and an error page", () => {
    expect(existsSync(join(ROOT, "src/app/layout.tsx"))).toBe(true);
    expect(existsSync(join(ROOT, "src/app/not-found.tsx"))).toBe(true);
    expect(existsSync(join(ROOT, "src/app/error.tsx"))).toBe(true);
    // An error boundary has to be a client component.
    expect(read("src/app/error.tsx").startsWith('"use client"')).toBe(true);
  });

  it("has a page.tsx for every path in PAGE_SEO (the dynamic service pages share one file)", () => {
    for (const path of Object.keys(PAGE_SEO)) {
      const dir = path === "/" ? "" : path.startsWith("/services/") ? "services/[slug]" : path.slice(1);
      expect(existsSync(join(ROOT, "src/app", dir, "page.tsx")), path).toBe(true);
    }
  });

  it("gives every page its own metadata, and the root layout the site-wide defaults", () => {
    for (const path of Object.keys(PAGE_SEO)) {
      if (path.startsWith("/services/")) continue;
      const dir = path === "/" ? "" : path.slice(1);
      expect(read(join("src/app", dir, "page.tsx")), path).toContain("export const metadata");
    }
    expect(read("src/app/services/[slug]/page.tsx")).toContain("export async function generateMetadata");
    expect(read("src/app/layout.tsx")).toContain("export const metadata = rootMetadata()");
  });

  it("marks only the files that need the browser as client components", () => {
    for (const file of [
      "components/layout/Header",
      "components/layout/Footer",
      "components/layout/ThemeProvider",
      "components/ui/Reveal",
      "components/sections/process/Process",
      "features/contact/contact-section/ContactSection",
      "features/services/grid/ServiceGrid",
      "features/home/work/WorkGrid",
      "features/home/stats/SkillsMarquee",
    ]) {
      expect(read(`src/${file}.tsx`).startsWith('"use client"'), file).toBe(true);
    }
    // These stay server components: plain markup, no state, effects or event handlers.
    for (const file of [
      "components/ui/Portrait",
      "components/ui/Ambient",
      "components/ui/BundleVisuals",
      "components/ui/JsonLd",
      "components/sections/CtaBand",
      "components/sections/Faq",
      "components/sections/process/ProcessSteps",
      "components/sections/Reviews",
      "components/sections/SectionHead",
      "components/sections/SectionIntro",
      "features/home/package/HomePackage",
      "features/home/services/HomeServices",
      "features/services/hero/PageHero",
      "features/woocommerce-store/package-landing/PackageLanding",
    ]) {
      expect(read(`src/${file}.tsx`).startsWith('"use client"'), file).toBe(false);
    }
  });

  it("reads shared data from plain modules, never from a file marked \"use client\"", () => {
    // A server component cannot read a value exported from a client file, only render its components.
    // So the data tables of the service pages live in src/data, not in ServiceGrid.tsx.
    expect(read("src/data/shared/services.ts").startsWith('"use client"')).toBe(false);
    expect(read("src/features/services/grid/ServiceGrid.tsx")).not.toContain("export const SERVICE_");
    expect(read("src/app/services/[slug]/page.tsx")).toContain('@/data/shared/services"');
  });

  it("exports only what Next.js allows from a page file", () => {
    const allowed = new Set(["default", "metadata", "generateMetadata", "generateStaticParams", "dynamicParams"]);
    const pages = ["page.tsx", "about/page.tsx", "portfolio/page.tsx", "services/page.tsx", "services/[slug]/page.tsx", "contact/page.tsx", "offer/woocommerce-store/page.tsx"];
    for (const page of pages) {
      const names = [...read(join("src/app", page)).matchAll(/^export (default|const|async function|function) ?(\w+)?/gm)].map((m) => (m[1] === "default" ? "default" : m[2]));
      for (const name of names) expect(allowed.has(name), `${page}: export ${name}`).toBe(true);
    }
  });

  it("keeps components in exactly three folders: ui, layout and sections", () => {
    const entries = readdirSync(join(ROOT, "src/components"), { withFileTypes: true });
    expect(entries.filter((e) => e.isFile()).map((e) => e.name)).toEqual([]);
    expect(entries.filter((e) => e.isDirectory()).map((e) => e.name).sort()).toEqual(["layout", "sections", "ui"]);
  });

  it("keeps all content in src/data, split into pages/ (one file per page) and shared/ (used by several pages)", () => {
    const pages = ["home", "about", "portfolio", "services", "service-pages", "woocommerce-store", "contact", "not-found", "error"];
    const shared = ["common", "seo", "services", "process", "package", "works", "faq", "testimonials", "offer"];
    const entries = readdirSync(join(ROOT, "src/data"), { withFileTypes: true });
    // No loose files at the top: every file is either one page's own copy or shared.
    expect(entries.filter((e) => e.isFile()).map((e) => e.name)).toEqual([]);
    expect(entries.filter((e) => e.isDirectory()).map((e) => e.name).sort()).toEqual(["pages", "shared"]);
    for (const [folder, files] of [["pages", pages], ["shared", shared]] as const) {
      expect(readdirSync(join(ROOT, "src/data", folder)).sort(), folder).toEqual(files.map((f) => `${f}.ts`).sort());
      for (const file of files) {
        const source = read(`src/data/${folder}/${file}.ts`);
        // Content is data: no "use client", no React and no JSX, so a server component can read it.
        expect(source.startsWith('"use client"'), `${folder}/${file}`).toBe(false);
        expect(source, `${folder}/${file}`).not.toMatch(/from "react"|from "next\//);
      }
    }
    // The old home of the content tables is gone.
    for (const file of ["site", "bundle", "offer", "service-pages", "service-content"]) {
      expect(existsSync(join(ROOT, `src/lib/${file}.ts`)), `src/lib/${file}.ts`).toBe(false);
    }
  });

  it("keeps the site's settings in src/config, which reads nothing from src/data or src/lib", () => {
    const files = ["site", "metadata", "social", "navigation"];
    const entries = readdirSync(join(ROOT, "src/config"), { withFileTypes: true });
    expect(entries.filter((e) => e.isDirectory())).toEqual([]);
    expect(entries.map((e) => e.name).sort()).toEqual(files.map((f) => `${f}.ts`).sort());
    for (const file of files) {
      const source = read(`src/config/${file}.ts`);
      // Plain values: no "use client", no React, no Next.js, and nothing imported from data or lib (data and lib read config, never the other way round).
      expect(source.startsWith('"use client"'), file).toBe(false);
      expect(source, file).not.toMatch(/from "react"|from "next\//);
      expect(source, file).not.toMatch(/from "@\/(data|lib|components|app)\//);
    }
  });

  it("shows every process through ProcessSteps, so the markup of a step exists once", () => {
    // The home and Services pages show the tabs (Process), the service pages and the package page only their steps.
    // The package page (/offer/woocommerce-store) is the PackageLanding component. Process and ProcessSteps are two
    // files because Process is a client component (tabs) and ProcessSteps a server one (no script for the service pages).
    const users = [
      "src/components/sections/process/Process.tsx",
      "src/features/service-detail/process/ServiceDetailProcess.tsx",
      "src/features/woocommerce-store/package-landing/PackageLanding.tsx",
    ];
    for (const file of users) {
      expect(read(file), file).toContain("<ProcessSteps");
      // The step list (`process-journey-step`) lives in ProcessSteps only; the number badge class is also used by other blocks.
      expect(read(file), file).not.toContain("process-journey-step");
      expect(read(file), file).not.toContain('<ol className="process-journey');
    }
    expect(read("src/components/sections/process/ProcessSteps.tsx")).toContain("process-journey-step");
    expect(read("src/components/sections/process/ProcessSteps.tsx").startsWith('"use client"')).toBe(false);
  });

  it("builds the package page from PackageLanding, so the page markup is a component and not in the page file", () => {
    const source = read("src/app/offer/woocommerce-store/page.tsx");

    // The route file is metadata, structured data and one feature page; the feature page renders PackageLanding.
    expect(source).toContain("<WooCommerceStorePage");
    expect(read("src/features/woocommerce-store/woocommerce-store-page.tsx")).toContain("<PackageLanding");
    // A package page file has no section markup of its own.
    expect(source).not.toMatch(/<(section|h1|h2|ul|table)[\s>]/);
  });
});
