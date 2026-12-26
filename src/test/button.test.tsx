import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button, buttonVariants } from "@/components/ui/button";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");
const walk = (dir: string): string[] =>
  readdirSync(join(ROOT, dir)).flatMap((name) => {
    const path = `${dir}/${name}`;
    return statSync(join(ROOT, path)).isDirectory() ? walk(path) : [path];
  });

const VARIANTS = ["primary", "secondary", "outline", "ghost", "special", "destructive", "link"] as const;
const SIZES = ["xs", "sm", "md", "lg", "xl", "icon-sm", "icon", "icon-lg", "none"] as const;
/** The variants that wipe a fill colour in: they read six `--btn-<variant>-*` tokens from the theme. */
const FILLED = ["primary", "secondary", "outline", "special", "destructive"] as const;
const TOKEN_PARTS = ["bg", "fg", "fill", "fg-hover", "shadow", "shadow-hover"];

describe("Button", () => {
  const source = read("src/components/ui/button.tsx");
  const moduleCss = read("src/styles/components/button.css");
  const theme = read("src/styles/theme.css");

  it("has the variants and the sizes it documents, and primary and md are the defaults", () => {
    for (const variant of VARIANTS) expect(source, variant).toMatch(new RegExp(`^\\s+"?${variant}"?: `, "m"));
    for (const size of SIZES) expect(source, size).toMatch(new RegExp(`^\\s+"?${size}"?: `, "m"));
    expect(source).toContain('defaultVariants: { variant: "primary", size: "md" }');
    // Every variant and size gives a different set of classes.
    expect(new Set(VARIANTS.map((variant) => buttonVariants({ variant }))).size).toBe(VARIANTS.length);
    expect(new Set(SIZES.map((size) => buttonVariants({ size }))).size).toBe(SIZES.length);
  });

  it("takes its colours from the theme: roles and --btn-* tokens, no colour value and no dark: class of its own", () => {
    // The comments say what the file does not have, so look at the code only.
    const code = source.replace(/\/\*[\s\S]*?\*\//g, "");
    expect(code).not.toContain("dark:");
    expect(code).not.toMatch(/oklch\(|#[0-9a-f]{3,8}\b|rgb\(|hsl\(/i);
    expect(moduleCss.replace(/\/\*[\s\S]*?\*\//g, "")).not.toMatch(/oklch\(|#[0-9a-f]{3,8}\b|rgb\(|hsl\(/i);
    expect(code).not.toMatch(/--(sage|forest|ink|lime|night|cream)-\d/);
    expect(code).not.toMatch(/\b(?:bg|text|border)-(?:lime|green|slate|gray|zinc|neutral|stone|red|black|white)\b/);
    for (const variant of FILLED) {
      for (const part of TOKEN_PARTS) {
        // `outline` has a border colour instead of a shadow at rest, and its hover border is a token too.
        if (variant === "outline" && part === "shadow") continue;
        expect(source, `${variant} ${part}`).toContain(`var(--btn-${variant}-${part})`);
        expect(theme, `${variant} ${part}`).toContain(`--btn-${variant}-${part}:`);
      }
    }
    expect(theme).toContain("--btn-outline-line:");
    expect(theme).toContain("--btn-outline-line-hover:");
    // The one thing the dark theme changes for the filled variants is a token, not a class.
    const dark = theme.slice(theme.indexOf(":root.dark {"));
    expect(dark).toContain("--btn-primary-bg:");
    expect(dark).toContain("--btn-secondary-bg:");
  });

  it("keeps the motion of the filled variants in components/button.css, reading the private variables", () => {
    expect(source).not.toMatch(/import [^;]*\.css"/);
    expect(source).toContain("button-filled");
    expect(moduleCss).toContain(".button-filled::before {");
    expect(moduleCss).toContain("var(--btn-fill)");
    expect(moduleCss).toContain("var(--btn-fg-hover)");
    expect(moduleCss).toContain("var(--btn-border-hover)");
    expect(moduleCss).toContain("var(--btn-shadow-hover)");
    // Hover only where the device can hover; a tap must never leave a button stuck.
    expect(moduleCss).toMatch(/@media \(hover: hover\) \{\s*\.button-filled:hover/);
    expect(moduleCss).toContain("@media (prefers-reduced-motion: reduce)");
    expect(moduleCss).toContain(".button-filled:disabled");
    expect(moduleCss).toContain('.button-filled[aria-disabled="true"]');
  });

  it("adds the border pixel back as padding in every box size, so all variants of a size are the same box", () => {
    for (const size of ["xs", "sm", "md", "lg", "xl"] as const) {
      expect(buttonVariants({ size }), size).toMatch(/px-\[calc\([\d.]+rem\+1px-var\(--btn-bw\)\)\]/);
    }
    for (const variant of FILLED) {
      expect(buttonVariants({ variant }), variant).toMatch(/\[--btn-bw:(0|1)px\]/);
    }
  });

  it("is a router link for a page of the site, a plain link for everything else and a button without href", () => {
    expect(renderToStaticMarkup(<Button href="/contact">Go</Button>)).toMatch(/^<a [^>]*href="\/contact"/);
    expect(renderToStaticMarkup(<Button href="#faq">Go</Button>)).toMatch(/^<a [^>]*href="#faq"/);
    expect(renderToStaticMarkup(<Button href="mailto:hi@example.com">Go</Button>)).toMatch(/^<a [^>]*href="mailto:hi@example\.com"/);
    expect(renderToStaticMarkup(<Button href="//example.com/x">Go</Button>)).toMatch(/^<a [^>]*href="\/\/example\.com\/x"/);
    const button = renderToStaticMarkup(<Button type="submit">Send</Button>);
    expect(button).toMatch(/^<button/);
    expect(button).toContain('type="submit"');
    expect(button).toContain('data-slot="button"');
  });

  it("is a plain button by default, so it never submits a form by accident", () => {
    expect(renderToStaticMarkup(<Button>Open</Button>)).toContain('type="button"');
    expect(renderToStaticMarkup(<Button type="submit">Send</Button>)).not.toContain('type="button"');
  });

  it("marks a disabled link and a loading button, and puts the arrow right after the label", () => {
    const link = renderToStaticMarkup(<Button href="/x" disabled>Go</Button>);
    expect(link).toContain('aria-disabled="true"');
    expect(link).toContain('tabindex="-1"');
    const loading = renderToStaticMarkup(<Button loading>Save</Button>);
    expect(loading).toContain('data-loading="true"');
    expect(loading).toContain('aria-busy="true"');
    expect(loading).toContain("button-spinner");
    expect(read("src/styles/components/button.css")).toContain("animate-[spin_800ms_linear_infinite]");
    // The arrow is a direct child of the button (a page can still size or hide it from the parent).
    expect(renderToStaticMarkup(<Button arrow="right">Go</Button>)).toMatch(/Go<svg/);
    expect(renderToStaticMarkup(<Button arrow="up-right">Go</Button>)).toMatch(/Go<svg/);
    expect(renderToStaticMarkup(<Button>Go</Button>)).not.toContain("<svg");
  });

  it("is the only button: the old global .btn classes are gone from the components and the styles", () => {
    const old = /(?<![\w-])btn(?![\w-])|(?<![\w-])btn-(?:ink|signal|outline|lg|sm|spinner)\b/;
    const markup = walk("src").filter((file) => file.endsWith(".tsx") && !file.startsWith("src/test/"));
    for (const file of markup) expect(read(file), file).not.toMatch(old);
    const globals = read("src/app/globals.css");
    expect(globals).not.toMatch(/@utility btn\b/);
    expect(globals).not.toMatch(/^\s*\.btn(?:-(?:ink|signal|outline|lg|sm|spinner))?[\s,:{]/m);
    // The nudging arrow of the text links is part of the `link-arrow` utility itself: no separate .btn-arrow classes.
    expect(globals).not.toContain(".btn-arrow");
    expect(read("src/styles/interactions.css")).toMatch(/@utility link-arrow \{[\s\S]*&:hover > svg \{[^}]*translate\(2px, -2px\)/);
  });
});
