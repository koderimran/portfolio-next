# Koder Imran: Next.js site

The portfolio and services site of Imran (Koder Imran), built with **Next.js (App Router), TypeScript and Tailwind CSS v4**.

It is a same-for-same port of the TanStack Start site in `koderimran/koderimranweb`: the markup, the CSS, the structured data (JSON-LD) and the copy are identical. Only the framework changed.

## Run it

You need Node.js 20.9 or newer.

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (type-checks too)
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm test           # vitest
```

## Logos

`public/images/koder-imran-brush.png` is the logo of the light theme (black "Koder") and `public/images/koder-imran-neon-brush.png` the logo of the dark theme (white "Koder"). Both are transparent PNGs (894x279). To change a logo, replace the file under the same name; nothing else needs to change.

## Pages

| URL | Route file (metadata and JSON-LD) | Page and its sections |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | `src/features/home/` |
| `/services` | `src/app/services/page.tsx` | `src/features/services/` |
| `/services/<slug>` (4 pages) | `src/app/services/[slug]/page.tsx` | `src/features/service-detail/` |
| `/offer/woocommerce-store` | `src/app/offer/woocommerce-store/page.tsx` | `src/features/woocommerce-store/` |
| `/portfolio` | `src/app/portfolio/page.tsx` | `src/features/portfolio/` |
| `/about` | `src/app/about/page.tsx` | `src/features/about/` |
| `/contact` | `src/app/contact/page.tsx` | `src/features/contact/` |

A route file (`page.tsx`) holds only the page's metadata and JSON-LD and renders one feature page (`<HomePage />`, `<AboutPage />`, ...). The feature page (`src/features/<page>/<page>-page.tsx`) lists the sections top to bottom; a section only that page uses is a component in its own folder next to it, and a section that two or more pages use lives in `src/components/sections/`.

`src/app/layout.tsx` holds the site frame (header, footer, theme, fonts, site-wide structured data). `not-found.tsx` is the 404 page and `error.tsx` the error page.

## Structure

```
src/
  app/            routes (page.tsx = metadata + JSON-LD + one feature), layout, 404, error, globals.css (only imports src/styles)
  features/       one folder per page: <page>-page.tsx (the sections in order) and one folder per section that only this page uses
    home/  about/  contact/  portfolio/  services/  service-detail/  woocommerce-store/
  styles/         token.css (every colour number as a named swatch, fonts, radius, layout, motion), theme.css (light and dark roles), reset.css (base layer), typography.css, layout.css (page frame and rules), animations.css (shared keyframes and animate-*), interactions.css (hover and link utilities), utilities.css, components.css + components/ (one CSS file per component: hover, focus, open and transition classes written with @apply, and what utilities can't write; the tsx keeps the basic classes)
  components/
    ui/           building blocks: button, Reveal, Ambient, Portrait, JsonLd, Accent, BundleVisuals, ServiceCard, StepNumber
                  (Tailwind utilities with the theme tokens; CSS that utilities can't write is in src/styles/components/<name>.css, e.g. ambient.css; button.tsx has variants and sizes, its tokens are in styles/theme.css)
    layout/       Header, Footer, ThemeProvider
    sections/     sections that two or more pages use: CtaBand, SectionIntro, SectionHead, Reviews, Faq, process/ (Process with the tabs, ProcessSteps the list)
  config/         how the site runs: site (name, contact, logos, fonts), metadata (share image, robots, language), social, navigation
  data/           all the content (plain TypeScript, no JSX)
    pages/        the wording of one page each: home, about, portfolio, services, service-pages,
                  woocommerce-store, contact, not-found, error
    shared/       what several pages read: common (header, footer, CTA band), seo, services, process, package, works, faq, testimonials, offer
  lib/            code only: seo.ts (builds metadata and JSON-LD), utils.ts
  test/           vitest tests
public/           favicon, og-image, robots.txt, sitemap.xml, llms.txt, portrait, logos (images/)
```

Read `AGENTS.md` before changing the design: it lists the rules the owner has decided on (hero, footer, call-to-action band, SEO, services).

## SEO

Every page exports `metadata = pageMetadata("/path")` (title, description, canonical, Open Graph, Twitter card, robots) and renders `<JsonLd data={[...]} />`. Titles and descriptions are in `PAGE_SEO` in `src/data/shared/seo.ts` (the code that builds the tags is `src/lib/seo.ts`); `src/test/seo.test.ts` locks their length and checks `public/sitemap.xml`.

## Deploy

Import the repository in Vercel. The framework (Next.js) is detected, no settings are needed.
