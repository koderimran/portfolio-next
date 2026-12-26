import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

describe("Footer", () => {
  const chrome = read("src/components/layout/Footer.tsx");
  const footer = chrome.slice(chrome.indexOf("export function Footer"));
  // The brand name's colours, gradient text and ruler are in components/footer.css.
  const css = read("src/styles/components/footer.css");
  // ...and its colours, one set per theme, are tokens in theme.css.
  const theme = read("src/styles/theme.css");
  const globals = read("src/app/globals.css");

  it("keeps the links search engines and visitors rely on", () => {
    expect(footer).toContain('href={`/services/${service.slug}`}');
    expect(footer).toContain("BUNDLE.path");
    expect(footer).toContain("SERVICES.map");
    expect(footer).toContain("SOCIALS.map");
  });

  it("opens with the brand name from SITE.brand, set as one full-width line", () => {
    // The name is split into its words in BrandWords (above Footer), which reads SITE.brand.
    expect(chrome).toContain('SITE.brand.split(" ")');
    expect(footer).toMatch(/<p className="footer-brand @container[^"]*">\s*<span className="footer-fill [^"]*">\s*<BrandWords \/>/);
    // The name comes first, before the text, the links and the bottom bar.
    expect(footer.indexOf("footer-brand")).toBeLessThan(footer.indexOf("SITE.role"));
    expect(footer.indexOf("SITE.role")).toBeLessThan(footer.indexOf("SERVICES.map"));
    expect(footer.indexOf("SERVICES.map")).toBeLessThan(footer.indexOf("FOOTER.rights"));
  });

  it("splits the name into its words with a real space between them, so it still reads as one name", () => {
    const words = chrome.slice(chrome.indexOf("function BrandWords"), chrome.indexOf("export function Footer"));
    expect(words).toContain('className="footer-first-word"');
    expect(words).toContain('className="footer-rest-words"');
    expect(words).toContain('{" "}');
  });

  it("has three link columns in the order Contact, Services, Social, and no Pages column", () => {
    const contact = footer.indexOf(">{FOOTER.contact}</p>");
    const services = footer.indexOf(">{FOOTER.services}</p>");
    const social = footer.indexOf(">{FOOTER.social}</p>");
    expect(contact).toBeGreaterThan(-1);
    expect(contact).toBeLessThan(services);
    expect(services).toBeLessThan(social);
    expect(footer).not.toContain(">Pages</p>");
    expect(footer).not.toContain("FOOTER_PAGES");
  });

  it("puts the social links in the bottom columns only (no pills in the intro), each with an icon", () => {
    expect(footer.match(/SOCIALS\.map/g)?.length).toBe(1);
    expect(footer.indexOf("SOCIALS.map")).toBeGreaterThan(footer.indexOf(">{FOOTER.social}</p>"));
    expect(footer).toContain("<SocialIcon label={s.label} />");
    expect(footer).not.toContain("rounded-full");
    // Every network in SOCIALS (src/config/social.ts) has its own mark, so none falls back to the globe.
    const marks = chrome.slice(chrome.indexOf("const SOCIAL_MARKS"), chrome.indexOf("function SocialIcon"));
    for (const label of ["LinkedIn", "Facebook", "Instagram", "X"]) expect(marks).toContain(`${label}:`);
  });

  it("puts an icon in front of the email, the phone and the location", () => {
    expect(footer).toContain("<Mail className={ICON}");
    expect(footer).toContain("<Phone className={ICON}");
    expect(footer).toContain("<MapPin className={ICON}");
    // The icons are decoration: the text beside them carries the meaning. They take the emphasis colour (a theme token).
    expect(footer.match(/\{ICON\}[^>]*aria-hidden="true"/g)?.length).toBe(3);
    expect(chrome).toContain('const ICON = "size-4 flex-none text-emphasis"');
  });

  it("draws both hairlines (above the link columns and above the copyright line) across the full width, not inside the container", () => {
    expect(footer.match(/<div className="[^"]*\bborder-t\b[^"]*">\s*<div className="container-page">/g)?.length).toBe(2);
    // No hairline is set on an element that is itself inside the narrow container.
    expect(footer).not.toMatch(/(nav|<div className="[^"]*max-w-[^"]*)[^>]*border-t/);
  });

  it("sizes the name from its own width, so it runs edge to edge at every width", () => {
    const block = css.slice(css.indexOf(".footer-brand {"), css.indexOf("}", css.indexOf(".footer-brand {")));
    const fill = css.slice(css.indexOf(".footer-fill {"), css.indexOf("}", css.indexOf(".footer-fill {")));

    // The box is a size container (`@container`), and the font size is a share of its width.
    expect(footer).toContain("@container");
    expect(block).toContain("--fb-size: calc(100cqw / var(--fb-ratio))");
    expect(footer).toContain("text-(length:--fb-size)");
    // The optical size is pinned, so the width ratio does not change with the font size.
    expect(fill).toContain("font-optical-sizing: none");
    expect(fill).toContain('"opsz" 96');
  });

  it("sets the first word in ink and the rest in the logo's lime, each with one gradient from the bottom of the letters to the top", () => {
    const light = theme.slice(theme.indexOf(":root {"), theme.indexOf(":root.dark {"));
    const dark = theme.slice(theme.indexOf(":root.dark {"), theme.indexOf("@media (min-width: 1024px)"));

    expect(css).toContain("linear-gradient(to top, var(--fb-a-bottom) 0%, var(--fb-a-mid)");
    expect(css).toContain("linear-gradient(to top, var(--fb-b-bottom) 0%, var(--fb-b-mid)");
    expect(css).toContain("background-clip: text");
    // The top stops have a low alpha in both themes, so the letters melt into whatever is behind them.
    for (const part of [light, dark]) {
      expect(part).toMatch(/--fb-a-top: oklch\(from var\(--[a-z0-9-]+\) l c h \/ 0\.\d+\)/);
      expect(part).toMatch(/--fb-b-top: oklch\(from var\(--[a-z0-9-]+\) l c h \/ 0\.\d+\)/);
    }
    // The module itself has no colour of its own: it only reads the tokens.
    expect(css).not.toMatch(/--fb-[ab]-(bottom|mid|top):/);
    // The name stands still, and it is not outlined (the variable font's overlapping contours show through a stroke).
    expect(css).not.toContain("footer-brand-flow");
    expect(css).not.toMatch(/-webkit-text-stroke(-color)?\s*:/);
    expect(globals).not.toMatch(/-webkit-text-stroke(-color)?\s*:/);
  });

  it("keeps the last letter of each word whole: the word boxes are padded past the negative tracking", () => {
    const words = css.slice(css.indexOf(".footer-first-word,\n.footer-rest-words {"));
    expect(words).toContain("padding-right: 0.06em");
    expect(words).toContain("margin-right: -0.06em");
  });

  it("draws a ruler under the name that is hidden from assistive technology", () => {
    expect(footer).toMatch(/<span className="footer-axis [^"]*" aria-hidden="true" \/>/);
    expect(css).toContain(".footer-axis {");
  });

  it("nudges only the footer links on hover, not the button", () => {
    expect(chrome).toContain("footer-link");
    expect(css).toMatch(/\.footer-link \{\s*@apply [^;]*hover:pl-\[4px\]/);
    expect(footer).toContain("LINK");
    expect(footer).not.toMatch(/Back to top[\s\S]{0,40}LINK/);
    expect(footer).not.toMatch(/LINK[^>]*>\s*Back to top/);
  });

  it("leaves nothing of the old global footer CSS behind", () => {
    expect(globals).not.toMatch(/\.footer-(brand|link|row|icon)|\.fb-|^footer a/m);
  });
});
