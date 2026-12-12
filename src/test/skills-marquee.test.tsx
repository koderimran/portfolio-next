import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HOME } from "@/data/pages/home";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

describe("Skills marquee under the hero", () => {
  it("lists each tool and platform once, including the ones the owner named", () => {
    const names = HOME.skills.items;

    expect(new Set(names).size).toBe(names.length);
    for (const name of ["GA4", "Google Tag Manager", "Shopify", "WordPress", "Google Ads", "Facebook Ads", "Meta Pixel", "Meta CAPI", "TikTok Ads"]) {
      expect(names, name).toContain(name);
    }
    expect(names.length).toBeGreaterThanOrEqual(8);
    expect(HOME.skills.label.length).toBeGreaterThan(0);
  });

  it("is on the home page above the figures, and the figures are three in a row without 24/7", () => {
    const page = read("src/app/page.tsx");

    expect(page).toContain("<SkillsMarquee");
    expect(page).toContain("HOME.skills.items");
    expect(page.indexOf("<SkillsMarquee")).toBeLessThan(page.indexOf("HOME.stats.map"));
    expect(page).toContain("grid-cols-3");
    expect(HOME.stats.map((s) => s.v)).toEqual(["Projects delivered", "Average client rating", "Hands-on experience"]);
    expect(JSON.stringify(HOME.stats)).not.toContain("24/7");
  });

  it("sends the server one still copy, so the HTML has every word once and nothing hidden from screen readers", () => {
    const html = renderToStaticMarkup(<SkillsMarquee items={["Alpha", "Beta", "Gamma"]} label="Tools" />);

    expect(html).toContain('data-mode="server"');
    expect(html).toContain('aria-label="Tools"');
    expect(html.match(/<li /g)?.length).toBe(3);
    expect(html).not.toContain("aria-hidden");
  });

  it("is a client component that moves the row and sets size, blur and fade from the distance to the middle", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");

    expect(source.startsWith('"use client"')).toBe(true);
    expect(source).toContain("requestAnimationFrame");
    expect(source).toContain("scale(");
    expect(source).toContain("blur(");
    expect(source).toContain("style.opacity");
  });

  it("stops when it cannot be seen, and cleans up after itself", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");

    expect(source).toContain("IntersectionObserver");
    expect(source).toContain("visibilitychange");
    expect(source).toContain("cancelAnimationFrame");
    expect(source).toContain("disconnect()");
    expect(source).toContain("removeEventListener");
  });

  it("is a still, wrapped list for people who prefer reduced motion, and its repeats are hidden from screen readers", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");
    const css = read("src/app/globals.css");

    expect(source).toContain("prefers-reduced-motion: reduce");
    expect(source).toContain('"static"');
    expect(source).toContain("aria-hidden={copy > 0 ? true : undefined}");
    expect(css).toContain('.skills-marquee[data-mode="static"]');
  });

  it("blends both ends into the background with a mask, not with a colour", () => {
    const css = read("src/app/globals.css");
    const block = css.slice(css.indexOf(".skills-marquee {"), css.indexOf(".skills-marquee-track {"));

    expect(block).toContain("mask-image: linear-gradient(90deg, transparent");
    expect(block).not.toMatch(/background/);
  });
});
