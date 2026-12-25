import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HOME, type MarqueeItem } from "@/data/pages/home";
import { SkillsMarquee } from "@/features/home/stats/SkillsMarquee";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

const items: readonly MarqueeItem[] = HOME.marquee.items;
const tools = items.filter((item): item is Extract<MarqueeItem, { name: string }> => "name" in item);
const figures = items.filter((item): item is Extract<MarqueeItem, { k: string }> => "k" in item);
const MODULE = "src/styles/components/skills-marquee.css";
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
    // The pause button is gone, so its two labels are gone from the data as well.
    expect("pause" in HOME.marquee).toBe(false);
    expect("play" in HOME.marquee).toBe(false);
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
    // The strip is src/features/home/stats/StatsStrip.tsx, rendered by the home page.
    const page = read("src/features/home/stats/StatsStrip.tsx");

    expect(read("src/features/home/home-page.tsx")).toContain("<StatsStrip />");
    expect(page).toContain("<SkillsMarquee");
    expect(page).toContain("HOME.marquee.items");
    expect(page).not.toContain("HOME.marquee.pause");
    expect(page).not.toContain("HOME.marquee.play");
    expect(page).not.toContain("HOME.stats");
    expect(page).not.toContain("HOME.skills");
    expect("stats" in HOME).toBe(false);
    expect("skills" in HOME).toBe(false);
  });

  it("sends the server one still copy: every word, figure and picture once, nothing hidden from screen readers, no button and no edge layers", () => {
    const html = renderToStaticMarkup(
      <SkillsMarquee
        items={[{ k: "9+", v: "Things done", icon: "projects" }, { name: "Alpha", icon: "analytics" }, { name: "Beta", icon: "tags" }]}
        label="Tools"
      />,
    );

    expect(html).toContain('data-mode="server"');
    expect(html).toContain('aria-label="Tools"');
    expect(html.match(/<li /g)?.length).toBe(3);
    expect(html.match(/<svg /g)?.length).toBe(3);
    expect(html).toMatch(/<span class="[^"]*figure[^"]*">9\+<\/span>/);
    expect(html).toContain("9+");
    expect(html).toContain("Things done");
    expect(html).not.toMatch(/edge|wrap/);
    expect(html).not.toMatch(/<li [^>]*aria-hidden/);
    expect(html).not.toContain("<button");
  });

  it("draws a picture for every item of the real data (a key without a picture would leave a hole)", () => {
    const html = renderToStaticMarkup(<SkillsMarquee items={items} label={HOME.marquee.label} />);

    expect(html.match(/<li /g)?.length).toBe(items.length);
    expect(html.match(/<li [^>]*>\s*<span class="[^"]*icon[^"]*"><svg /g)?.length).toBe(items.length);
  });

  it("uses the site's own line icons, not the brands' logos", () => {
    const source = read("src/features/home/stats/SkillsMarquee.tsx");

    expect(source).toContain('from "lucide-react"');
    expect(source).toContain("Record<MarqueeIcon, LucideIcon>");
    expect(source).toContain('aria-hidden="true"');
  });

  it("is a client component that only moves the row: every word keeps the same size and sharpness", () => {
    const source = read("src/features/home/stats/SkillsMarquee.tsx");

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
    const source = read("src/features/home/stats/SkillsMarquee.tsx");
    const speed = Number(/const SPEED = (\d+);/.exec(source)?.[1]);

    expect(speed).toBeGreaterThan(0);
    expect(speed).toBeLessThanOrEqual(40);
  });

  it("sets the text small, and the icon tile and gap in em so the lockup scales with it", () => {
    const css = read(MODULE);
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

  it("runs the full width of its container, sharp to the very ends: no blur, no fade, no edge layers", () => {
    const css = read(MODULE);
    const source = read("src/features/home/stats/SkillsMarquee.tsx");
    const window = css.slice(css.indexOf(".skills-marquee {"), css.indexOf(".skills-marquee-track {"));

    // The 10% blur and the fade are gone (the owner asked for them to be removed): the row is just cut off by its container.
    expect(css).not.toContain("--marquee-edge");
    expect(css).not.toContain(".edge");
    expect(css).not.toContain(".wrap");
    expect(window).not.toContain("mask");
    expect(window).not.toContain("backdrop-filter");
    expect(window).toContain("overflow: hidden");
    expect(source).not.toContain("skills-marquee-edge");
    expect(source).not.toContain("<span />");
    // The first word starts in line with the page content, in the server layout and after every loop.
    expect(block(css, ".skills-marquee-track {")).toContain("margin: 0 0 0 max(var(--page-gutter), calc((100% - var(--page-max)) / 2 + var(--page-gutter)))");
  });

  it("has the same generous air above and below the row, and no fixed height", () => {
    const css = read(MODULE);
    const window = block(css, ".skills-marquee {");

    // The owner asked for more padding above and below the stats strip (it was a fixed 76px to 88px, about 23px of air a side).
    expect(window).toContain("--marquee-pad: clamp(2rem, 3.6vw, 2.75rem)");
    expect(window).toContain("padding-block: var(--marquee-pad)");
    expect(window).not.toMatch(/^\s*height:/m);
    // The still list (reduced motion) keeps the same air: it sets no padding of its own.
    expect(block(css, '.skills-marquee[data-mode="static"] {')).not.toContain("padding");
  });

  it("eases to a stop and back instead of jumping, and can be dragged and flung with a mouse or a finger", () => {
    const source = read("src/features/home/stats/SkillsMarquee.tsx");
    const css = read(MODULE);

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

  it("has no pause button any more, but still stops while the mouse is over the row", () => {
    const source = read("src/features/home/stats/SkillsMarquee.tsx");
    const css = read(MODULE);
    const server = renderToStaticMarkup(<SkillsMarquee items={items} label={HOME.marquee.label} />);

    // No button, no labels, no paused state, no styles for one.
    expect(source).not.toContain("<button");
    expect(source).not.toContain("pauseLabel");
    expect(source).not.toContain("playLabel");
    expect(source).not.toContain("pausedRef");
    expect(source).not.toContain("setPaused");
    expect(css).not.toContain("pause");
    expect(server).not.toContain("<button");
    // The mouse over the row stops it (a touch does not: a finger drags instead), and leaving lets it go again.
    expect(source).toContain('e.pointerType === "mouse"');
    expect(source).toContain("hovering = true");
    expect(source).toContain("hovering = false");
    expect(source).toContain("const still = hovering;");
    expect(source).toContain('"pointerenter"');
    expect(source).toContain('"pointerleave"');
  });

  it("stops when it cannot be seen, and cleans up after itself", () => {
    const source = read("src/features/home/stats/SkillsMarquee.tsx");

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
    const source = read("src/features/home/stats/SkillsMarquee.tsx");
    const css = read(MODULE);

    expect(source).toContain("prefers-reduced-motion: reduce");
    expect(source).toContain('"static"');
    expect(source).toContain("aria-hidden={copy > 0 ? true : undefined}");
    expect(css).toContain('.skills-marquee[data-mode="static"]');
    // The marquee has no global CSS left: its styles are in styles/components/skills-marquee.css.
    expect(read("src/app/globals.css")).not.toContain("skills-marquee");
  });
});
