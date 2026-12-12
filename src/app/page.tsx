import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HOME } from "@/data/pages/home";
import { ID, faqPageJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { SectionHead } from "@/components/sections/SectionHead";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { Reviews } from "@/components/sections/Reviews";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomePackage } from "@/components/sections/HomePackage";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Accent";
import { CtaBand } from "@/components/sections/CtaBand";
import { AmbientGlow, AmbientGrid } from "@/components/ui/Ambient";
import { Portrait } from "@/components/ui/Portrait";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata("/");

const JSON_LD = [webPageJsonLd("/", "WebPage", { about: { "@id": ID.business }, mainEntity: { "@id": ID.business } }), faqPageJsonLd()];

const { hero } = HOME;

export default function HomePage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <section className="home-section-divider overflow-x-clip">
        <div className="hero-backdrop">
          <AmbientGlow />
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
        <div className="home-section-top-rule home-stats-section">
          <Reveal>
            <SkillsMarquee items={HOME.skills.items} label={HOME.skills.label} />
          </Reveal>
          <div className="home-section-top-rule">
            <div className="container-page grid grid-cols-3 gap-3 py-6 text-center sm:gap-6 sm:py-8">
              {HOME.stats.map((s, i) => (
                <Reveal key={s.v} delay={i * 90}>
                  <p className="font-display text-2xl font-bold sm:text-3xl">{s.k}</p>
                  <p className="text-xs text-muted-foreground sm:text-sm">{s.v}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-section-divider home-services-section container-page py-20">
        <SectionIntro
          eyebrow={HOME.services.eyebrow}
          title={<>{HOME.services.title.lead}<Accent>{HOME.services.title.accent}</Accent></>}
          text={HOME.services.text}
        />
        <HomeServices />
      </section>

      <HomePackage />

      <section className="home-section-divider bg-secondary/50">
        <div className="container-page py-20">
          <SectionIntro
            eyebrow={HOME.work.eyebrow}
            title={<>{HOME.work.title.lead}<Accent>{HOME.work.title.accent}</Accent></>}
            action={
              <Link href={HOME.work.browseAll.href} className="btn btn-lg btn-outline">{HOME.work.browseAll.label} <ArrowRight className="btn-arrow size-4" aria-hidden="true" /></Link>
            }
          />
          <WorkGrid limit={3} featured />
        </div>
      </section>

      <div className="home-proof-atmosphere">
        <section className="home-section-divider ambient-grid-host container-page py-20">
          <AmbientGrid />
          <SectionIntro
            eyebrow={HOME.process.eyebrow}
            title={HOME.process.title}
            text={HOME.process.text}
          />
          <Process />
        </section>

        <section className="home-section-divider ambient-host testimonial-section overflow-hidden py-20 text-foreground">
          <AmbientGlow variant="proof" />
          <div className="container-page">
            <Reviews />
          </div>
        </section>

        <section className="home-section-divider home-section-divider--no-bottom-rule container-page py-20">
          <SectionHead eyebrow={HOME.faq.eyebrow} title={HOME.faq.title} />
          <Faq />
        </section>

        <CtaBand />
      </div>
    </>
  );
}
