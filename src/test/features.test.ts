import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");
const read = (file: string) => readFileSync(file, "utf8");

/** Every file under a folder, as paths relative to `src/` with forward slashes. */
function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [relative(SRC, full).split("\\").join("/")];
  });
}

const featureNames = readdirSync(join(SRC, "features"), { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();
const featureFiles = walk(join(SRC, "features"));
const sectionFiles = walk(join(SRC, "components/sections"));
const allSource = walk(SRC).filter((f) => /\.(ts|tsx)$/.test(f) && !f.startsWith("test/"));

/** The `@/...` imports of one file (paths without the `@/`). */
const importsOf = (file: string) => [...read(join(SRC, file)).matchAll(/from "@\/([^"]+)"/g)].map((m) => m[1]);

/** The feature a file belongs to, or null when it is not in `src/features`. */
const featureOf = (file: string) => (file.startsWith("features/") ? file.split("/")[1] : null);

// src/features/<page>/ holds one page and every section only that page uses; src/components/sections/ holds the
// sections that two or more pages use. These checks keep the two apart, so a section lands in the right place.
describe("Features folder", () => {
  it("has one folder per page, each with its page file <name>-page.tsx", () => {
    expect(featureNames).toEqual(["about", "contact", "home", "portfolio", "service-detail", "services", "woocommerce-store"]);
    for (const name of featureNames) {
      expect(existsSync(join(SRC, "features", name, `${name}-page.tsx`)), name).toBe(true);
      // The page file is the list of sections, not a section: it only exports the page component.
      expect(read(join(SRC, "features", name, `${name}-page.tsx`)), name).toMatch(/export function \w+Page\(/);
    }
  });

  it("names things the same way everywhere: page file in kebab-case, section folders in lower case, components in PascalCase", () => {
    for (const file of featureFiles) {
      const [, name, ...rest] = file.split("/");
      if (rest.length === 1) {
        // At the top of a feature: the page file, or a plain table of the page (a `.ts` file, no JSX) in kebab-case.
        expect(rest[0] === `${name}-page.tsx` || /^[a-z][a-z0-9-]*\.ts$/.test(rest[0]), file).toBe(true);
      } else {
        // In a section folder: a lower-case folder and a component file named like its component.
        expect(rest.length, file).toBe(2);
        expect(rest[0], file).toMatch(/^[a-z][a-z0-9-]*$/);
        expect(rest[1], file).toMatch(/^[A-Z][A-Za-z0-9]*\.tsx$/);
      }
    }
  });

  it("makes every route file metadata, JSON-LD and exactly one feature page, with no section markup", () => {
    const routes = walk(join(SRC, "app")).filter((f) => f.endsWith("/page.tsx") || f === "app/page.tsx");
    // The seven pages of the site (the 404 and error pages are not routes of a feature).
    expect(routes.length).toBe(7);
    for (const route of routes) {
      const source = read(join(SRC, route));
      const pages = [...source.matchAll(/from "@\/features\/([a-z-]+)\/([a-z-]+)-page"/g)];
      expect(pages.length, route).toBe(1);
      // The folder and the file name agree (`@/features/about/about-page`), and the page is rendered.
      expect(pages[0][1], route).toBe(pages[0][2]);
      expect(featureNames, route).toContain(pages[0][1]);
      expect(source, route).toMatch(/<JsonLd data=\{/);
      expect(source, route).not.toMatch(/<(section|h1|h2|main|header|footer)[\s>]/);
    }
    // Each feature is used by exactly one route.
    const used = routes.map((r) => read(join(SRC, r)).match(/@\/features\/([a-z-]+)\//)?.[1]).sort();
    expect(used).toEqual([...featureNames]);
  });

  it("keeps a section that two or more pages use in components/sections, and no section there that only one page uses", () => {
    const shared = sectionFiles.filter((f) => /\.tsx$/.test(f));
    expect(shared.map((f) => f.replace("components/sections/", "")).sort()).toEqual([
      "CtaBand.tsx",
      "Faq.tsx",
      "Reviews.tsx",
      "SectionHead.tsx",
      "SectionIntro.tsx",
      "process/Process.tsx",
      "process/ProcessSteps.tsx",
    ]);
    for (const file of shared) {
      const target = file.replace(/\.tsx$/, "");
      const importers = new Set(
        allSource.filter((f) => importsOf(f).includes(target)).map((f) => featureOf(f)).filter((f): f is string => f !== null),
      );
      // Used by at least two different features (a page of its own does not count twice).
      expect(importers.size, `${file} is imported by ${[...importers].join(", ")}`).toBeGreaterThanOrEqual(2);
    }
  });

  it("imports one way: pages and sections read components, data and lib, and components never read a feature", () => {
    for (const file of allSource) {
      const imports = importsOf(file);
      const features = imports.filter((i) => i.startsWith("features/"));
      if (file.startsWith("components/") || file.startsWith("data/") || file.startsWith("lib/") || file.startsWith("config/")) {
        expect(features, `${file} must not import a feature`).toEqual([]);
      }
      if (file.startsWith("features/")) {
        // A feature may import itself and the shared folders, never another feature.
        for (const target of features) expect(target.split("/")[1], `${file} -> ${target}`).toBe(featureOf(file));
      }
    }
  });

  it("leaves no section file behind: every file of a feature is used by another file", () => {
    for (const file of featureFiles) {
      if (/-page\.tsx$/.test(file)) continue;
      const target = file.replace(/\.(ts|tsx)$/, "");
      const users = allSource.filter((f) => f !== file && importsOf(f).includes(target));
      expect(users.length, `${file} is not imported anywhere`).toBeGreaterThanOrEqual(1);
    }
  });

  it("does not leave the moved sections in components/sections", () => {
    for (const gone of [
      "HomeServices",
      "HomePackage",
      "SkillsMarquee",
      "WorkGrid",
      "ContactSection",
      "PackageLanding",
      "PageHero",
      "ServiceGrid",
      "Process",
      "ProcessSteps",
    ]) {
      expect(existsSync(join(SRC, "components/sections", `${gone}.tsx`)), gone).toBe(false);
    }
  });

  it("marks only the sections that need the browser as client components", () => {
    const client = featureFiles.filter((f) => read(join(SRC, f)).startsWith('"use client"')).sort();
    expect(client).toEqual([
      "features/contact/contact-section/ContactSection.tsx",
      "features/home/stats/SkillsMarquee.tsx",
      "features/home/work/WorkGrid.tsx",
      "features/services/grid/ServiceGrid.tsx",
    ]);
  });

  it("keeps the styles of a section in Tailwind classes; what Tailwind cannot say is a file in src/styles/components, and a feature has no CSS file", () => {
    expect(featureFiles.filter((f) => f.endsWith(".css"))).toEqual([]);
    for (const name of ["home-hero", "home-page", "home-services", "skills-marquee", "service-grid"]) {
      const css = read(join(SRC, `styles/components/${name}.css`));
      // Colours come from the theme tokens, not from the palette swatches.
      expect(css, name).not.toMatch(/var\(--(sage|forest|ink|lime|night|cream)-\d+\)/);
    }
  });

  it("leaves no global class of a section in globals.css (a section is Tailwind classes, or a file in src/styles/components)", () => {
    const globals = read(join(SRC, "app/globals.css"));
    for (const name of [
      "hero-", "skills-marquee", "home-service", "service-detail-", "service-cta-row", "service-audience", "service-chip", "service-icon-tile",
      "work-tag", "accent-text", "name-gradient", "home-section", "home-package-band", "home-proof-atmosphere", "home-stats-section",
      "process-journey-number", "ambient-host", "ambient-grid-host", "cta-band-button", "page-hero-actions", "page-hero-content",
      "portfolio-", "contact-", "faq-item", "btn-arrow",
    ]) {
      expect(globals, name).not.toContain(`.${name}`);
    }
    // The shared rules are in src/styles, one file for each job (see styles.test.ts): the title size, the text reveal and the
    // title settle, and the four small interaction utilities.
    expect(read(join(SRC, "styles/typography.css"))).toContain("@utility page-hero-title");
    for (const name of ["text-reveal", "animate-title-settle"]) expect(read(join(SRC, "styles/animations.css")), name).toContain(`@utility ${name} {`);
    for (const name of ["hover-lift", "link-arrow", "chip", "pill"]) expect(read(join(SRC, "styles/interactions.css")), name).toContain(`@utility ${name} {`);
  });
});
