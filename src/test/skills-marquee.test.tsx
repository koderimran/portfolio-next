import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HOME, type MarqueeItem } from "@/data/pages/home";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

const items: readonly MarqueeItem[] = HOME.marquee.items;
const tools = items.filter((item): item is Extract<MarqueeItem, { name: string }> => "name" in item);
const figures = items.filter((item): item is Extract<MarqueeItem, { k: string }> => "k" in item);
const block = (css: string, selector: string) => css.slice(css.indexOf(selector), css.indexOf("}", css.indexOf(selector)));

describe("Skills and figures marquee under the hero", () => {
  it("lists each tool and platform once, including the ones the owner named", () => {
    const names = tools.map((t) => t.name);

    expect(new Set(names).size).toBe(names.length);
    for (const name of ["GA4", "Google Tag Manager", "Shopify", "WordPress", "Google Ads", "Facebook Ads", "Meta Pixel", "Meta CAPI", "TikTok Ads"]) {
      expect(names, name).toContain(name);
    }
    expect(names.length).toBeGreaterThanOrEqual(8);
    expect(HOME.marquee.label.length).toBeGreaterThan(0);
    expect(HOME.marquee.pause.length).toBeGreaterThan(0);
    expect(HOME.marquee.play.length).toBeGreaterThan(0);
  });

  it("carries the three figures inside the row (no 24/7), and opens on one of them", () => {
    expect(figures.map((f) => f.v)).toEqual(["Projects delivered", "Average client rating", "Hands-on experience"]);
    expect(JSON.stringify(figures)).not.toContain("24/7");
    expect("k" in items[0]).toBe(true);
    // The figures are spread out between the tools, never two in a row.
    items.forEach((item, i) => {
      if ("k" in item) expect("name" in items[i + 1]).toBe(true);
    });
  });

  it("gives every item its own picture, and the tools each a different one", () => {
    items.forEach((item) => expect(item.icon.length).toBeGreaterThan(0));
    const toolIcons = tools.map((t) => t.icon);
    expect(new Set(toolIcons).size).toBe(toolIcons.length);
    expect(new Set(items.map((i) => i.icon)).size).toBe(items.length);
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

  it("sends the server one still copy: every word, figure and picture once, nothing hidden from screen readers and no button", () => {
    const html = renderToStaticMarkup(
      <SkillsMarquee
        items={[{ k: "9+", v: "Things done", icon: "projects" }, { name: "Alpha", icon: "analytics" }, { name: "Beta", icon: "tags" }]}
        label="Tools"
        pauseLabel="Pause"
        playLabel="Play"
      />,
    );

    expect(html).toContain('data-mode="server"');
    expect(html).toContain('aria-label="Tools"');
    expect(html.match(/<li /g)?.length).toBe(3);
    expect(html.match(/<svg /g)?.length).toBe(3);
    expect(html).toContain("skills-marquee-stat");
    expect(html).toContain("9+");
    expect(html).toContain("Things done");
    expect(html).toContain("skills-marquee-edge--start");
    expect(html).toContain("skills-marquee-edge--end");
    expect(html).not.toMatch(/<li [^>]*aria-hidden/);
    expect(html).not.toContain("<button");
  });

  it("draws a picture for every item of the real data (a key without a picture would leave a hole)", () => {
    const html = renderToStaticMarkup(
      <SkillsMarquee items={items} label={HOME.marquee.label} pauseLabel={HOME.marquee.pause} playLabel={HOME.marquee.play} />,
    );

    expect(html.match(/<li /g)?.length).toBe(items.length);
    expect(html.match(/<li [^>]*>\s*<span class="skills-marquee-icon service-icon-tile"><svg /g)?.length).toBe(items.length);
  });

  it("uses the site's own line icons, not the brands' logos", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");

    expect(source).toContain('from "lucide-react"');
    expect(source).toContain("Record<MarqueeIcon, LucideIcon>");
    expect(source).toContain('aria-hidden="true"');
  });

  it("is a client component that only moves the row: every word keeps the same size and sharpness", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");

    expect(source.startsWith('"use client"')).toBe(true);
    expect(source).toContain("requestAnimationFrame");
    expect(source).toContain("translate3d(");
    // No per-word size, blur or fade (the owner asked for one size across the whole row).
    expect(source).not.toContain("scale(");
    expect(source).not.toContain("blur(");
    expect(source).not.toContain("style.opacity");
    expect(source).not.toContain("style.filter");
  });

  it("drifts slowly (the owner asked for a slower row)", () => {
    const source = read("src/components/sections/SkillsMarquee.tsx");
    const speed = Number(/const SPEED = (\d+);/.exec(source)?.[1]);

    expect(speed).toBeGreaterThan(0);
    expect(speed).toBeLessThanOrEqual(40);
  });

  it("sets the text small, and the icon tile and gap in em so the lockup scales with it", () => {
    const css = read("src/app/globals.css");
    const word = block(css, ".skills-marquee-word {");
    const icon = block(css, ".skills-marquee-icon {");

    // The owner asked for a smaller font: at most 1.875rem (30px) on a desktop, no bigger than it was before.
    expect(word).toContain("font-size: clamp(1.25rem, 2.5vw, 1.875rem)");
    expect(word).toMatch(/gap: [\d.]+em/);
    expect(icon).toMatch(/width: [\d.]+em/);
    expect(icon).toMatch(/height: [\d.]+em/);
    expect(block(css, ".skills-marquee-icon svg {")).toMatch(/width: [\d.]+em/);
    expect(css).not.toContain(".skills-marquee-word:nth");
  });

  it("softens only the outer 10% of each side, with a blur that grows steadily towards the edge", () => {
    const css = read("src/app/globals.css");
    const strip = block(css, ".skills-marquee-edge {");

    expect(css).toContain("--marquee-edge: max(10%, 3rem);");
    // Four layers per strip, each stronger and shorter than the one before.
    const radii = [1, 2, 3, 4].map((n) => Number(new RegExp(`\\.skills-marquee-edge > span:nth-child\\(${n}\\) \\{\\s+-webkit-backdrop-filter: blur\\(([\\d.]+)px\\)`).exec(css)?.[1]));
    expect(radii.every((r) => r > 0)).toBe(true);
    expect([...radii].sort((a, b) => a - b)).toEqual(radii);
    expect(radii[3]).toBeLessThanOrEqual(6);
    // The strips themselves must not blur or fade (it would hide the row from the layers inside them).
    expect(strip).not.toContain("backdrop-filter");
    expect(strip).not.toContain("mask");
    expect(strip).toContain("pointer-events: none");
    // The source has the four empty layers in each strip.
    const source = read("src/components/sections/SkillsMarquee.tsx");
    expect(source.match(/<span \/>/g)?.length).toBe(8);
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
    // A window wider than one copy of the row gets more copies, so it never shows a gap.
    expect(source).toContain("setLiveCopies");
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
    const window = css.slice(css.indexOf(".skills-marquee {"), css.indexOf(".skills-marquee-track {"));

    expect(window).toContain("mask-image: linear-gradient(90deg, transparent");
    expect(window).toContain("var(--marquee-edge)");
    expect(window).not.toMatch(/background/);
  });
});
