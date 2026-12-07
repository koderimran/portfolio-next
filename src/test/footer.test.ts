import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

describe("Footer", () => {
  const chrome = read("src/components/SiteChrome.tsx");
  const footer = chrome.slice(chrome.indexOf("export function Footer"));
  const css = read("src/app/globals.css");

  it("keeps the links search engines and visitors rely on", () => {
    expect(footer).toContain('href={`/services/${service.slug}`}');
    expect(footer).toContain("BUNDLE.path");
    expect(footer).toContain("SERVICES.map");
    expect(footer).toContain("SITE.socials");
  });

  it("opens with the brand name from SITE.brand, set as one full-width line", () => {
    // The name is split into its words in BrandWords (above Footer), which reads SITE.brand.
    expect(chrome).toContain('SITE.brand.split(" ")');
    expect(footer).toMatch(/<p className="footer-brand">\s*<span className="fb-fill"><BrandWords \/><\/span>/);
    // The name comes first, before the text, the links and the bottom bar.
    expect(footer.indexOf("footer-brand")).toBeLessThan(footer.indexOf("SITE.role"));
    expect(footer.indexOf("SITE.role")).toBeLessThan(footer.indexOf("SERVICES.map"));
    expect(footer.indexOf("SERVICES.map")).toBeLessThan(footer.indexOf("All rights reserved"));
  });

  it("splits the name into its words with a real space between them, so it still reads as one name", () => {
    const words = chrome.slice(chrome.indexOf("function BrandWords"), chrome.indexOf("export function Footer"));
    expect(words).toContain('className="fb-a"');
    expect(words).toContain('className="fb-b"');
    expect(words).toContain('{" "}');
  });

  it("has two link columns, Services and Contact, and no Pages column", () => {
    expect(footer).toContain(">Services</p>");
    expect(footer).toContain(">Contact</p>");
    expect(footer).not.toContain(">Pages</p>");
    expect(footer).not.toContain("FOOTER_PAGES");
  });

  it("draws both hairlines (above the link columns and above the copyright line) across the full width, not inside the container", () => {
    expect(footer.match(/<div className="[^"]*\bborder-t\b[^"]*">\s*<div className="container-page">/g)?.length).toBe(2);
    // No hairline is set on an element that is itself inside the narrow container.
    expect(footer).not.toMatch(/(nav|<div className="[^"]*max-w-[^"]*)[^>]*border-t/);
  });

  it("sizes the name from its own width, so it runs edge to edge at every width", () => {
    const start = css.indexOf(".footer-brand {");
    const block = css.slice(start, css.indexOf("}", start));
    const text = css.slice(css.indexOf(".footer-brand > .fb-fill {"), css.indexOf("/* FAQ smooth open/close */"));

    expect(block).toContain("container-type: inline-size");
    expect(block).toContain("--fb-size: calc(100cqw / var(--fb-ratio))");
    expect(text).toContain("font-size: var(--fb-size)");
    // The optical size is pinned, so the width ratio does not change with the font size.
    expect(text).toContain("font-optical-sizing: none");
    expect(text).toContain('"opsz" 96');
  });

  it("sets the first word in ink and the rest in the logo's lime, each with one gradient from the bottom of the letters to the top", () => {
    const text = css.slice(css.indexOf(".footer-brand > .fb-fill {"), css.indexOf("/* FAQ smooth open/close */"));
    const block = css.slice(css.indexOf(".footer-brand {"), css.indexOf("}", css.indexOf(".footer-brand {")));
    const dark = css.slice(css.indexOf(":root.dark .footer-brand {"), css.indexOf("}", css.indexOf(":root.dark .footer-brand {")));

    expect(text).toContain("linear-gradient(to top, var(--fb-a-bottom) 0%, var(--fb-a-mid)");
    expect(text).toContain("linear-gradient(to top, var(--fb-b-bottom) 0%, var(--fb-b-mid)");
    expect(text).toContain("background-clip: text");
    // The top stops have a low alpha in both themes, so the letters melt into whatever is behind them.
    for (const part of [block, dark]) {
      expect(part).toMatch(/--fb-a-top: oklch\([^)]*\/ 0\.\d+\)/);
      expect(part).toMatch(/--fb-b-top: oklch\([^)]*\/ 0\.\d+\)/);
    }
    // The name stands still, and it is not outlined (the variable font's overlapping contours show through a stroke).
    expect(css).not.toContain("footer-brand-flow");
    expect(css).not.toMatch(/-webkit-text-stroke(-color)?\s*:/);
  });

  it("keeps the last letter of each word whole: the word boxes are padded past the negative tracking", () => {
    const words = css.slice(css.indexOf(".footer-brand .fb-a,\n.footer-brand .fb-b {"));
    expect(words).toContain("padding-right: 0.06em");
    expect(words).toContain("margin-right: -0.06em");
  });

  it("draws a ruler under the name that is hidden from assistive technology", () => {
    expect(footer).toContain('<span className="fb-axis" aria-hidden="true" />');
    expect(css).toContain(".footer-brand > .fb-axis {");
  });

  it("nudges only the plain footer links on hover, not the pills or the button", () => {
    expect(css).toContain("footer .footer-link:hover");
    expect(footer).toContain("footer-link");
    expect(footer).not.toMatch(/rounded-full[^"]*footer-link/);
  });
});
