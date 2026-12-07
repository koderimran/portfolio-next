import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { WORKS, DEMO_STATS, SHOW_DEMO_BADGE } from "@/data/portfolio";
import { breadcrumbId, breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { Reveal } from "@/components/ui/Reveal";
import { Reviews } from "@/components/sections/Reviews";
import { CtaBand } from "@/components/sections/CtaBand";
import { AmbientGlow } from "@/components/ui/Ambient";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata("/portfolio");

const JSON_LD = [
        webPageJsonLd("/portfolio", "CollectionPage", { breadcrumb: { "@id": breadcrumbId("/portfolio") } }),
        breadcrumbJsonLd("/portfolio", "Portfolio"),
      ];

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <section className="bg-grid rule-b ambient-host">
        <AmbientGlow />
        <div className="container-page py-12 md:py-16">
          <p className="eyebrow animate-rise">Selected work</p>
          <h1 className="page-hero-title title-settle mt-3 max-w-4xl font-bold">
            Stores, tracking and ads that turn visitors into customers.
          </h1>
          <p className="animate-rise mt-4 text-lg text-muted-foreground md:max-w-2xl" style={{ animationDelay: "180ms" }}>
            A selection of recent websites, stores and campaigns, each built to look sharp and to be measured properly.
          </p>
          <div className="page-hero-actions animate-rise mt-6 flex flex-wrap gap-3" style={{ animationDelay: "270ms" }}>
            <Link href="/contact" className="btn btn-lg btn-ink">Get a free audit <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" /></Link>
            <Link href="/services" className="btn btn-lg btn-outline">Explore services <ArrowRight className="btn-arrow size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <Reveal className="w-full">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">Project showcase</p>
              <h2 className="text-reveal mt-3 text-3xl font-bold md:text-5xl">Selected projects</h2>
            </div>
            <p className="text-muted-foreground lg:max-w-xl">
              Different businesses need different digital experiences. These selected builds span e-commerce,
              business websites and agency or corporate platforms.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-7 md:grid-cols-2">
          {WORKS.map((work, i) => (
            <Reveal key={work.name} delay={i * 70} className="group overflow-hidden rounded-3xl border bg-card">
              <a href={work.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${work.name} website`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={work.img}
                    alt={`${work.name} website project`}
                    loading="lazy"
                    className="size-full object-cover transition duration-700 group-hover:scale-[1.035]"
                  />
                  <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    {work.tag}
                  </span>
                  <span className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-signal text-signal-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">0{i + 1} / Featured project</p>
                      <h3 className="mt-2 text-2xl font-bold">{work.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{work.services.join(" · ")}</p>
                    </div>
                    <span className="shrink-0 text-sm font-bold underline decoration-border underline-offset-4 group-hover:decoration-foreground">
                      View website
                    </span>
                  </div>
                  <dl className="mt-5 space-y-2 border-t pt-5 text-sm leading-relaxed">
                    <div>
                      <dt className="inline font-semibold">Challenge: </dt>
                      <dd className="inline text-muted-foreground">{work.problem}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold">Result: </dt>
                      <dd className="inline text-muted-foreground">{work.result}</dd>
                    </div>
                  </dl>
                  {SHOW_DEMO_BADGE && (
                    <p className="mt-4 inline-block rounded-full border border-dashed px-3 py-1 text-xs text-muted-foreground">
                      Demo result: replace with real data
                    </p>
                  )}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {DEMO_STATS.length > 0 && (
        <section className="container-page pb-20">
          <div className="grid gap-6 rounded-3xl border bg-card p-8 text-center md:grid-cols-3 md:p-10">
            {DEMO_STATS.map((stat) => (
              <Reveal key={stat.label}>
                <p className="text-reveal font-display text-4xl font-bold md:text-5xl">{stat.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </Reveal>
            ))}
          </div>
          {SHOW_DEMO_BADGE && (
            <p className="mt-3 text-center text-xs text-muted-foreground">Demo numbers: replace with real data</p>
          )}
        </section>
      )}

      <section className="home-section-divider home-section-divider--no-bottom-rule ambient-host testimonial-section overflow-hidden py-20 text-foreground">
        <AmbientGlow variant="proof" />
        <div className="container-page">
          <Reviews />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
