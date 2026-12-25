import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

describe("Closing call-to-action band", () => {
  const band = read("src/components/sections/CtaBand.tsx");
  // The card, its colours per theme, the signal rings and the halo are in components/cta-band.css.
  const css = read("src/styles/components/cta-band.css");
  // The colours of the card, one set per theme, are tokens in theme.css.
  const theme = read("src/styles/theme.css");
  const themeRule = (selector: string) => theme.slice(theme.indexOf(selector), theme.indexOf("\n}", theme.indexOf(selector)));
  const globals = read("src/app/globals.css");

  it("keeps its wording and one primary button", () => {
    // The wording lives in CTA_BAND (src/data/shared/common.ts), the markup in the component.
    const data = read("src/data/shared/common.ts");
    expect(data).toContain("Free 30-Minute Audit");
    expect(data).toContain('href: "/contact"');
    expect(band).toContain("CTA_BAND.strong");
    expect(band).toContain("href={CTA_BAND.href}");
    // `primary` is the one main call to action (the Button's own variants are in button.test.ts).
    expect(band.match(/<Button\b/g)?.length).toBe(1);
    expect(band.match(/variant="primary"/g)?.length).toBe(1);
  });

  it("takes its colours from the --cta-* variables of the card, not from fixed classes, so each theme can style it", () => {
    expect(band).toContain('"cta-band relative');
    expect(band).toContain("text-(--cta-muted)");
    expect(band).not.toContain("0.235_0.035_155");
    expect(band).not.toContain("cta-band-button");
  });

  it("is a light card in the light theme and the deep green card only in the dark theme", () => {
    const light = themeRule(":root {");
    const dark = themeRule(":root.dark {");

    // The module only reads the tokens, so it is the same card in both themes: the theme decides what the tokens are.
    expect(css).toContain("background: var(--cta-background);");
    expect(css).toContain("border: 1px solid var(--cta-border);");
    expect(css).toContain("box-shadow: var(--cta-shadow);");
    expect(css).not.toContain(".dark");
    // Light: a card-colour gradient (var(--card)) with the lime and sky glows. Dark: the deep green card.
    expect(light).toMatch(/--cta-background:[^;]*var\(--card\)/);
    expect(/--cta-background:([^;]*);/.exec(light)?.[1]).not.toContain("--deep");
    expect(dark).toContain("--cta-background: var(--deep-background);");
    expect(dark).toContain("--cta-border: var(--deep-border);");
    expect(dark).toContain("--cta-shadow: var(--deep-shadow);");
    expect(theme).toMatch(/--deep-bg: var\(--night-24b?\);/);
  });

  it("is split into the heading and the offer, and the one button is the origin of the signal rings", () => {
    // The hairline between the two halves is the offer's ::before, vertical from 1024px.
    expect(band).toContain("lg:before:w-px");
    expect(band).toMatch(/lg:grid-cols-\[/);
    // The button sits inside .signal, which draws the rings (::before) and the halo (::after).
    expect(band).toMatch(/<div className="cta-band-signal [^"]*">\s*<Button href=\{CTA_BAND\.href\} variant="primary" size="lg"/);
    expect(css).toContain(".cta-band-signal::before {");
    expect(css).toContain("repeating-radial-gradient(circle");
    expect(css).toContain("animation: cta-band-halo");
  });

  it("keeps the button label on one line when the offer sits beside it, and stops the halo with reduced motion", () => {
    expect(band).toContain("md:shrink-0");
    const reduced = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)", css.indexOf(".cta-band-signal::after")));
    expect(reduced).toContain(".cta-band-signal::after { animation: none; }");
  });

  it("leaves nothing of the old global CSS behind (only .cta-band-button, which the package page uses, stays)", () => {
    expect(globals).not.toMatch(/\.cta-band(?!-button)/);
    expect(globals).not.toContain(".cta-signal");
    expect(globals).not.toContain("@keyframes cta-halo");
  });

  it("no longer has the light bar that swept across the card", () => {
    expect(band).not.toContain("cta-sweep");
    expect(globals).not.toContain("amb-sweep");
  });
});
