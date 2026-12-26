import Link from "next/link";
import { BarChart3, Check, ChevronRight } from "lucide-react";
import { SERVICE_PAGE_COPY as copy, type ServicePage } from "@/data/pages/service-pages";
import type { Service } from "@/data/shared/services";
import { AmbientGlow } from "@/components/ui/Ambient";
import { Accent } from "@/components/ui/Accent";
import { SERVICE_ICONS } from "@/features/service-detail/service-visuals";
import { Button } from "@/components/ui/button";

/** Hero of a service page: breadcrumb, heading, the two buttons, the highlights and the "at a glance" card. */
export function ServiceDetailHero({ service, page }: { service: Service; page: ServicePage }) {
  const Icon = SERVICE_ICONS[service.slug] ?? BarChart3;
  const facts = [
    { label: copy.glance.bestFor, value: page.bestFor },
    { label: copy.glance.pricing, value: copy.glance.pricingValue },
    { label: copy.glance.firstStep, value: copy.glance.firstStepValue },
    { label: copy.glance.deliveredBy, value: copy.glance.deliveredByValue },
  ];

  return (
    <section className="bg-grid rule-b relative isolate overflow-hidden">
      <AmbientGlow />
      <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:py-20">
        <div>
          <nav aria-label={copy.breadcrumb.label} className="animate-rise mb-6">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground">
              <li><Link href="/" className="service-detail-hero-crumb">{copy.breadcrumb.home}</Link></li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li><Link href="/services" className="service-detail-hero-crumb">{copy.breadcrumb.services}</Link></li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="font-semibold text-foreground">{service.title}</li>
            </ol>
          </nav>
          <p className="eyebrow animate-rise">{page.label}</p>
          <h1 className="page-hero-title animate-title-settle mt-3 font-bold">
            {page.heading} <Accent inlineBlock>{page.headingAccent}</Accent>
          </h1>
          <p className="animate-rise mt-4 text-lg text-muted-foreground md:max-w-xl" style={{ animationDelay: "180ms" }}>{service.short}</p>
          <div className="animate-rise mt-6 flex flex-col flex-wrap gap-3 max-md:*:min-w-0 md:flex-row md:items-center" style={{ animationDelay: "270ms" }}>
            <Button href="/contact" variant="primary" size="lg" arrow="right" className="w-full md:w-auto">
              {copy.hero.primary}
            </Button>
            <Button href="#included" variant="outline" size="lg" className="w-full md:w-auto">{copy.hero.secondary}</Button>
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
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl border text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)" aria-hidden="true">
              <Icon className="size-6" strokeWidth={1.7} />
            </span>
            <div className="min-w-0">
              <p className="eyebrow">{copy.glance.eyebrow}</p>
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
              <dt className="font-semibold text-muted-foreground">{copy.glance.tools}</dt>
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
  );
}
