import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgePercent, BarChart3, Check, Clock, Gauge, Globe, LayoutTemplate, MapPin, Megaphone, MousePointerClick, Rocket, Store, Target, Unplug, X } from "lucide-react";
import { BUNDLE } from "@/data/ecommerce-service-package";
import { OFFER } from "@/data/offer";
import { SITE } from "@/data/site";
import { ID, bundleJsonLd, breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { Faq } from "@/components/sections/Faq";
import { SectionHead } from "@/components/sections/SectionHead";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { CtaBand } from "@/components/sections/CtaBand";
import { AmbientGlow, AmbientGrid } from "@/components/ui/Ambient";
import { Reveal } from "@/components/ui/Reveal";
import { Portrait } from "@/components/ui/Portrait";
import { AdsVisual, AuditVisual, BundleHeroVisual, RedesignVisual, TrackingVisual } from "@/components/ui/BundleVisuals";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata("/ecommerce-service-package");

const JSON_LD = [
        webPageJsonLd("/ecommerce-service-package", "WebPage", {
          mainEntity: { "@id": ID.bundle },
          breadcrumb: { "@id": breadcrumbId("/ecommerce-service-package") },
        }),
        breadcrumbJsonLd("/ecommerce-service-package", BUNDLE.name, { name: "Services", path: "/services" }),
        bundleJsonLd(),
        faqPageJsonLd(BUNDLE.faqs),
      ];

const PART_ICONS = { redesign: LayoutTemplate, tracking: BarChart3, ads: Megaphone } as const;
const PART_VISUALS = { redesign: RedesignVisual, tracking: TrackingVisual, ads: AdsVisual } as const;
const PROBLEM_ICONS = { store: MousePointerClick, tracking: Unplug, ads: Target } as const;
const AUDIENCE_ICONS = { launch: Rocket, traffic: Store, spend: Gauge } as const;

const Accent = ({ children }: { children: string }) => <em className="accent-text font-serif font-medium italic">{children}</em>;

/**
 * Landing page of the E-commerce Service Package (website redesign + tracking implementation + ads management).
 * Order: hero, tools, the problem, the three parts, why one package, process, the free-audit offer, who it is
 * for, who Imran is, FAQ, closing call to action. All text comes from BUNDLE (src/lib/bundle.ts).
 */
export default function EcommercePackagePage() {
  const { offer } = BUNDLE;

  return (
    <>
      <JsonLd data={JSON_LD} />
      {/* Hero */}
      <section className="bg-grid rule-b ambient-host">
        <AmbientGlow />
        <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:py-20">
          <div>
            <p className="eyebrow animate-rise">{BUNDLE.name}</p>
            <h1 className="page-hero-title title-settle mt-3 font-bold">
              Redesign, Tracking &amp; Ads for Your Online Store, <Accent>in One Package.</Accent>
            </h1>
            <p className="animate-rise mt-4 text-lg text-muted-foreground md:max-w-xl" style={{ animationDelay: "180ms" }}>{BUNDLE.summary}</p>
            <div className="page-hero-actions animate-rise mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center" style={{ animationDelay: "270ms" }}>
              <Link href="/contact" className="btn btn-lg btn-signal w-full md:w-auto">
                {offer.cta} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
              <a href="#included" className="btn btn-lg btn-outline w-full md:w-auto">See what’s included</a>
            </div>
            <ul className="animate-rise mt-7 grid max-w-md grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-medium" style={{ animationDelay: "360ms" }}>
              {BUNDLE.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-ring" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <BundleHeroVisual />
        </div>
      </section>

      {/* The client offer (OFFER, src/lib/offer.ts): the package is where it applies, as the home section says */}
      <section className="rule-b bg-[oklch(0.90_0.17_128)] text-[oklch(0.20_0.035_255)]">
        <div className="container-page flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:gap-4">
          <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[oklch(0.235_0.035_155)] px-3 py-1 text-xs font-extrabold text-[oklch(0.90_0.17_128)]">
            <BadgePercent className="size-3.5" aria-hidden="true" />
            {OFFER.label}
          </span>
          <p className="font-semibold leading-snug">
            {OFFER.headline} <span className="font-medium text-[oklch(0.3_0.04_150)]">{OFFER.fineprint}</span>
          </p>
        </div>
      </section>

      {/* Tools */}
      <section className="rule-b bg-secondary/40">
        <div className="container-page flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-8">
          <p className="eyebrow shrink-0">Tools I work with</p>
          <ul className="flex flex-wrap gap-2">
            {BUNDLE.tools.map((tool) => (
              <li key={tool} className="pill rounded-full px-3 py-1.5 text-xs font-semibold">{tool}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* The problem */}
      <section className="container-page py-16 md:py-20">
        <SectionIntro
          eyebrow="The problem"
          title={<>Where online stores <Accent>lose sales.</Accent></>}
          text="A redesign, tracking and ads are usually bought one at a time, from different people. The gaps between them are where the money leaks."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {BUNDLE.problems.map((problem, index) => {
            const Icon = PROBLEM_ICONS[problem.key];
            return (
              <Reveal key={problem.title} as="article" delay={index * 85} className="hover-lift rounded-3xl border bg-card p-6 sm:p-8">
                <span className="service-icon-tile grid size-12 place-items-center rounded-2xl border" aria-hidden="true">
                  <Icon className="size-6" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold leading-tight tracking-tight">{problem.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{problem.text}</p>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-8 flex items-center gap-3 text-lg font-semibold">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-signal text-signal-foreground" aria-hidden="true">
            <ArrowRight className="size-4" />
          </span>
          One package closes all three gaps, in the right order.
        </Reveal>
      </section>

      {/* The three parts */}
      <section id="included" className="rule-t rule-b scroll-mt-24 bg-secondary/40">
        <div className="container-page py-16 md:py-24">
          <SectionIntro
            eyebrow="What’s included"
            title={<>Three parts, <Accent>one package.</Accent></>}
            text="Each part is a full service on its own. In the package they are planned together and delivered in the right order."
          />
          <div className="mt-12 space-y-16 md:mt-16 md:space-y-24">
            {BUNDLE.parts.map((part, index) => {
              const Icon = PART_ICONS[part.key];
              const Visual = PART_VISUALS[part.key];
              const flipped = index % 2 === 1;
              return (
                <Reveal key={part.key} as="article" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div className={flipped ? "lg:order-2" : undefined}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="service-icon-tile grid size-12 place-items-center rounded-2xl border" aria-hidden="true">
                        <Icon className="size-6" strokeWidth={1.7} />
                      </span>
                      <span className="service-chip inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold">
                        Part {index + 1} of {BUNDLE.parts.length}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">{part.title}</h3>
                    <p className="accent-text mt-2 font-serif text-xl italic">{part.tagline}</p>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{part.summary}</p>
                    <ul className="mt-6 space-y-3">
                      {part.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 leading-relaxed">
                          <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-signal text-signal-foreground" aria-hidden="true">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {part.tools.map((tool) => (
                        <li key={tool} className="pill rounded-full px-3 py-1.5 text-xs font-semibold">{tool}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={flipped ? "lg:order-1" : undefined}>
                    <Visual />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why one package */}
      <section className="container-page py-16 md:py-24">
        <SectionIntro
          eyebrow="Why one package"
          title={<>One specialist, one plan, <Accent>one result.</Accent></>}
          text="Hiring three people for three jobs means three briefs, three hand-offs and nobody looking at the whole picture."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {BUNDLE.reasons.map((reason, index) => (
            <Reveal key={reason.title} as="article" delay={index * 85} className="rounded-3xl border bg-card p-6 sm:p-8">
              <span className="process-journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-display text-xl font-bold leading-tight tracking-tight">{reason.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{reason.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 overflow-hidden rounded-[1.75rem] border bg-card shadow-soft">
          <div className="hidden grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)] border-b text-sm font-bold md:grid">
            <span className="p-5" aria-hidden="true" />
            <span className="p-5 text-muted-foreground">Three separate jobs</span>
            <span className="bg-secondary/70 p-5">{BUNDLE.name}</span>
          </div>
          <ul>
            {BUNDLE.comparison.rows.map((row) => (
              <li key={row.label} className="grid border-b last:border-b-0 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)]">
                <p className="px-5 pt-5 font-display font-bold md:p-5">{row.label}</p>
                <p className="flex items-start gap-2.5 px-5 pt-2 text-sm leading-relaxed text-muted-foreground md:p-5">
                  <X className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span><span className="font-semibold md:hidden">Separate: </span>{row.separate}</span>
                </p>
                <p className="flex items-start gap-2.5 px-5 pb-5 pt-2 text-sm font-medium leading-relaxed md:bg-secondary/40 md:p-5">
                  <Check className="mt-0.5 size-4 shrink-0 text-ring" strokeWidth={2.5} aria-hidden="true" />
                  <span><span className="font-semibold md:hidden">Package: </span>{row.bundle}</span>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-5 text-muted-foreground">
          Need only one part? Each one is also available on its own.{" "}
          <Link href="/services" className="link-arrow font-semibold text-foreground underline underline-offset-4">See the single services</Link>
        </p>
      </section>

      {/* Process */}
      <section className="ambient-grid-host container-page pb-16 md:pb-24">
        <AmbientGrid />
        <SectionHead eyebrow="Process" title="From first call to growth, in four steps" />
        <ol className="process-journey mt-10">
          {BUNDLE.process.map((step, index) => (
            <li key={step.title} className="process-journey-step">
              <span className="process-journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="process-journey-copy">
                <h3 className="process-step-title">{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <span className="process-journey-phase">PHASE {String(index + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* The offer: the free audit */}
      <section className="container-page pb-16 md:pb-24">
        <Reveal className="relative overflow-hidden rounded-3xl border border-[oklch(0.34_0.025_155/0.45)] bg-[oklch(0.235_0.035_155)] px-5 py-9 text-[oklch(0.96_0.008_95)] shadow-[0_24px_60px_-38px_oklch(0.18_0.025_155/0.55)] sm:px-8 sm:py-12 md:px-14 md:py-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_120%_at_0%_0%,oklch(0.9_0.17_128/0.16),transparent_68%),radial-gradient(ellipse_65%_100%_at_100%_100%,oklch(0.62_0.09_205/0.12),transparent_72%)]" />
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.90_0.17_128)] px-3 py-1.5 text-xs font-bold text-[oklch(0.20_0.035_255)]">
                {offer.eyebrow} · Free
              </span>
              <h2 className="text-reveal mt-4 text-3xl font-bold md:text-5xl">
                {offer.title} <span className="inline-block text-[oklch(90%_0.17_128)]">{offer.titleAccent}</span>
              </h2>
              <p className="mt-4 text-[oklch(0.82_0.012_150)] md:max-w-xl">{offer.text}</p>
              <ul className="mt-6 space-y-3">
                {offer.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[oklch(0.94_0.008_95)]">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[oklch(0.90_0.17_128)] text-[oklch(0.20_0.035_255)]" aria-hidden="true">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link href="/contact" className="btn btn-lg btn-signal cta-band-button w-full text-center sm:w-auto">
                  {offer.cta} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                </Link>
                <p className="flex items-center gap-2 text-sm text-[oklch(0.82_0.012_150)]">
                  <Clock className="size-4 shrink-0" aria-hidden="true" />
                  Replies within 24 hours
                </p>
              </div>
            </div>
            <AuditVisual />
          </div>
        </Reveal>
      </section>

      {/* Who it is for */}
      <section className="rule-t bg-secondary/40">
        <div className="container-page py-16 md:py-24">
          <SectionIntro
            eyebrow="Who it’s for"
            title={<>Built for stores at <Accent>every stage.</Accent></>}
            text="If one of these sounds like your store, the package fits."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {BUNDLE.audiences.map((audience, index) => {
              const Icon = AUDIENCE_ICONS[audience.key];
              return (
                <Reveal key={audience.title} as="article" delay={index * 85} className="hover-lift rounded-3xl border bg-card p-6 sm:p-8">
                  <span className="service-icon-tile grid size-12 place-items-center rounded-2xl border" aria-hidden="true">
                    <Icon className="size-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold leading-tight tracking-tight">{audience.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{audience.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who you work with */}
      <section className="container-page py-16 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Reveal>
            <Portrait
              alt="Portrait of Imran, the specialist behind the E-commerce Service Package"
              className="mx-auto aspect-[4/5] w-full max-w-[16rem] rounded-[2rem] bg-muted shadow-soft sm:max-w-sm lg:mx-0"
              priority={false}
            />
          </Reveal>
          <Reveal>
            <p className="eyebrow">Who you’ll work with</p>
            <h2 className="text-reveal mt-3 text-3xl font-bold md:text-5xl">
              One specialist behind your store, your data and <Accent>your ads.</Accent>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              I’m Imran, a web developer and digital marketer from {SITE.location}. I help e-commerce brands and service businesses build websites that convert, set up analytics they can trust, and run Google Ads that are profitable.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Most businesses lose money in the gaps: a slow store, broken tracking, or ads optimised on bad data. I close those gaps by handling the website, the tracking and the ads together.
            </p>
            <ul className="mt-6 space-y-3 text-sm font-medium">
              <li className="flex items-center gap-3"><MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />{SITE.location}</li>
              <li className="flex items-center gap-3"><Globe className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />Working with clients worldwide</li>
              <li className="flex items-center gap-3"><Clock className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />Replies within 24 hours</li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/about" className="btn btn-lg btn-outline w-full sm:w-auto">
                More about Imran <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page pb-6 md:pb-10">
        <SectionHead eyebrow="FAQ" title="Questions about the package" />
        <Faq items={BUNDLE.faqs} />
      </section>

      <CtaBand lead="Grow Your Store with" accent="Redesign, Tracking & Ads" button={offer.cta} />
    </>
  );
}
