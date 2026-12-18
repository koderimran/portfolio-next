import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { REVIEWS, REVIEWS_SECTION } from "@/data/shared/testimonials";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Reviews.module.css";

/**
 * The reviews block: a heading, a call to action and two lanes of review cards that drift in opposite directions
 * (the motion is in Reviews.module.css). The card is a frosted glass pane by default. `tone="paper"` is the solid card of
 * the home page in the light theme (a sage card with a visible edge); in the dark theme both look the same.
 */
export function Reviews({ tone = "glass" }: { tone?: "glass" | "paper" }) {
  const topLane = [...REVIEWS, ...REVIEWS];
  const bottomOrder = [...REVIEWS.slice(2), ...REVIEWS.slice(0, 2)];
  const bottomLane = [...bottomOrder, ...bottomOrder];
  // Both strings stay whole so Tailwind can read every class in them.
  const card =
    "flex h-[12.5rem] w-[17.5rem] shrink-0 flex-col rounded-[1.35rem] border border-foreground/10 bg-white/80 p-5 text-foreground shadow-[0_18px_48px_-34px_oklch(0.25_0.06_145/0.25)] backdrop-blur-md sm:w-[18rem] dark:bg-white/[0.055] dark:shadow-[0_20px_55px_-34px_oklch(0_0_0/0.7)]";
  const paperCard =
    "not-dark:border-border not-dark:bg-[color-mix(in_oklab,var(--card)_96%,var(--secondary))] not-dark:shadow-[0_14px_38px_-30px_oklch(0.22_0.025_255/0.28)]";
  const cardClass = tone === "paper" ? `${card} ${paperCard}` : card;

  const reviewCard = (review: (typeof REVIEWS)[number], key: string, duplicate: boolean) => (
    <figure key={key} aria-hidden={duplicate} className={cardClass}>
      <div className="flex items-center justify-between">
        <span className="text-sm tracking-[0.16em] text-[oklch(0.43_0.085_145)] dark:text-[oklch(90%_0.17_128)]" aria-label={REVIEWS_SECTION.starsLabel}>★★★★★</span>
        <span aria-hidden="true" className="font-serif text-4xl leading-none text-[oklch(90%_0.17_128)]">“</span>
      </div>
      <blockquote className="mt-3 line-clamp-3 flex-1 font-display text-sm leading-[1.6] text-foreground/75">“{review.text}”</blockquote>
      <figcaption className="mt-3 flex items-center gap-3 border-t border-foreground/10 pt-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent font-display text-xs font-extrabold text-[oklch(0.3_0.05_145)] dark:bg-[oklch(90%_0.17_128)] dark:text-[oklch(23%_0.05_145)]">{review.name.charAt(0).toUpperCase()}</span>
        <span className="min-w-0"><span className="block truncate font-display text-sm font-semibold">{review.name}</span><span className="mt-0.5 block text-xs text-muted-foreground">{review.country}</span></span>
      </figcaption>
    </figure>
  );

  return (
    <div>
      <Reveal className="w-full">
        <p className="eyebrow">{REVIEWS_SECTION.eyebrow}</p>
        <h3 className="text-reveal mt-5 w-full max-w-full font-display text-3xl lg:max-w-[50%] font-semibold leading-[1.02] tracking-[-0.045em] text-foreground md:text-5xl">{REVIEWS_SECTION.title.lead}<span className="font-serif font-medium italic text-[oklch(48%_0.16_135)] dark:text-[oklch(90%_0.17_128)]">{REVIEWS_SECTION.title.accent}</span>{REVIEWS_SECTION.title.tail}</h3>
      </Reveal>
      <div className="mt-9 grid items-center gap-9 lg:mt-4 lg:grid-cols-[minmax(17rem,0.78fr)_minmax(0,1.55fr)] lg:gap-14">
        <div className="lg:max-w-sm">
          <h4 className="font-display text-2xl font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-3xl">{REVIEWS_SECTION.cta.title}</h4>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:max-w-xs">{REVIEWS_SECTION.cta.text}</p>
          <Link href={REVIEWS_SECTION.cta.href} className="btn btn-lg btn-signal mt-6">{REVIEWS_SECTION.cta.button} <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" /></Link>
        </div>
        <div className={`${styles.marquee} min-w-0 space-y-4`} aria-label={REVIEWS_SECTION.listLabel}>
          <div className={`${styles.window} relative w-full overflow-hidden`}><div className={`${styles.trackRight} flex w-max gap-4 will-change-transform`}>{topLane.map((review, i) => reviewCard(review, `top-${i}`, i >= REVIEWS.length))}</div></div>
          <div className={`${styles.window} relative w-full overflow-hidden`}><div className={`${styles.trackLeft} flex w-max gap-4 will-change-transform`}>{bottomLane.map((review, i) => reviewCard(review, `bottom-${i}`, i >= bottomOrder.length))}</div></div>
        </div>
      </div>
    </div>
  );
}
