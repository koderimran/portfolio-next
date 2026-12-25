import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");
const all = (dir: string) => (readdirSync(join(ROOT, dir), { recursive: true }) as string[]).map((f) => `${dir}/${f}`);
const modules = all("src/components").filter((f) => f.endsWith(".module.css"));

describe("Components in Tailwind", () => {
  it("has a CSS module only where utilities can't write the CSS: Header, Footer, CtaBand, Reviews, Ambient, Reveal, the filled Button, the service card and the step number", () => {
    expect(modules.map((f) => f.split("/").pop()).sort()).toEqual(
      ["Ambient.module.css", "CtaBand.module.css", "Footer.module.css", "Header.module.css", "Reveal.module.css", "Reviews.module.css", "ServiceCard.module.css", "StepNumber.module.css", "button.module.css"],
    );
  });

  it("keeps each module beside the one component that imports it, and every `styles.x` it uses exists in the module", () => {
    for (const file of modules) {
      const component = file.replace(/\.module\.css$/, ".tsx");
      expect(existsSync(join(ROOT, component)), component).toBe(true);
      const source = read(component);
      expect(source, component).toContain(`from "./${file.split("/").pop()}"`);
      const css = read(file);
      for (const [, name] of source.matchAll(/styles\.(\w+)/g)) {
        expect(css, `${component}: styles.${name}`).toMatch(new RegExp(`\\.${name}\\b`));
      }
      // The folder is where the component is: nothing else imports the module.
      for (const other of all("src").filter((f) => /\.tsx?$/.test(f) && f !== component && !f.startsWith("src/test/"))) {
        expect(read(other), other).not.toContain(file.split("/").pop()!);
      }
      expect(dirname(component)).toBe(dirname(file));
    }
  });

  it("writes colours with the theme tokens: no palette swatch (--lime-300, ...) in a component or its module", () => {
    const files = all("src/components").filter((f) => /\.(tsx|css)$/.test(f));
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
    const css = read("src/components/ui/Reveal.module.css");
    expect(css).toContain(":global(.js) .reveal:not(:global(.is-visible))");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    // The marker classes stay on the element: the text reveal in styles/animations.css reads them.
    expect(read("src/components/ui/Reveal.tsx")).toMatch(/cn\("reveal", styles\.reveal, visible && "is-visible", className\)/);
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
