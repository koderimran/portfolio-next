"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, BarChart3, Megaphone, ShoppingBag, LayoutTemplate, Check, ListChecks, X } from "lucide-react";
import { SERVICES, SERVICE_PACKAGES } from "@/data/shared/services";
import { SERVICE_PANEL } from "@/data/pages/services";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { cn, fill } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import styles from "./ServiceGrid.module.css";

const ICONS = [BarChart3, Megaphone, ShoppingBag, LayoutTemplate];
const { packages: pkgCopy, compare: cmpCopy } = SERVICE_PANEL;

function ServicePackagePanel({ service, index }: { service: (typeof SERVICES)[number]; index: number }) {
  const [selected, setSelected] = useState(1);
  const [compareOpen, setCompareOpen] = useState(false);
  const dialogRef = useRef<HTMLElement>(null);
  const compareButtonRef = useRef<HTMLButtonElement>(null);
  const rawPackages = SERVICE_PACKAGES[service.slug] ?? SERVICE_PACKAGES["web-analytics-tracking"];
  // Expand "Everything in ..." so each package shows its complete included task list.
  const packages = rawPackages.map((item, i) => ({
    ...item,
    features: [
      ...rawPackages.slice(0, i).flatMap((previous) => previous.features.filter((feature) => !feature.startsWith("Everything in "))),
      ...item.features.filter((feature) => !feature.startsWith("Everything in ")),
    ],
  }));
  const comparisonTasks = [...new Set(packages.flatMap((item) => item.features))];
  const ServiceIcon = ICONS[index] ?? BarChart3;

  useEffect(() => {
    if (!compareOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    const focusable = dialog?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCompareOpen(false);
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      compareButtonRef.current?.focus();
    };
  }, [compareOpen]);

  return (
    <ServiceCard id={`service-${service.slug}`} delay={index * 80} className={cn(styles.panel, "group relative isolate pt-8 scroll-mt-28 overflow-hidden bg-card")}>
      <span className="pointer-events-none absolute right-6 top-5 z-0 select-none font-display text-[4.5rem] font-black leading-none tracking-[-0.09em] text-foreground/[0.055] sm:hidden" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      <div className="px-6 pt-6 pb-3 md:px-9 md:pt-7 md:pb-4">
        <div className="relative flex items-center gap-4 md:gap-5">
          <span className="pointer-events-none absolute right-0 top-1/2 z-0 hidden -translate-y-1/2 select-none font-display text-[4.5rem] font-black leading-none tracking-[-0.09em] text-foreground/[0.055] sm:block sm:text-[5.5rem]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div className="hidden size-14 shrink-0 items-center justify-center rounded-2xl border shadow-sm sm:flex sm:size-16 text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)" aria-hidden="true">
            <ServiceIcon className="size-7 sm:size-8" strokeWidth={1.7} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="mb-1.5 text-xs font-medium text-muted-foreground">{SERVICE_PANEL.tagline}</p>
            <h2 className="text-reveal relative z-10 text-foreground max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight sm:pr-28 sm:text-4xl">{service.title}</h2>
          </div>
        </div>
      </div>
      <div className="grid gap-8 px-6 pt-3 pb-6 md:grid-cols-[minmax(0,1.12fr)_minmax(19rem,0.88fr)] md:gap-10 md:px-9 md:pt-4 md:pb-9 lg:gap-14">
        <div className="min-w-0">
          <p className="eyebrow mb-2">{SERVICE_PANEL.aboutLabel}</p>
          <h3 className="text-reveal text-2xl font-bold leading-tight md:max-w-2xl">{service.short}</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground md:max-w-2xl">{service.answer}</p>
          <Link href={`/services/${service.slug}`} className="link-arrow mt-5 inline-flex font-semibold text-foreground underline underline-offset-4">
            {SERVICE_PANEL.fullPage} <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>

          <div className="mt-7 space-y-6">
            <div>
              <h4 className="text-sm font-bold">{SERVICE_PANEL.included}</h4>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-ring" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold">{SERVICE_PANEL.outcomes}</h4>
              <ul className="mt-4 space-y-3">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-ring" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold">{SERVICE_PANEL.tools}</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.tools.map((tool) => <span key={tool} className="pill rounded-full px-3 py-1.5 text-xs font-semibold">{tool}</span>)}
              </div>
            </div>
          </div>
        </div>

        <aside className="min-w-0 self-start rounded-2xl border bg-background p-4 md:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="eyebrow">{pkgCopy.eyebrow}</p>
              <h3 className="mt-1 text-xl font-bold">{pkgCopy.title}</h3>
            </div>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{pkgCopy.count}</span>
          </div>
          <div className="mt-5 grid grid-cols-3 rounded-xl bg-muted p-1" role="group" aria-label={fill(pkgCopy.groupLabel, { service: service.title })}>
            {packages.map((item, i) => (
              <button key={item.name} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)} className={`rounded-lg px-2 py-2.5 text-xs font-bold transition sm:text-sm ${selected === i ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
                {item.name}
              </button>
            ))}
          </div>
          <div className="min-h-[16rem] pt-5" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{fill(pkgCopy.packageLabel, { name: packages[selected].name })}</p>
            <h4 className="mt-2 text-xl font-bold">{packages[selected].summary}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{pkgCopy.quote}</p>
            <ul className="mt-5 space-y-3">
              {packages[selected].features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed">
                  <Check className="mt-0.5 size-4 shrink-0 text-ring" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-5 grid gap-2 pt-4">
            <Button ref={compareButtonRef} type="button" onClick={() => setCompareOpen(true)} aria-haspopup="dialog" aria-expanded={compareOpen} variant="outline" size="lg" className="w-full">{pkgCopy.compare} <ListChecks className="size-4" aria-hidden="true" /></Button>
            <Button href="/contact" variant="secondary" size="lg" arrow="up-right" className="w-full">
              {pkgCopy.request}
            </Button>
          </div>
        </aside>
      </div>
      <div aria-hidden="true" className="rule-t w-full" />

      {compareOpen && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-3 backdrop-blur-md sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) setCompareOpen(false); }}>
          <section ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={`compare-title-${service.slug}`} aria-describedby={`compare-description-${service.slug}`} tabIndex={-1} className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:rounded-3xl">
            <div className="flex shrink-0 items-start justify-between gap-4 border-b px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <p className="eyebrow">{cmpCopy.eyebrow}</p>
                <h3 id={`compare-title-${service.slug}`} className="mt-1.5 text-lg font-bold tracking-tight sm:text-xl">{cmpCopy.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{service.title}</p>
              </div>
              <button type="button" onClick={() => setCompareOpen(false)} aria-label={cmpCopy.close} className="grid size-9 shrink-0 place-items-center rounded-full border text-xl text-muted-foreground transition hover:bg-muted hover:text-foreground">×</button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto px-4 py-4 sm:px-7 sm:py-5">
              <div className="overflow-x-auto rounded-xl border">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead className="bg-muted/70">
                  <tr>
                    <th scope="col" className="w-[46%] px-4 py-4 text-xs font-bold uppercase tracking-wide text-muted-foreground">{cmpCopy.tasks}</th>
                    {packages.map((item, i) => (
                      <th key={item.name} scope="col" className={`px-3 py-4 text-center text-sm font-bold ${i === selected ? "bg-accent/50 text-foreground" : ""}`}>{item.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonTasks.map((task, rowIndex) => (
                    <tr key={task} className={rowIndex % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                      <th scope="row" className="border-t px-4 py-3 text-left text-xs font-medium leading-relaxed sm:text-sm">{task}</th>
                      {packages.map((item, i) => {
                        const included = item.features.includes(task);
                        return (
                          <td key={item.name} className={`border-t px-3 py-3 text-center ${i === selected ? "bg-accent/20" : ""}`}>
                            <span className={`inline-flex size-7 items-center justify-center rounded-full text-base font-bold ${included ? "text-ring" : "text-muted-foreground/50"}`} aria-label={included ? cmpCopy.included : cmpCopy.notIncluded}>{included ? "✓" : "×"}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
              <p id={`compare-description-${service.slug}`} className="mt-3 text-xs leading-relaxed text-muted-foreground">{cmpCopy.note}</p>
            </div>
            <div className="flex shrink-0 flex-col-reverse gap-2 border-t bg-card px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
              <Button type="button" onClick={() => setCompareOpen(false)} variant="outline" size="sm">{cmpCopy.closeButton} <X className="size-4" aria-hidden="true" /></Button>
              <Button href="/contact" variant="secondary" size="sm" arrow="up-right">{cmpCopy.request}</Button>
            </div>
          </section>
        </div>,
        document.body,
      )}
    </ServiceCard>
  );
}

export function ServiceGrid({ detailed = false }: { detailed?: boolean }) {
  if (detailed) {
    return <div className="grid grid-cols-[minmax(0,1fr)] gap-0">{SERVICES.map((service, index) => <ServicePackagePanel key={service.slug} service={service} index={index} />)}</div>;
  }

  return (
    <div className="mt-12 grid gap-5 md:grid-cols-2">
      {SERVICES.map((s, i) => {
        const Icon = ICONS[i % ICONS.length] ?? Megaphone;
        return (
          <Reveal as="article" key={s.slug} delay={i * 90} className="group hover-lift scroll-mt-24 rounded-3xl border bg-card p-8">
            <div className="flex items-start justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground"><Icon className="size-6" /></span>
              <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
            </div>
            <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
            <p className="mt-3 text-muted-foreground">{s.short}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.outcomes.map((outcome) => <li key={outcome} className="pill rounded-full px-3 py-1 text-xs font-semibold">{outcome}</li>)}
            </ul>
            <Link href={`/services/${s.slug}`} className="link-arrow mt-6">{SERVICE_PANEL.card.explore} <ArrowUpRight className="size-4" /></Link>
          </Reveal>
        );
      })}
    </div>
  );
}
