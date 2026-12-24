import { PORTFOLIO } from "@/data/pages/portfolio";
import { AmbientGlow } from "@/components/ui/Ambient";
import { Button } from "@/components/ui/button";

/** The Portfolio hero: eyebrow, title, one line of text and the two buttons. */
export function PortfolioHero() {
  return (
    <section className="bg-grid rule-b relative isolate overflow-hidden">
      <AmbientGlow />
      <div className="container-page py-12 md:py-16">
        <p className="eyebrow animate-rise">{PORTFOLIO.hero.eyebrow}</p>
        <h1 className="page-hero-title animate-title-settle mt-3 max-w-4xl font-bold">
          {PORTFOLIO.hero.title}
        </h1>
        <p className="animate-rise mt-4 text-lg text-muted-foreground md:max-w-2xl" style={{ animationDelay: "180ms" }}>
          {PORTFOLIO.hero.text}
        </p>
        <div className="animate-rise mt-6 flex flex-wrap gap-3 max-md:*:min-w-0" style={{ animationDelay: "270ms" }}>
          <Button href={PORTFOLIO.hero.primaryCta.href} variant="secondary" size="lg" arrow="up-right">{PORTFOLIO.hero.primaryCta.label}</Button>
          <Button href={PORTFOLIO.hero.secondaryCta.href} variant="outline" size="lg" arrow="right">{PORTFOLIO.hero.secondaryCta.label}</Button>
        </div>
      </div>
    </section>
  );
}
