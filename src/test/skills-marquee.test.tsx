import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HOME } from "@/data/pages/home";
import { SkillsMarquee, type MarqueeItem } from "@/components/sections/SkillsMarquee";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

const items: readonly MarqueeItem[] = HOME.marquee.items;
const tools = items.filter((item): item is string => typeof item === "string");
const figures = items.filter((item): item is Exclude<MarqueeItem, string> => typeof item !== "string");

describe("Skills and figures marquee under the hero", () => {
  it("lists each tool and platform once, including the ones the owner named", () => {
    expect(new Set(tools).size).toBe(tools.length);
    for (const name of ["GA4", "Google Tag Manager", "Shopify", "WordPress", "Google Ads", "Facebook Ads", "Meta Pixel", "Meta CAPI", "TikTok Ads"]) {
      expect(tools, name).toContain(name);
    }
    expect(tools.length).toBeGreaterThanOrEqual(8);
    expect(HOME.marquee.label.length).toBeGreaterThan(0);
    expect(HOME.marquee.pause.length).toBeGreaterThan(0);
    expect(HOME.marquee.play.length).toBeGreaterThan(0);
  });

  it("carries the three figures inside the row (no 24/7), and opens on one of them", () => {
    expect(figures.map((f) => f.v)).toEqual(["Projects delivered", "Average client rating", "Hands-on experience"]);
    expect(JSON.stringify(figures)).not.toContain("24/7");
    expect(typeof items[0]).not.toBe("string");
    // The figures are spread out between the tools, never two in a row.
    items.forEach((item, i) => {
      if (typeof item !== "string") expect(typeof items[i + 1]).toBe("string");
    });
  });

  it("is on the home page as the only strip: no separate row of figures any more", () => {
    const page = read("src/app/page.tsx");

    expect(page).toContain("<SkillsMarquee");
    expect(page).toContain("HOME.marquee.items");
    expect(page).toContain("HOME.marquee.pause");
    expect(page).toContain("HOME.marquee.play");
    expect(page).not.toContain("HOME.stats");
    expect(page).not.toContain("HOME.skills");
    expect("stats" in HOME).toBe(false);
    expect("skills" in HOME).toBe(false);
  });

  it("sends the server one still copy, so the HTML has every word and figure once, nothing hidden from screen readers and no button", () => {
    const html = renderToStaticMarkup(
      <SkillsMarquee
        items={[{ k: "9+", v: "Things done" }, "Alpha", "Beta"]}
        label="Tools"
        pauseLabel="Pause"
        playLabel="Play"
      />,
    );

    expect(html).toContain('data-mode="server"');
    expect(html).toContain('aria-label="Tools"');
    expect(html.match(/<li /g)?.length).toBe(3);
    expect(html).toContain("skills-marquee-stat");
    expect(html).toContain("9+");
    expect(html).toContain("Things done");
    expect(html).not.toContain("aria-hidden");
    expect(html).not.toContain("<button");
  });

  it("is a client component that moves the row and sets size, blur and fade from the distance to the middle", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");

    expect(source.startsWith('"use client"')).toBe(true);
    expect(source).toContain("requestAnimationFrame");
    expect(source).toContain("scale(");
    expect(source).toContain("blur(");
    expect(source).toContain("style.opacity");
  });

  it("eases to a stop and back instead of jumping, and can be dragged and flung with a mouse or a finger", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");
    const css = read("src/app/globals.css");

    expect(source).toContain("Math.exp(");
    for (const event of ["pointerdown", "pointermove", "pointerup", "pointercancel", "pointerenter", "pointerleave"]) {
      expect(source, event).toContain(`"${event}"`);
    }
    expect(source).toContain("setPointerCapture");
    expect(source).toContain("MAX_FLING");
    // A finger can still scroll the page up and down; the row only takes the sideways drag.
    expect(css).toContain("touch-action: pan-y");
    expect(css).toContain("cursor: grab");
    expect(css).toContain(".skills-marquee[data-dragging]");
  });

  it("has a real pause button (moving content that starts by itself must be stoppable), only once the row moves", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");
    const css = read("src/app/globals.css");

    expect(source).toContain('type="button"');
    expect(source).toContain("aria-label={paused ? playLabel : pauseLabel}");
    expect(source).toContain('mode === "live" && (');
    expect(css).toContain(".skills-marquee-pause:focus-visible");
  });

  it("stops when it cannot be seen, and cleans up after itself", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");

    expect(source).toContain("IntersectionObserver");
    expect(source).toContain("visibilitychange");
    expect(source).toContain("cancelAnimationFrame");
    expect(source).toContain("disconnect()");
    expect(source).toContain("removeEventListener");
    expect(source).toContain('removeEventListener("pointerdown"');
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
