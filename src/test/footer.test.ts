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
    expect(footer).toContain("{SITE.brand}");
    expect(footer).toMatch(/<p className="footer-brand">\s*<span>\{SITE\.brand\}<\/span>/);
    // The name comes first, before the text, the links and the bottom bar.
    expect(footer.indexOf("footer-brand")).toBeLessThan(footer.indexOf("SITE.role"));
    expect(footer.indexOf("SITE.role")).toBeLessThan(footer.indexOf("SERVICES.map"));
    expect(footer.indexOf("SERVICES.map")).toBeLessThan(footer.indexOf("All rights reserved"));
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
    const text = css.slice(css.indexOf(".footer-brand > span {"), css.indexOf("/* FAQ smooth open/close */"));

    expect(block).toContain("container-type: inline-size");
    expect(text).toContain("100cqw / var(--fb-ratio)");
    // The optical size is pinned, so the width ratio does not change with the font size.
    expect(text).toContain("font-optical-sizing: none");
    expect(text).toContain('"opsz" 96');
  });

  it("colours the name with one gradient from the bottom of the letters to the top, dissolving into the background", () => {
    const text = css.slice(css.indexOf(".footer-brand > span {"), css.indexOf("/* FAQ smooth open/close */"));
    const block = css.slice(css.indexOf(".footer-brand {"), css.indexOf("}", css.indexOf(".footer-brand {")));
    const dark = css.slice(css.indexOf(":root.dark .footer-brand {"), css.indexOf("}", css.indexOf(":root.dark .footer-brand {")));

    expect(text).toContain("linear-gradient(to top, var(--fb-bottom) 0%, var(--fb-mid)");
    expect(text).toContain("background-clip: text");
    // The top stop has a low alpha in both themes, so the letters melt into whatever is behind them.
    expect(block).toMatch(/--fb-top: oklch\([^)]*\/ 0\.\d+\)/);
    expect(dark).toMatch(/--fb-top: oklch\([^)]*\/ 0\.\d+\)/);
    // The name stands still: no horizontal drift any more.
    expect(css).not.toContain("footer-brand-flow");
  });

  it("nudges only the plain footer links on hover, not the pills or the button", () => {
    expect(css).toContain("footer .footer-link:hover");
    expect(footer).toContain("footer-link");
    expect(footer).not.toMatch(/rounded-full[^"]*footer-link/);
  });
});
