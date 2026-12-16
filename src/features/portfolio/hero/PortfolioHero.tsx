import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/pages/portfolio";
import { AmbientGlow } from "@/components/ui/Ambient";

/** The Portfolio hero: eyebrow, title, one line of text and the two buttons. */
export function PortfolioHero() {
  return (
    <section className="bg-grid rule-b ambient-host">
      <AmbientGlow />
      <div className="container-page py-12 md:py-16">
        <p className="eyebrow animate-rise">{PORTFOLIO.hero.eyebrow}</p>
        <h1 className="page-hero-title title-settle mt-3 max-w-4xl font-bold">
          {PORTFOLIO.hero.title}
        </h1>
        <p className="animate-rise mt-4 text-lg text-muted-foreground md:max-w-2xl" style={{ animationDelay: "180ms" }}>
          {PORTFOLIO.hero.text}
        </p>
        <div className="page-hero-actions animate-rise mt-6 flex flex-wrap gap-3" style={{ animationDelay: "270ms" }}>
          <Link href={PORTFOLIO.hero.primaryCta.href} className="btn btn-lg btn-ink">{PORTFOLIO.hero.primaryCta.label} <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" /></Link>
          <Link href={PORTFOLIO.hero.secondaryCta.href} className="btn btn-lg btn-outline">{PORTFOLIO.hero.secondaryCta.label} <ArrowRight className="btn-arrow size-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
