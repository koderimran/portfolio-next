import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HOME } from "@/data/pages/home";
import { Accent } from "@/components/ui/Accent";
import { AmbientGlow } from "@/components/ui/Ambient";
import { Portrait } from "@/components/ui/Portrait";

const { hero } = HOME;

/** The top of the home page: the portrait as a background, the greeting, the title, the intro and the two buttons. */
export function HomeHero() {
  return (
    <div className="hero-backdrop">
      <AmbientGlow soft />
      <div className="hero-photo-stage container-page" aria-hidden="true">
        <Portrait alt={hero.portraitAlt} className="hero-background-photo" />
      </div>
      <div className="container-page hero-location-stage">
        <p className="hero-location">
          <span className="hero-location-dot" aria-hidden="true" />
          <span className="sr-only">{hero.location.srPrefix}</span>{hero.location.label}
        </p>
      </div>
      <div className="hero-photo-blend" aria-hidden="true" />
      <div className="container-page hero-content">
        <div className="hero-row">
          <div className="hero-copy">
            <p className="animate-rise mt-5 font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-foreground sm:text-[2.75rem]" style={{ animationDelay: "45ms" }}>{hero.greeting.lead}<span className="name-gradient font-extrabold">{hero.greeting.name}</span></p>
            <h1 className="hero-title title-settle mt-5 text-4xl font-bold leading-[1.05] tracking-tight lg:text-6xl">
              <span className="hero-title-line">{hero.title.line1}</span>
              <span className="hero-title-line">{hero.title.line2.lead}<Accent>{hero.title.line2.accent}</Accent></span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-lg text-muted-foreground" style={{ animationDelay: "180ms" }}>
              {hero.intro.map((part, i) => (typeof part === "string" ? part : <strong key={i} className="text-foreground">{part.strong}</strong>))}
            </p>
            <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "270ms" }}>
              <Link href={hero.primaryCta.href} className="btn btn-lg btn-signal">{hero.primaryCta.label} <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" /></Link>
              <Link href={hero.secondaryCta.href} className="btn btn-lg btn-outline">{hero.secondaryCta.label} <ArrowRight className="btn-arrow size-4" aria-hidden="true" /></Link>
            </div>
            <p className="animate-rise mt-6 text-sm text-muted-foreground" style={{ animationDelay: "360ms" }}>{hero.trust}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
