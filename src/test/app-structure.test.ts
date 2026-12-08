import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PAGE_SEO } from "@/data/seo";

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
      "layout/Header",
      "layout/Footer",
      "layout/ThemeProvider",
      "ui/Reveal",
      "sections/ContactSection",
      "sections/ServiceGrid",
      "sections/WorkGrid",
      "sections/Process",
    ]) {
      expect(read(`src/components/${file}.tsx`).startsWith('"use client"'), file).toBe(true);
    }
    // These stay server components: plain markup, no state, effects or event handlers.
    for (const file of [
      "ui/Portrait",
      "ui/Ambient",
      "ui/BundleVisuals",
      "ui/JsonLd",
      "sections/CtaBand",
      "sections/Faq",
      "sections/HomePackage",
      "sections/HomeServices",
      "sections/PageHero",
      "sections/Reviews",
      "sections/SectionHead",
      "sections/SectionIntro",
    ]) {
      expect(read(`src/components/${file}.tsx`).startsWith('"use client"'), file).toBe(false);
    }
  });

  it("reads shared data from plain modules, never from a file marked \"use client\"", () => {
    // A server component cannot read a value exported from a client file, only render its components.
    // So the data tables of the service pages live in src/data, not in ServiceGrid.tsx.
    expect(read("src/data/services.ts").startsWith('"use client"')).toBe(false);
    expect(read("src/components/sections/ServiceGrid.tsx")).not.toContain("export const SERVICE_");
    expect(read("src/app/services/[slug]/page.tsx")).toContain('@/data/services"');
  });

  it("exports only what Next.js allows from a page file", () => {
    const allowed = new Set(["default", "metadata", "generateMetadata", "generateStaticParams", "dynamicParams"]);
    const pages = ["page.tsx", "about/page.tsx", "portfolio/page.tsx", "services/page.tsx", "services/[slug]/page.tsx", "contact/page.tsx", "ecommerce-service-package/page.tsx"];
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

  it("keeps the content of every page in its own file in src/data, as plain modules", () => {
    const files = ["site", "home", "about", "portfolio", "services", "service-pages", "ecommerce-service-package", "contact", "offer", "faq", "testimonials", "seo", "not-found", "error"];
    for (const file of files) {
      expect(existsSync(join(ROOT, `src/data/${file}.ts`)), file).toBe(true);
      const source = read(`src/data/${file}.ts`);
      // Content is data: no "use client", no React and no JSX, so a server component can read it.
      expect(source.startsWith('"use client"'), file).toBe(false);
      expect(source, file).not.toMatch(/from "react"|from "next\//);
    }
    // The old home of the content tables is gone.
    for (const file of ["site", "bundle", "offer", "service-pages", "service-content"]) {
      expect(existsSync(join(ROOT, `src/lib/${file}.ts`)), `src/lib/${file}.ts`).toBe(false);
    }
  });
});
