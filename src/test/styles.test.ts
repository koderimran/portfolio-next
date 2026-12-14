import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");
const FILES = ["token", "theme", "reset", "typography", "utilities"] as const;
const css = (name: (typeof FILES)[number]) => read(`src/styles/${name}.css`);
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
const PALETTE = /--((?:sage|forest|ink|lime|night|cream|red)-\d+|white):/g;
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
  it("has the five files, and globals.css imports them in this order right after Tailwind", () => {
    expect(readdirSync(join(ROOT, "src/styles")).sort()).toEqual(FILES.map((f) => `${f}.css`).sort());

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
    const used = new Set([...theme.matchAll(/var\(--((?:sage|forest|ink|lime|night|cream|red)-\d+|white)\)/g)].map((m) => m[1]));
    expect([...used].filter((n) => !defined.has(n))).toEqual([]);
    expect([...defined].filter((n) => !used.has(n))).toEqual([]);
    expect(theme).not.toMatch(PALETTE);
  });

  it("puts the reset, the typography and the self-contained utilities in their own files", () => {
    const reset = css("reset");
    const typography = css("typography");
    const utilities = css("utilities");

    expect(reset).toContain("@layer base");
    expect(reset).toContain(":focus-visible");
    expect(reset).toContain("scroll-behavior: smooth");
    expect(reset).toContain("img,\nsvg,\nvideo,\ncanvas {");
    expect(typography).toContain("font-family: var(--font-sans)");
    expect(typography).toContain("h1, h2, h3, h4 { font-family: var(--font-display); letter-spacing: var(--heading-tracking); }");
    expect(typography).toContain("@utility eyebrow");
    expect(typography).toContain("letter-spacing: var(--eyebrow-tracking)");
    for (const name of ["page-frame", "rule-t", "rule-b", "container-page", "bg-grid", "shadow-soft", "animate-rise", "animate-menu-in"]) {
      expect(utilities, name).toContain(`@utility ${name}`);
    }
    // The layout widths are the tokens, not numbers written out again.
    expect(rule(utilities, "@utility container-page")).toContain("max-width: var(--page-max);");
    expect(utilities).toContain("max-width: var(--frame-max);");
    expect(utilities).toContain("@keyframes rise-in");
    expect(utilities).toContain("@keyframes menu-in");
  });

  it("leaves nothing of that in globals.css, and no component reaches for a palette swatch (components use the roles)", () => {
    const globals = read("src/app/globals.css");

    expect(globals).not.toMatch(/^@theme/m);
    expect(globals).not.toContain("@custom-variant");
    // Only two feature-local groups of values stay next to their feature: the ambient glows and the hero portrait mask.
    const rootBlocks = [...globals.matchAll(/^:root(?:\.dark|:not\(\.dark\))? \{([^}]*)\}/gm)].map((m) => m[1]);
    expect(rootBlocks.length).toBeGreaterThan(0);
    for (const body of rootBlocks) {
      for (const [, name] of body.matchAll(/^\s{2}(--[a-z0-9-]+):/gm)) expect(name, name).toMatch(/^--(amb-|hero-portrait-mask$)/);
    }
    expect(globals).not.toMatch(/^\s*--(dur|ease)-[a-z]+:/m);
    expect(globals).not.toContain("--rule-width:");
    expect(globals).not.toContain("--page-gutter:");
    expect(globals).not.toContain("@layer base");
    for (const name of ["page-frame", "rule-t", "rule-b", "container-page", "bg-grid", "shadow-soft", "eyebrow", "animate-rise", "animate-menu-in"]) {
      expect(globals, name).not.toContain(`@utility ${name} `);
    }
    expect(globals).not.toMatch(/var\(--(?:sage|forest|ink|lime|night|cream|red)-\d+\)|var\(--white\)/);
    // The components and pages do not use the swatches either.
    const walk = (dir: string): string[] =>
      readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : []));
    for (const file of [...walk("src/components"), ...walk("src/app")]) {
      expect(read(file), file).not.toMatch(/var\(--(?:sage|forest|ink|lime|night|cream|red)-\d+\)/);
    }
    expect(existsSync(join(ROOT, "src/styles/globals.css"))).toBe(false);
  });
});
