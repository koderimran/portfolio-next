import type { ReactNode } from "react";
import { BarChart3, CalendarCheck, Check, Clock, LayoutTemplate, Megaphone, ShoppingBag, Smartphone, Wallet } from "lucide-react";

/**
 * Illustrations for the package page (the Shopify, tracking and ads ones are also used by the
 * service pages, and WebsiteVisual is made for the WordPress service page). They are drawn in markup (no image files), from the
 * site's own colour tokens, so they follow the light and dark theme and weigh nothing.
 *
 * They are wireframes on purpose: grey bars stand in for text and there are no numbers, charts with values or
 * results, because none of that is real data. Only real names appear (GA4 event names, Google Ads campaign
 * types, the tools the service uses). Every visual is decorative: aria-hidden, the text next to it says it all.
 */

/** A grey line that stands in for a line of text. */
function Bar({ className = "" }: { className?: string }) {
  return <span className={`block h-2 rounded-full bg-foreground/10 ${className}`} />;
}

/** Browser window: three dots, an address bar and whatever the window shows. */
function BrowserFrame({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-2xl border bg-card shadow-soft ${className}`}>
      <div className="flex items-center gap-3 border-b bg-muted/60 px-3 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="size-2 rounded-full bg-foreground/15" />
        </span>
        <span className="h-4 flex-1 rounded-full border bg-background" />
      </div>
      {children}
    </div>
  );
}

/** One product in a store grid: picture, name line, price line. */
function ProductTile({ tone = "muted" }: { tone?: "muted" | "accent" }) {
  return (
    <div className="rounded-xl border bg-background p-2">
      <div className={`aspect-square rounded-lg ${tone === "accent" ? "bg-accent" : "bg-muted"}`} />
      <Bar className="mt-2 w-4/5" />
      <Bar className="mt-1.5 w-2/5" />
    </div>
  );
}

/** A small label sitting on a card or window. */
function Tag({ children, tone = "plain", className = "" }: { children: ReactNode; tone?: "plain" | "ink" | "signal"; className?: string }) {
  const tones = {
    plain: "border bg-card text-muted-foreground",
    ink: "border border-transparent bg-ink text-ink-foreground",
    signal: "border border-transparent bg-signal text-signal-foreground",
  } as const;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}

/** A tick in a lime disc: "this one is done and tested". */
function Tick({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-4 shrink-0 place-items-center rounded-full bg-signal text-signal-foreground ${className}`}>
      <Check className="size-2.5" strokeWidth={3} />
    </span>
  );
}

/** Soft panel behind a visual: the page grid on a tinted sage surface. */
function Panel({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`bg-grid relative overflow-hidden rounded-[1.75rem] border dark:bg-secondary/60 ${className}`}>{children}</div>;
}

/** Hero: the redesigned store with the tracking and the ads cards floating over it. */
export function BundleHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem] pb-14 pt-9" aria-hidden="true">
      <Tag tone="ink" className="absolute left-3 top-1.5 z-10">
        <LayoutTemplate className="size-3" /> Redesign
      </Tag>
      <BrowserFrame>
        <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-4 p-4 sm:p-5">
          <div>
            <Bar className="h-3 w-4/5" />
            <Bar className="mt-2.5 w-full" />
            <Bar className="mt-1.5 w-2/3" />
            <span className="mt-4 inline-block h-7 w-24 rounded-full bg-signal" />
          </div>
          <div className="aspect-[5/4] rounded-xl bg-gradient-to-br from-accent to-secondary" />
        </div>
        <div className="grid grid-cols-3 gap-3 border-t p-4 sm:p-5">
          <ProductTile tone="accent" />
          <ProductTile />
          <ProductTile />
        </div>
      </BrowserFrame>

      <div className="animate-bundle-float motion-reduce:animate-none absolute right-0 top-0 z-10 w-[48%] rounded-2xl border bg-card p-3 shadow-soft sm:p-3.5">
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="grid size-6 place-items-center rounded-lg border text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)">
            <BarChart3 className="size-3.5" strokeWidth={1.8} />
          </span>
          Tracking
        </div>
        <ul className="mt-2.5 space-y-1.5 font-mono text-[11px] text-muted-foreground">
          {["view_item", "add_to_cart", "purchase"].map((event) => (
            <li key={event} className="flex items-center justify-between gap-2">
              <span className="truncate">{event}</span>
              <Tick />
            </li>
          ))}
        </ul>
      </div>

      <div className="animate-bundle-float-late motion-reduce:animate-none absolute bottom-0 left-0 z-10 w-[52%] rounded-2xl border bg-card p-3 shadow-soft sm:p-3.5">
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="grid size-6 place-items-center rounded-lg border text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)">
            <Megaphone className="size-3.5" strokeWidth={1.8} />
          </span>
          Google Ads
        </div>
        <div className="mt-3 flex h-8 items-end gap-1.5">
          {[38, 62, 48, 80, 58, 70].map((height, index) => (
            <span key={index} className={`flex-1 rounded-sm ${index === 3 ? "bg-signal" : "bg-foreground/15"}`} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Part 1: the same store before and after the redesign, plus the phone view. */
export function RedesignVisual() {
  return (
    <Panel className="p-4 sm:p-6">
      <div aria-hidden="true">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="rounded-2xl border bg-muted/80 p-3">
            <Tag>Before</Tag>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {["h-9", "h-5", "h-7", "h-6", "h-9", "h-5", "h-8", "h-6", "h-7"].map((height, index) => (
                <span key={index} className={`${height} rounded-md bg-foreground/10`} />
              ))}
            </div>
            <Bar className="mt-3 w-full" />
            <Bar className="mt-1.5 w-5/6" />
            <Bar className="mt-1.5 w-2/3" />
            <span className="mt-3 inline-block h-5 w-14 rounded-full bg-foreground/15" />
          </div>
          <div className="relative rounded-2xl border bg-card p-3 shadow-soft ring-1 ring-ring/25">
            <Tag tone="signal">After</Tag>
            <div className="mt-3 aspect-[16/9] rounded-lg bg-gradient-to-br from-accent to-secondary" />
            <Bar className="mt-3 h-2.5 w-3/4" />
            <Bar className="mt-1.5 w-1/2" />
            <span className="mt-3 inline-block h-6 w-20 rounded-full bg-signal" />
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <span className="aspect-[4/3] rounded-md bg-muted" />
              <span className="aspect-[4/3] rounded-md bg-muted" />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
          <Tag><Clock className="size-3" /> Speed</Tag>
          <Tag><Smartphone className="size-3" /> Mobile</Tag>
          <Tag><ShoppingBag className="size-3" /> Checkout</Tag>
        </div>
      </div>
    </Panel>
  );
}

/** Part 2: shopper events go through Tag Manager to GA4, Google Ads and Meta, each one tested. */
export function TrackingVisual() {
  return (
    <Panel className="p-4 sm:p-6">
      <div aria-hidden="true">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Shopper events</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {["view_item", "add_to_cart", "begin_checkout", "purchase"].map((event) => (
            <li key={event} className="flex items-center justify-between gap-3 rounded-xl border bg-card px-3 py-2.5 font-mono text-xs">
              <span className="truncate">{event}</span>
              <Tick />
            </li>
          ))}
        </ul>

        <div className="my-3 flex justify-center">
          <span className="h-5 w-px bg-foreground/25" />
        </div>
        <div className="flex justify-center">
          <Tag tone="ink" className="px-3.5 py-2 text-xs">Google Tag Manager</Tag>
        </div>
        <div className="my-3 flex justify-center">
          <span className="h-5 w-px bg-foreground/25" />
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {["GA4", "Google Ads", "Meta CAPI"].map((destination) => (
            <div key={destination} className="rounded-xl border bg-card px-2 py-3 text-center text-xs font-bold shadow-soft sm:text-sm">
              {destination}
              <Bar className="mx-auto mt-2 w-3/5" />
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/** Part 3: three campaign types fed by clean conversion data and a healthy product feed. */
export function AdsVisual() {
  return (
    <Panel className="p-4 sm:p-6">
      <div aria-hidden="true">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Google Ads account</p>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
          {["Search", "Shopping", "Performance Max"].map((campaign, index) => (
            <div key={campaign} className="rounded-xl border bg-card p-2.5 shadow-soft sm:p-3">
              <span className="grid size-7 place-items-center rounded-lg border text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)">
                <Megaphone className="size-3.5" strokeWidth={1.8} />
              </span>
              <p className="mt-2.5 text-[11px] font-bold leading-tight sm:text-xs">{campaign}</p>
              <Bar className="mt-2 w-full" />
              <Bar className="mt-1.5 w-3/5" />
              <span className={`mt-2.5 block h-1.5 rounded-full ${index === 1 ? "bg-signal" : "bg-foreground/10"}`} />
            </div>
          ))}
        </div>

        <div className="my-3 flex justify-center">
          <span className="h-5 w-px bg-foreground/25" />
        </div>

        <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
          <div className="flex items-center gap-2.5 rounded-xl border bg-card px-3 py-2.5 text-xs font-semibold">
            <Tick />
            Clean conversion data
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border bg-card px-3 py-2.5 text-xs font-semibold">
            <Tick />
            Merchant Center feed
          </div>
        </div>
      </div>
    </Panel>
  );
}

/** WordPress service page: a business website made of layout blocks, with the checks that matter. */
export function WebsiteVisual() {
  return (
    <Panel className="p-4 sm:p-6">
      <div aria-hidden="true">
        <BrowserFrame>
          <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
            <Bar className="h-2.5 w-14" />
            <span className="hidden flex-1 items-center justify-center gap-3 sm:flex">
              <Bar className="w-8" />
              <Bar className="w-8" />
              <Bar className="w-8" />
            </span>
            <span className="h-5 w-14 rounded-full bg-signal" />
          </div>
          <div className="grid grid-cols-[1.1fr_0.9fr] items-center gap-4 p-4 sm:p-5">
            <div>
              <Bar className="h-3 w-4/5" />
              <Bar className="mt-2.5 w-full" />
              <Bar className="mt-1.5 w-2/3" />
              <span className="mt-4 inline-block h-7 w-24 rounded-full bg-signal" />
            </div>
            <div className="aspect-[5/4] rounded-xl bg-gradient-to-br from-accent to-secondary" />
          </div>
          <div className="grid grid-cols-3 gap-3 border-t p-4 sm:p-5">
            {[0, 1, 2].map((block) => (
              <div key={block} className="rounded-xl border bg-background p-2.5">
                <span className="block size-6 rounded-lg bg-accent" />
                <Bar className="mt-2.5 w-4/5" />
                <Bar className="mt-1.5 w-3/5" />
              </div>
            ))}
          </div>
        </BrowserFrame>

        <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
          <Tag><Smartphone className="size-3" /> Responsive</Tag>
          <Tag><Check className="size-3" /> Forms tracked</Tag>
          <Tag><ShoppingBag className="size-3" /> WooCommerce</Tag>
        </div>
      </div>
    </Panel>
  );
}

/**
 * The free audit as a paper report: always light, because it sits on the dark offer band in both themes
 * (the band uses fixed colours, like CtaBand).
 */
export function AuditVisual() {
  const rows = [
    { label: "Store review", Icon: LayoutTemplate },
    { label: "Tracking check", Icon: BarChart3 },
    { label: "Ads review", Icon: Megaphone },
  ];
  return (
    <div className="relative mx-auto w-full max-w-sm" aria-hidden="true">
      <div className="rounded-3xl bg-[oklch(0.985_0.006_95)] p-5 text-[oklch(0.22_0.025_255)] shadow-[0_30px_60px_-30px_oklch(0.1_0.02_155/0.7)] sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-bold">
            <CalendarCheck className="size-4" /> Free audit
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[oklch(0.90_0.17_128)] px-2.5 py-1 text-[11px] font-bold leading-none text-[oklch(0.20_0.035_255)]">
            <Clock className="size-3" /> 30 min
          </span>
        </div>
        <ul className="mt-5 space-y-3">
          {rows.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-3 rounded-2xl border border-[oklch(0.9_0.01_135)] bg-white px-3.5 py-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[oklch(0.94_0.035_132)] text-[oklch(0.29_0.045_145)]">
                <Icon className="size-4" strokeWidth={1.8} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold leading-tight">{label}</span>
                <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-[oklch(0.92_0.008_135)]" />
              </span>
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[oklch(0.90_0.17_128)] text-[oklch(0.20_0.035_255)]">
                <Check className="size-3" strokeWidth={3} />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-[oklch(0.235_0.035_155)] px-3.5 py-3 text-sm font-semibold text-[oklch(0.96_0.008_95)]">
          <Wallet className="size-4 shrink-0 text-[oklch(0.90_0.17_128)]" />
          One scope-based quote
        </div>
      </div>
    </div>
  );
}
