import { HOME } from "@/data/pages/home";
import { Accent } from "@/components/ui/Accent";
import { AmbientGlow } from "@/components/ui/Ambient";
import { Portrait } from "@/components/ui/Portrait";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import styles from "./HomeHero.module.css";

const { hero } = HOME;

/** The top of the home page: the portrait as a background, the greeting, the title, the intro and the two buttons. */
export function HomeHero() {
  return (
    <div className={styles.backdrop}>
      <AmbientGlow soft />
      <div className={cn(styles.stage, "container-page")} aria-hidden="true">
        <Portrait alt={hero.portraitAlt} className={styles.photo} />
      </div>
      <div className={cn("container-page", styles.locationStage)}>
        <p className={styles.location}>
          <span className={styles.dot} aria-hidden="true" />
          <span className="sr-only">{hero.location.srPrefix}</span>{hero.location.label}
        </p>
      </div>
      <div className={styles.blend} aria-hidden="true" />
      <div className={cn("container-page", styles.content)}>
        <div className={styles.row}>
          <div className={styles.copy}>
            <p className="animate-rise mt-5 font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-foreground sm:text-[2.75rem]" style={{ animationDelay: "45ms" }}>{hero.greeting.lead}<span className={cn(styles.nameGradient, "font-extrabold")}>{hero.greeting.name}</span></p>
            <h1 className={cn(styles.title, "animate-title-settle mt-5 text-4xl font-bold leading-[1.05] tracking-tight lg:text-6xl")}>
              <span className={styles.titleLine}>{hero.title.line1}</span>
              <span className={styles.titleLine}>{hero.title.line2.lead}<Accent>{hero.title.line2.accent}</Accent></span>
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
