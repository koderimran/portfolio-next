import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, ArrowUpRight, BarChart3, Check, ChevronRight, Clock, Globe, LayoutTemplate, MapPin, Megaphone, MousePointerClick, ShoppingBag, Target, Unplug, Wallet } from "lucide-react";
import type { ComponentType } from "react";
import { BUNDLE } from "@/data/ecommerce-service-package";
import { servicePage, type ServicePage } from "@/data/service-pages";
import { SERVICES, type Service, SERVICE_PACKAGES, SERVICE_PROCESSES } from "@/data/services";
import { SITE } from "@/data/site";
import { breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, pageMetadata, serviceId, serviceJsonLd, servicePath, webPageJsonLd } from "@/lib/seo";
import { Faq } from "@/components/sections/Faq";
import { SectionHead } from "@/components/sections/SectionHead";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { CtaBand } from "@/components/sections/CtaBand";
import { AmbientGlow, AmbientGrid } from "@/components/ui/Ambient";
import { Reveal } from "@/components/ui/Reveal";
import { AdsVisual, RedesignVisual, TrackingVisual, WebsiteVisual } from "@/components/ui/BundleVisuals";
import { JsonLd } from "@/components/ui/JsonLd";

type Params = { slug: string };

/**
 * One page per service: /services/<slug>, for slugs in SERVICES (site.ts). Every slug is built at build time
 * (generateStaticParams) and a slug that is not a service is a real 404 (dynamicParams = false, and notFound() as a
 * second guard), so crawlers get the status code and not a soft 404.
 */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata(servicePath(service.slug));
}

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "web-analytics-tracking": BarChart3,
  "ads-management-optimization": Megaphone,
  "shopify-design-tracking-ads": ShoppingBag,
  "wordpress-design-tracking-ads": LayoutTemplate,
};
const SERVICE_VISUALS: Record<string, ComponentType> = {
  "web-analytics-tracking": TrackingVisual,
  "ads-management-optimization": AdsVisual,
  "shopify-design-tracking-ads": RedesignVisual,
  "wordpress-design-tracking-ads": WebsiteVisual,
};
const PROBLEM_ICONS = [Unplug, Target, MousePointerClick] as const;

const Accent = ({ children }: { children: string }) => <em className="accent-text inline-block font-serif font-medium italic">{children}</em>;

/**
 * Order: hero with an "at a glance" card, the short answer (what it is, what you get), the problems it solves,
 * what is included, the process, the three packages, who it is for, why work with Imran, the other services,
 * FAQ, closing call to action. What a service includes comes from SERVICES, the packages and the steps from
 * Sections.tsx, everything else from SERVICE_PAGES (src/lib/service-pages.ts).
 */
function ServicePageView({ service, page }: { service: Service; page: ServicePage }) {
  const Icon = SERVICE_ICONS[service.slug] ?? BarChart3;
  const Visual = SERVICE_VISUALS[service.slug] ?? TrackingVisual;
  const packages = SERVICE_PACKAGES[service.slug] ?? [];
  const steps = SERVICE_PROCESSES[service.slug] ?? [];
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  const facts = [
    { label: "Best for", value: page.bestFor },
    { label: "Pricing", value: "Scope-based quote, confirmed after a free call" },
    { label: "First step", value: "Free 30-minute audit" },
    { label: "Delivered by", value: "Imran · Dhaka, Bangladesh · clients worldwide" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-grid rule-b ambient-host">
        <AmbientGlow />
        <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="animate-rise mb-6">
              <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground">
                <li><Link href="/" className="hover:text-foreground">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
                <li><Link href="/services" className="hover:text-foreground">Services</Link></li>
                <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
                <li aria-current="page" className="font-semibold text-foreground">{service.title}</li>
              </ol>
            </nav>
            <p className="eyebrow animate-rise">{page.label}</p>
            <h1 className="page-hero-title title-settle mt-3 font-bold">
              {page.heading} <Accent>{page.headingAccent}</Accent>
            </h1>
            <p className="animate-rise mt-4 text-lg text-muted-foreground md:max-w-xl" style={{ animationDelay: "180ms" }}>{service.short}</p>
            <div className="page-hero-actions animate-rise mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center" style={{ animationDelay: "270ms" }}>
              <Link href="/contact" className="btn btn-lg btn-signal w-full md:w-auto">
                Get a free audit <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
              <a href="#included" className="btn btn-lg btn-outline w-full md:w-auto">See what’s included</a>
            </div>
            <ul className="animate-rise mt-7 grid max-w-md grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-medium" style={{ animationDelay: "360ms" }}>
              {page.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-ring" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="animate-rise rounded-[1.75rem] border bg-card p-5 shadow-soft sm:p-7" style={{ animationDelay: "240ms" }}>
            <div className="flex items-center gap-3.5">
              <span className="service-icon-tile grid size-12 shrink-0 place-items-center rounded-2xl border" aria-hidden="true">
                <Icon className="size-6" strokeWidth={1.7} />
              </span>
              <div className="min-w-0">
                <p className="eyebrow">At a glance</p>
                <p className="mt-1 font-display text-lg font-bold leading-tight">{service.title}</p>
              </div>
            </div>
            <dl className="mt-5 divide-y text-sm">
              {facts.map((fact) => (
                <div key={fact.label} className="grid gap-1 py-3.5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="font-semibold text-muted-foreground">{fact.label}</dt>
                  <dd className="font-medium leading-relaxed">{fact.value}</dd>
                </div>
              ))}
              <div className="grid gap-2 py-3.5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-semibold text-muted-foreground">Tools</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {service.tools.map((tool) => <li key={tool} className="pill rounded-full px-3 py-1.5 text-xs font-semibold">{tool}</li>)}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* The short answer */}
      <section className="container-page py-16 md:py-20">
        <SectionIntro eyebrow="The short answer" title={page.overviewTitle} text={service.answer} />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {service.outcomes.map((outcome, index) => (
            <Reveal key={outcome} as="article" delay={index * 85} className="hover-lift rounded-3xl border bg-card p-6 sm:p-8">
              <span className="grid size-9 place-items-center rounded-full bg-signal text-signal-foreground" aria-hidden="true">
                <Check className="size-4" strokeWidth={3} />
              </span>
              <p className="eyebrow mt-5">What you get · {String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight">{outcome}</h3>
            </Reveal>
          ))}
        </div>
      </section>

      {/* The problems */}
      <section className="rule-t rule-b bg-secondary/40">
        <div className="container-page py-16 md:py-24">
          <SectionIntro
            eyebrow="The problem"
            title={<>Common problems <Accent>this solves.</Accent></>}
            text="If one of these sounds familiar, this service is built for it."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {page.problems.map((problem, index) => {
              const ProblemIcon = PROBLEM_ICONS[index % PROBLEM_ICONS.length] ?? Target;
              return (
                <Reveal key={problem.title} as="article" delay={index * 85} className="hover-lift rounded-3xl border bg-card p-6 sm:p-8">
                  <span className="service-icon-tile grid size-12 place-items-center rounded-2xl border" aria-hidden="true">
                    <ProblemIcon className="size-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold leading-tight tracking-tight">{problem.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{problem.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* What is included */}
      <section id="included" className="container-page scroll-mt-24 py-16 md:py-24">
        <SectionIntro
          eyebrow="What’s included"
          title={<>Everything the service <Accent>covers.</Accent></>}
          text="Each item below is part of the service. The exact scope is confirmed in your quote."
        />
        <Reveal className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="service-icon-tile grid size-12 place-items-center rounded-2xl border" aria-hidden="true">
                <Icon className="size-6" strokeWidth={1.7} />
              </span>
              <span className="service-chip inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold">{service.deliverables.length} deliverables</span>
            </div>
            <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">{service.title}</h3>
            <ul className="mt-6 space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-relaxed">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-signal text-signal-foreground" aria-hidden="true">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <Visual />
        </Reveal>
      </section>

      {/* Process */}
      <section className="ambient-grid-host container-page pb-16 md:pb-24">
        <AmbientGrid />
        <SectionHead eyebrow="Process" title="From first call to launch, in four steps" />
        <ol className="process-journey mt-10">
          {steps.map((step, index) => (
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

      {/* Packages */}
      <section className="rule-t rule-b bg-secondary/40">
        <div className="container-page py-16 md:py-24">
          <SectionIntro
            eyebrow="Flexible packages"
            title={<>Three ways to <Accent>get started.</Accent></>}
            text="Pick the package that fits your stage. Every project is a scope-based quote, and the final deliverables are confirmed before work begins."
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {packages.map((item, index) => (
              <Reveal key={item.name} as="article" delay={index * 85} className="flex flex-col rounded-3xl border bg-card p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{item.name}</h3>
                  <span className="service-chip inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold">Package {index + 1}</span>
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.summary}</p>
                <ul className="mt-5 space-y-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <Check className="mt-0.5 size-4 shrink-0 text-ring" strokeWidth={2.5} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto flex items-center gap-2.5 pt-6 text-sm font-medium">
                  <Wallet className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  Scope-based quote
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-lg btn-ink w-full sm:w-auto">
              Request a quote <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Who it is for */}
      <section className="container-page py-16 md:py-24">
        <SectionIntro
          eyebrow="Who it’s for"
          title={<>Made for businesses <Accent>like yours.</Accent></>}
          text={page.bestFor}
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {page.audiences.map((audience, index) => (
            <Reveal key={audience.title} as="article" delay={index * 85} className="hover-lift rounded-3xl border bg-card p-6 sm:p-8">
              <span className="process-journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-display text-xl font-bold leading-tight tracking-tight">{audience.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{audience.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why Imran */}
      <section className="rule-t rule-b bg-secondary/40">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <Reveal>
              <p className="eyebrow">Who you’ll work with</p>
              <h2 className="text-reveal mt-3 text-3xl font-bold md:text-5xl">
                One specialist, <Accent>start to finish.</Accent>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                I’m Imran, a web developer and digital marketer from {SITE.location}. I help e-commerce brands and service businesses build websites that convert, set up analytics they can trust, and run Google Ads that are profitable.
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
            <div className="grid gap-5">
              {page.reasons.map((reason, index) => (
                <Reveal key={reason.title} as="article" delay={index * 85} className="flex gap-5 rounded-3xl border bg-card p-6 sm:p-7">
                  <span className="process-journey-number shrink-0" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold leading-tight tracking-tight">{reason.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{reason.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Other services: links between the pages */}
      <section className="container-page py-16 md:py-24">
        <SectionIntro
          eyebrow="More services"
          title={<>Explore the rest of <Accent>the work.</Accent></>}
          text="Each service works on its own. Together they cover your website, your data and your ads."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {others.map((other, index) => {
            const OtherIcon = SERVICE_ICONS[other.slug] ?? BarChart3;
            return (
              <Reveal key={other.slug} as="article" delay={index * 85} className="hover-lift flex flex-col rounded-3xl border bg-card p-6">
                <span className="service-icon-tile grid size-11 place-items-center rounded-2xl border" aria-hidden="true">
                  <OtherIcon className="size-5" strokeWidth={1.7} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold leading-tight tracking-tight">{other.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{other.short}</p>
                <Link href={`/services/${other.slug}`} className="link-arrow mt-auto pt-5 font-semibold text-foreground">
                  View service <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" />
                </Link>
              </Reveal>
            );
          })}
          <Reveal as="article" delay={others.length * 85} className="hover-lift flex flex-col rounded-3xl border bg-card p-6">
            <span className="service-icon-tile grid size-11 place-items-center rounded-2xl border" aria-hidden="true">
              <ShoppingBag className="size-5" strokeWidth={1.7} />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold leading-tight tracking-tight">{BUNDLE.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Website redesign, tracking and ads for an online store, delivered together as one package.</p>
            <Link href={BUNDLE.path} className="link-arrow mt-auto pt-5 font-semibold text-foreground">
              View package <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page pb-6 md:pb-10">
        <SectionHead eyebrow="FAQ" title={`Questions about ${page.label}`} />
        <Faq items={page.faqs} />
      </section>

      <CtaBand lead="Let’s Work on Your" accent={page.label} button="Get a free audit" />
    </>
  );
}

export default async function ServicePageRoute({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  const page = servicePage(slug);
  if (!service || !page) notFound();

  const path = servicePath(service.slug);
  const jsonLd = [
    webPageJsonLd(path, "WebPage", { mainEntity: { "@id": serviceId(service.slug) }, breadcrumb: { "@id": breadcrumbId(path) } }),
    breadcrumbJsonLd(path, service.title, { name: "Services", path: "/services" }),
    serviceJsonLd(service),
    faqPageJsonLd(page.faqs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageView service={service} page={page} />
    </>
  );
}
