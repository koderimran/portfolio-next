import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

describe("Closing call-to-action band", () => {
  const chrome = read("src/components/SiteChrome.tsx");
  const start = chrome.indexOf("export function CtaBand");
  const band = chrome.slice(start, chrome.indexOf("export function Footer"));
  const css = read("src/app/globals.css");

  it("keeps its wording and one primary button", () => {
    expect(band).toContain("Free 30-Minute Audit");
    expect(band).toContain('href="/contact"');
    expect(band.match(/btn-signal/g)?.length).toBe(1);
  });

  it("takes its colours from .cta-band, not from fixed classes, so each theme can style it", () => {
    expect(band).toContain("cta-band");
    expect(band).not.toContain("0.235_0.035_155");
    expect(band).not.toContain("cta-band-button");
  });

  it("is a light card in the light theme and the deep green card only in the dark theme", () => {
    const base = css.slice(css.indexOf(".cta-band {"), css.indexOf("}", css.indexOf(".cta-band {")));
    const dark = css.slice(css.indexOf(":root.dark .cta-band {"), css.indexOf("}", css.indexOf(":root.dark .cta-band {")));

    expect(base).toContain("var(--card)");
    expect(base).not.toContain("oklch(0.235");
    expect(dark).toContain("oklch(0.235 0.035 155)");
  });
});
