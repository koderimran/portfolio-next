import { BadgePercent, BarChart3, LayoutTemplate, Megaphone } from "lucide-react";
import { BUNDLE } from "@/data/shared/package";
import { OFFER } from "@/data/shared/offer";
import { Reveal } from "@/components/ui/Reveal";
import { AmbientGlow } from "@/components/ui/Ambient";
import { Button } from "@/components/ui/button";

const PART_ICONS = { redesign: LayoutTemplate, tracking: BarChart3, ads: Megaphone } as const;

/**
 * "Complete solution" band after the Services section on the home page. It is for the visitor who read the four
 * services and did not find one that covers everything an e-commerce project needs: it points to the E-commerce
 * Service Package landing page (redesign + tracking + ads) with one primary button.
 *
 * It is a full-width section with the normal container (like the other home sections) and no colour of its own, so
 * it merges with its neighbours: transparent over the page gradient from the Services section above, and (light
 * theme) ramping into the flat Selected work colour below (the background gradient on the section below). Like every other
 * home section it is bounded by the full-width hairlines: its top line is the bottom line of the Services section,
 * its bottom line is its own `section-divider` rule. The slowly moving
 * gradient is `<AmbientGlow variant="package" />`, the same system as the hero, faded out at the band's top and
 * bottom edges; it stands still on phones and when reduced motion is on. Text, panel and borders use the theme tokens;
 * only the lime pill is a fixed colour. The only offer wording here is that pill; the full offer line lives on the
 * package page.
 * All wording comes from OFFER (src/data/shared/offer.ts) and BUNDLE (src/data/shared/package.ts).
 */
export function HomePackage() {
  const { home } = OFFER;

  return (
    <section aria-labelledby="home-package-title" className="section-divider relative isolate overflow-hidden bg-[linear-gradient(to_bottom,transparent_0%,transparent_40%,var(--secondary)_100%)] dark:bg-none">
      <AmbientGlow variant="package" />

      <div className="container-page grid items-center gap-8 py-12 md:gap-10 md:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-[4.5rem]">
        <Reveal className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ring">{home.eyebrow}</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[oklch(0.90_0.17_128)] px-3 py-1 text-xs font-extrabold text-[oklch(0.20_0.035_255)]">
              <BadgePercent className="size-3.5" aria-hidden="true" />
              {home.pill}
            </span>
          </div>

          <h2
            id="home-package-title"
            className="text-reveal mt-4 font-display text-[2rem] font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-[2.75rem]"
          >
            {home.title}{" "}
            <em className="inline-block font-serif font-medium text-emphasis italic">{home.titleAccent}</em>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground md:text-lg">{home.text}</p>

          <div className="mt-7 md:mt-8">
            <Button href={BUNDLE.path} variant="primary" size="lg" arrow="right" className="w-full text-center sm:w-auto">
              <span className="sm:hidden">{home.ctaShort}</span>
              <span className="hidden sm:inline">{home.cta}</span>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <div className="w-full max-w-xl rounded-3xl border bg-card/75 p-5 shadow-soft backdrop-blur-sm sm:p-6 lg:max-w-none">
            <div className="flex items-center justify-between gap-3 border-b pb-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{home.cardLabel}</p>
              <span className="shrink-0 rounded-full border border-ring/40 px-2.5 py-0.5 text-[0.6875rem] font-bold text-ring">
                {home.cardTag}
              </span>
            </div>

            <ol className="mt-5 flex flex-col gap-4">
              {BUNDLE.parts.map((part, index) => {
                const Icon = PART_ICONS[part.key];
                const isLast = index === BUNDLE.parts.length - 1;
                return (
                  <li key={part.key} className="relative flex items-start gap-4">
                    {!isLast && (
                      <span
                        className="absolute -bottom-4 left-[1.375rem] top-[2.75rem] border-l border-dashed border-ring/35"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="relative grid size-11 shrink-0 place-items-center rounded-xl border text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)"
                      aria-hidden="true"
                    >
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-ring">{home.partLabel} 0{index + 1}</p>
                      <p className="mt-0.5 font-display text-lg font-bold leading-tight">{part.title}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{part.tagline}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
