import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");
const FILES = ["token", "theme", "reset", "typography", "layout", "animations", "interactions", "utilities", "components"] as const;
const css = (name: (typeof FILES)[number]) => read(`src/styles/${name}.css`);
/** Every file under `dir` (relative to the project root). */
const walk = (dir: string): string[] =>
  readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));
/** The text between the braces of the first rule that starts with `selector`. */
const rule = (source: string, selector: string) => {
  const start = source.indexOf(selector);
  expect(start, selector).toBeGreaterThanOrEqual(0);
  const open = source.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === "{") depth++;
    if (source[i] === "}" && --depth === 0) return source.slice(open + 1, i);
  }
  throw new Error(`unclosed rule: ${selector}`);
};
// A swatch is a family and a number (`sage-100`, `forest-43`), with a letter when two share one (`sage-98b`), or `white`.
const FAMILIES = "sage|forest|ink|lime|night|cream|red|sky|moss|black|white";
const SWATCH = `(?:(?:${FAMILIES})-\\d+[a-z]?|white)`;
const PALETTE = new RegExp(`--(${SWATCH}):`, "g");
/** The roles every theme has to set (the names behind `bg-background`, `text-muted-foreground`, `var(--rule)`, ...). */
const withForeground = (names: string[]) => names.flatMap((n) => [n, `${n}-foreground`]);
const ROLES = [
  "background", "foreground",
  ...withForeground(["card", "popover", "primary", "secondary", "muted", "accent", "destructive"]),
  // Written as custom property names: Tailwind scans this file too, and a bare word that is also a utility name
  // would add that utility to the built CSS.
  ...["--border", "--rule", "--input", "--ring"].map((name) => name.slice(2)),
  ...withForeground(["ink", "signal"]),
];

describe("Styles folder", () => {
  it("has the nine files and the components folder, and globals.css imports the files in this order right after Tailwind", () => {
    expect(readdirSync(join(ROOT, "src/styles")).sort()).toEqual([...FILES.map((f) => `${f}.css`), "components"].sort());

    const globals = read("src/app/globals.css");
    const imports = [...globals.matchAll(/^@import "([^"]+)"/gm)].map((m) => m[1]);
    expect(imports).toEqual(["tailwindcss", ...FILES.map((f) => `../styles/${f}.css`)]);
    // The imports come before any rule, and the source folder to scan is still set where the file lives.
    expect(globals.indexOf("@source")).toBeGreaterThan(globals.lastIndexOf("@import"));
    expect(globals).toContain('@source "../../src";');
  });

  it("keeps the raw values in token.css: palette, fonts, radius, layout, type, motion and the gutter, and nothing theme-dependent", () => {
    const token = css("token");
    const root = rule(token, ":root {");

    // The palette: lime is the brand colour, and every swatch is a real oklch value.
    const palette = [...root.matchAll(new RegExp(PALETTE.source + "\\s*oklch\\(([^)]+)\\)", "g"))].map((m) => m[1]);
    expect(palette.length).toBeGreaterThanOrEqual(30);
    expect(new Set(palette).size).toBe(palette.length);
    expect(palette.some((n) => n.startsWith("lime-"))).toBe(true);
    for (const name of ["--radius:", "--page-max:", "--frame-max:", "--rule-width:", "--heading-tracking:", "--eyebrow-tracking:", "--dur-fast:", "--dur-base:", "--dur-slow:", "--dur-enter:", "--dur-fade:", "--ease-out:", "--ease-soft:"]) {
      expect(root, name).toContain(name);
    }
    // Fonts and the radius scale are Tailwind theme values.
    const theme = rule(token, "@theme inline");
    expect(theme).toContain('--font-display: "Bricolage Grotesque"');
    expect(theme).toContain('--font-sans: "Manrope"');
    for (const size of ["sm", "md", "lg", "xl", "2xl", "3xl"]) expect(theme, size).toContain(`--radius-${size}:`);
    // The gutter has one value per screen width.
    expect(token).toContain(":root { --page-gutter: 1.25rem; }");
    for (const min of [768, 1200, 1400]) expect(token).toContain(`@media (min-width: ${min}px) { :root { --page-gutter:`);
    expect(token).toContain("@media (width < 768px) { :root { --page-gutter: clamp(1rem, 4.5vw, 1.25rem); } }");
    // The phone rule comes last, so it wins over the base value on a phone.
    expect(token.indexOf("@media (width < 768px)")).toBeGreaterThan(token.indexOf(":root { --page-gutter: 1.25rem; }"));
    // Nothing that changes with the theme is in here.
    expect(token).not.toContain(".dark");
    for (const role of ROLES) expect(root, role).not.toMatch(new RegExp(`--${role}:`));
  });

  it("sets every role in theme.css for the light theme, and the surfaces and text again for the dark theme, from the palette", () => {
    const theme = css("theme");
    const token = css("token");
    const light = rule(theme, ":root {");
    const dark = rule(theme, ":root.dark {");

    expect(theme).toContain("@custom-variant dark (&:is(.dark *));");
    expect(light).toContain("color-scheme: light;");
    expect(dark).toContain("color-scheme: dark;");
    for (const role of ROLES) expect(light, `light ${role}`).toMatch(new RegExp(`--${role}:`));
    // The dark theme sets all of them except the destructive pair, which it keeps from the light theme.
    for (const role of ROLES.filter((r) => !r.startsWith("destructive"))) expect(dark, `dark ${role}`).toMatch(new RegExp(`--${role}:`));
    // Each role becomes a Tailwind colour.
    const colors = rule(theme, "@theme inline");
    // (`rule` is not a Tailwind colour: it is only read as `var(--rule)`.)
    for (const role of ROLES.filter((r) => r !== "rule")) expect(colors, role).toContain(`--color-${role}: var(--${role});`);

    // The core roles are made from the palette, never from a loose colour value.
    for (const [label, block] of [["light", light], ["dark", dark]] as const) {
      for (const role of ROLES) {
        const line = new RegExp(`^  --${role}: (.+);`, "m").exec(block)?.[1];
        if (line === undefined) continue;
        expect(line, `${label} ${role}`).toMatch(/^var\(--/);
        expect(line, `${label} ${role}`).not.toContain("oklch(");
      }
    }
    // Every swatch the themes use exists in token.css, and every swatch in token.css is used by a theme (no dead colours).
    const defined = new Set([...token.matchAll(PALETTE)].map((m) => m[1]));
    const used = new Set([...theme.matchAll(new RegExp(`var\\(--(${SWATCH})\\)`, "g"))].map((m) => m[1]));
    expect([...used].filter((n) => !defined.has(n))).toEqual([]);
    expect([...defined].filter((n) => !used.has(n))).toEqual([]);
    expect(theme).not.toMatch(PALETTE);
  });

  it("keeps every colour number in token.css: the rest of the code uses a swatch name, or a swatch with another opacity", () => {
    const root = rule(css("token"), ":root {");
    // Each swatch is one opaque value, written once.
    const values = [...root.matchAll(new RegExp(PALETTE.source + "\\s*oklch\\(([^)]+)\\)", "g"))].map((m) => m[2].trim().replace(/\s+/g, " "));
    expect(new Set(values).size).toBe(values.length);
    for (const value of values) expect(value, value).not.toContain("/");
    // theme.css only writes `oklch(from var(--swatch) l c h / 0.5)`: a swatch with an opacity, never numbers of its own.
    const loose = new RegExp(`oklch\\((?!from var\\(--${SWATCH}\\) l c h / [\\d.]+\\))`, "g");
    expect(css("theme").match(loose) ?? []).toEqual([]);
    // Components, their CSS files and pages do not write a colour number at all.
    const walk = (dir: string): string[] =>
      readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? (dir === "src" && e.name === "test" ? [] : walk(`${dir}/${e.name}`)) : /\.(tsx?|css)$/.test(e.name) ? [`${dir}/${e.name}`] : [],
      );
    for (const file of walk("src").filter((f) => f !== "src/styles/token.css" && f !== "src/styles/theme.css")) {
      expect(read(file), file).not.toContain("oklch(");
    }
  });

  it("puts the reset, the typography, the layout, the interactions and the small utilities in their own files", () => {
    const reset = css("reset");
    const typography = css("typography");
    const layout = css("layout");
    const interactions = css("interactions");
    const utilities = css("utilities");

    // The reset is all in the base layer, below every utility: nothing in it is unlayered.
    expect(reset.trimStart().startsWith("/*")).toBe(true);
    expect(reset.slice(reset.indexOf("*/") + 2).trim().startsWith("@layer base {")).toBe(true);
    expect(reset.trimEnd().endsWith("}")).toBe(true);
    expect(reset).toContain(":focus-visible");
    expect(reset).toContain("scroll-behavior: smooth");
    expect(reset).toContain("img,\n  svg,\n  video,\n  canvas {");
    expect(typography).toContain("font-family: var(--font-sans)");
    expect(typography).toContain("h1, h2, h3, h4 { font-family: var(--font-display); letter-spacing: var(--heading-tracking); }");
    expect(typography).toContain("@utility eyebrow");
    expect(typography).toContain("letter-spacing: var(--eyebrow-tracking)");
    expect(typography).toContain("@utility page-hero-title");
    for (const name of ["page-frame", "rule-t", "rule-b", "container-page", "section-divider"]) {
      expect(layout, name).toContain(`@utility ${name}`);
    }
    for (const name of ["hover-lift", "link-arrow", "chip", "pill"]) expect(interactions, name).toContain(`@utility ${name} {`);
    for (const name of ["bg-grid", "shadow-soft"]) expect(utilities, name).toContain(`@utility ${name}`);
    // The layout widths are the tokens, not numbers written out again.
    expect(rule(layout, "@utility container-page")).toContain("max-width: var(--page-max);");
    expect(layout).toContain("max-width: var(--frame-max);");
    // The small guards that sat in globals.css live in the utility they belong to, not in a second rule.
    expect(rule(layout, "@utility page-frame")).toContain(".dark &");
    expect(layout).toContain(":where(.container-page, .page-frame) > *");
  });

  it("keeps every shared keyframe and animate-* utility in animations.css, and each of them stops under reduced motion", () => {
    const animations = css("animations");
    const keyframes = ["rise-in", "menu-in", "bundle-float", "title-settle", "text-reveal-load"];
    for (const name of keyframes) expect(animations, name).toContain(`@keyframes ${name} {`);
    // Outside @theme, so they are always in the build (an arbitrary class would not keep a theme keyframe).
    expect(animations).not.toMatch(/^@theme/m);

    const utilities = [...animations.matchAll(/^@utility (animate-[\w-]+) \{/gm)].map((m) => m[1]);
    expect(utilities.sort()).toEqual(["animate-bundle-float", "animate-bundle-float-late", "animate-menu-in", "animate-rise", "animate-text-reveal-load", "animate-title-settle"]);
    for (const name of utilities) {
      expect(rule(animations, `@utility ${name} {`), name).toMatch(/@media \(prefers-reduced-motion: reduce\) \{\s*animation: none;/);
    }
    for (const name of ["motion-fast", "motion-base", "motion-out", "motion-slow", "text-reveal"]) expect(animations, name).toContain(`@utility ${name} {`);
    expect(animations).toContain("::view-transition-old(root)");

    // No other global stylesheet plays an animation, and a component never repeats what the utility already does.
    for (const name of ["token", "theme", "reset", "typography", "layout", "interactions", "utilities"] as const) {
      expect(css(name), name).not.toContain("@keyframes");
    }
    const tsx = walk("src").filter((f) => f.endsWith(".tsx") && !f.startsWith("src/test/"));
    for (const file of tsx) {
      expect(read(file), file).not.toContain("motion-reduce:animate-none");
      expect(read(file), file).not.toMatch(/animate-\[(?:rise-in|menu-in|bundle-float|title-settle|text-reveal-load)/);
    }
  });

  it("writes nothing in globals.css: it only imports the files of src/styles", () => {
    const globals = read("src/app/globals.css");
    const withoutComments = globals.replace(/\/\*[\s\S]*?\*\//g, "");
    const statements = withoutComments.split("\n").map((l) => l.trim()).filter(Boolean);
    expect(statements.every((line) => line.startsWith("@import ") || line.startsWith("@source "))).toBe(true);
    // Every keyframe of a component file is private to that component: none of them is also a shared one.
    const shared = ["rise-in", "menu-in", "bundle-float", "title-settle", "text-reveal-load"];
    for (const file of walk("src/styles/components")) {
      for (const name of shared) expect(read(file), `${file} ${name}`).not.toContain(`@keyframes ${name}`);
    }
  });

  it("leaves nothing of that in globals.css, and no component reaches for a palette swatch (components use the roles)", () => {
    const globals = read("src/app/globals.css");

    expect(globals).not.toMatch(/^@theme/m);
    expect(globals).not.toContain("@custom-variant");
    // No custom property of its own: the themed ones are in theme.css, and the hero portrait mask is in components/home-hero.css.
    expect([...globals.matchAll(/^:root(?:\.dark|:not\(\.dark\))? \{([^}]*)\}/gm)]).toEqual([]);
    expect(read("src/styles/components/home-hero.css")).toContain("--hero-portrait-mask");
    expect(globals).not.toMatch(/^\s*--(dur|ease)-[a-z]+:/m);
    expect(globals).not.toContain("--rule-width:");
    expect(globals).not.toContain("--page-gutter:");
    expect(globals).not.toContain("@layer base");
    for (const name of ["page-frame", "rule-t", "rule-b", "container-page", "bg-grid", "shadow-soft", "eyebrow", "animate-rise", "animate-menu-in"]) {
      expect(globals, name).not.toContain(`@utility ${name} `);
    }
    expect(globals).not.toMatch(new RegExp(`var\\(--${SWATCH}\\)`));
    // The components and pages do not use the swatches either.
    const walk = (dir: string): string[] =>
      readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : []));
    for (const file of [...walk("src/components"), ...walk("src/app")]) {
      expect(read(file), file).not.toMatch(new RegExp(`var\\(--${SWATCH}\\)`));
    }
    expect(existsSync(join(ROOT, "src/styles/globals.css"))).toBe(false);
  });
});
