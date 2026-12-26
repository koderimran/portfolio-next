import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");
const all = (dir: string) => (readdirSync(join(ROOT, dir), { recursive: true }) as string[]).map((f) => `${dir}/${f}`);
const COMPONENT_CSS = [
  "ambient", "button", "contact-section", "cta-band", "faq", "footer", "header", "home-hero", "home-page", "home-services",
  "portfolio-works", "process", "reveal", "reviews", "service-card", "service-detail-hero", "service-grid", "skills-marquee",
  "status-page", "step-number", "work-grid",
];
/** Classes that mean a state or a theme, not a component: a component file may read them, none defines them. */
const STATE = new Set(["dark", "js", "is-visible", "text-reveal", "text-muted-foreground"]);
const cssOf = (name: string) => read(`src/styles/components/${name}.css`).replace(/\/\*[\s\S]*?\*\//g, "");

describe("Components in Tailwind", () => {
  it("has no .module.css file: the CSS that utilities can't write is one file per component in src/styles/components, listed by components.css", () => {
    expect(all("src").filter((f) => f.endsWith(".module.css"))).toEqual([]);
    expect(readdirSync(join(ROOT, "src/styles/components")).sort()).toEqual(COMPONENT_CSS.map((n) => `${n}.css`).sort());
    const index = read("src/styles/components.css");
    const imports = [...index.matchAll(/^@import "\.\/components\/([\w-]+)\.css";/gm)].map((m) => m[1]);
    expect([...imports].sort()).toEqual([...COMPONENT_CSS].sort());
    // The order matters where two files can meet on one element: the base transition of Reveal has no specificity, and the
    // Book a call pill in the header adjusts the Button.
    expect(imports[0]).toBe("reveal");
    expect(imports.indexOf("button")).toBeLessThan(imports.indexOf("header"));
    expect(read("src/app/globals.css")).toContain('@import "../styles/components.css";');
    // A component does not import CSS: the one stylesheet is imported by the layout.
    for (const file of all("src").filter((f) => /\.tsx?$/.test(f) && !f.startsWith("src/test/") && f !== "src/app/layout.tsx")) {
      expect(read(file), file).not.toMatch(/import (?:\w+ from )?"[^"]*\.css"/);
    }
  });

  it("starts every class and keyframe of a component file with the name of the file, and every class is used by a component", () => {
    const sources = all("src").filter((f) => /\.tsx$/.test(f) && !f.startsWith("src/test/")).map((f) => read(f)).join("\n");
    for (const name of COMPONENT_CSS) {
      const css = cssOf(name);
      const classes = [...new Set([...css.matchAll(/(?<![\w-])\.([A-Za-z_][\w-]*)/g)].map((m) => m[1]))].filter((c) => !STATE.has(c));
      expect(classes.length, name).toBeGreaterThan(0);
      for (const cls of classes) {
        expect(cls.startsWith(name), `${name}.css: .${cls}`).toBe(true);
        // `ambient-${variant}` builds two of them (proof and package).
        if (cls === "ambient-proof" || cls === "ambient-package") continue;
        expect(sources, `.${cls} is not used by any component`).toContain(cls);
      }
      for (const [, keyframe] of css.matchAll(/@keyframes\s+([\w-]+)/g)) expect(keyframe.startsWith(name), `${name}.css: @keyframes ${keyframe}`).toBe(true);
    }
    expect(read("src/components/ui/Ambient.tsx")).toContain("`ambient-${variant}`");
  });

  it("keeps hover, focus, open and transition classes out of the tsx: they are in a CSS file, and the tsx names a class", () => {
    const banned = /(^|[\s"'`])(?:[\w\-\[\]=\/]*:)*(?:(?:hover|focus|focus-visible|focus-within|active|group-hover(?:\/\w+)?|group-focus(?:\/\w+)?|group-open|not-group-open|motion-safe|motion-reduce):\S+|transition(?:-\S+)?|(?:duration|ease|delay)-\S+|motion-(?:fast|base|out|slow))(?=[\s"'`]|$)/;
    for (const file of all("src").filter((f) => /\.tsx$/.test(f) && !f.startsWith("src/test/"))) {
      const strings = read(file).replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "").match(/"[^"\n]*"|`[^`]*`/g) ?? [];
      for (const string of strings) expect(string, file).not.toMatch(banned);
    }
  });

  it("writes colours with the theme tokens: no palette swatch (--lime-300, ...) in a component or its CSS file", () => {
    const files = [...all("src/components").filter((f) => /\.tsx$/.test(f)), ...all("src/styles/components")];
    for (const file of files) {
      expect(read(file), file).not.toMatch(/var\(--(sage|forest|ink|lime|night|cream)-\d+\)/);
      // The palette steps have a Tailwind colour only through a role, so `bg-lime-100` would be Tailwind's own lime.
      expect(read(file), file).not.toMatch(/\b(bg|text|border|from|to|via)-(lime|sage|forest|night|cream)-\d+/);
    }
  });

  it("leaves the old global classes of the converted components out of globals.css", () => {
    const globals = read("src/app/globals.css");
    const gone = [
      "faq-numbered", "section-intro", "process-showcase", "process-service-tab", "process-step-title", "testimonial-marquee",
      "review-avatar", "review-stars", "accent-text-soft", "site-header", "nav-link", "menu-item", "theme-toggle", "theme-icon",
      "brand-logo", "header-book-call", "hero-audit-icon", "footer-brand", "footer-link", "footer-row", "footer-icon",
      "ambient-glow", "bundle-float", "ambient-host", "ambient-grid-host", "process-journey-number", "service-icon-tile",
    ];
    for (const name of gone) expect(globals, name).not.toContain(`.${name}`);
    // The host of an ambient layer is plain Tailwind (`relative isolate overflow-hidden`), not a global class.
  });

  it("sets the hidden state of Reveal only under `.js`, and stops it with reduced motion", () => {
    const css = read("src/styles/components/reveal.css");
    expect(css).toContain(".js .reveal:not(.is-visible)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    // The marker classes stay on the element: the text reveal in styles/animations.css reads them.
    expect(read("src/components/ui/Reveal.tsx")).toMatch(/cn\("reveal", visible && "is-visible", className\)/);
  });

  it("gives the Header a named navigation, a menu button that points at its menu, and Escape to close the menu", () => {
    const header = read("src/components/layout/Header.tsx");
    expect(header).toContain("aria-controls={MENU_ID}");
    expect(header).toContain("id={MENU_ID}");
    expect(header.match(/aria-label=\{HEADER\.navLabel\}/g)?.length).toBe(2);
    expect(header).toContain('event.key === "Escape"');
    expect(read("src/data/shared/common.ts")).toContain('navLabel: "Main"');
  });
});
