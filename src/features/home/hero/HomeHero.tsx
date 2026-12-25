import { HOME } from "@/data/pages/home";
import { Accent } from "@/components/ui/Accent";
import { AmbientGlow } from "@/components/ui/Ambient";
import { Portrait } from "@/components/ui/Portrait";
import { Button } from "@/components/ui/button";

const { hero } = HOME;

/** The top of the home page: the portrait as a background, the greeting, the title, the intro and the two buttons. */
export function HomeHero() {
  return (
    <div className="home-hero-backdrop">
      <AmbientGlow soft />
      <div className="home-hero-stage container-page" aria-hidden="true">
        <Portrait alt={hero.portraitAlt} className="home-hero-photo" />
      </div>
      <div className="container-page home-hero-location-stage">
        <p className="home-hero-location">
          <span className="home-hero-dot" aria-hidden="true" />
          <span className="sr-only">{hero.location.srPrefix}</span>{hero.location.label}
        </p>
      </div>
      <div className="home-hero-blend" aria-hidden="true" />
      <div className="container-page home-hero-content">
        <div className="home-hero-row">
          <div className="home-hero-copy">
            <p className="animate-rise mt-5 font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-foreground sm:text-[2.75rem]" style={{ animationDelay: "45ms" }}>{hero.greeting.lead}<span className="home-hero-name-gradient font-extrabold">{hero.greeting.name}</span></p>
            <h1 className="home-hero-title animate-title-settle mt-5 text-4xl font-bold leading-[1.05] tracking-tight lg:text-6xl">
              <span className="home-hero-title-line">{hero.title.line1}</span>
              <span className="home-hero-title-line">{hero.title.line2.lead}<Accent>{hero.title.line2.accent}</Accent></span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-lg text-muted-foreground" style={{ animationDelay: "180ms" }}>
              {hero.intro.map((part, i) => (typeof part === "string" ? part : <strong key={i} className="text-foreground">{part.strong}</strong>))}
            </p>
            <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "270ms" }}>
              <Button href={hero.primaryCta.href} variant="primary" size="lg" arrow="up-right">{hero.primaryCta.label}</Button>
              <Button href={hero.secondaryCta.href} variant="outline" size="lg" arrow="right">{hero.secondaryCta.label}</Button>
            </div>
            <p className="animate-rise mt-6 text-sm text-muted-foreground" style={{ animationDelay: "360ms" }}>{hero.trust}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
