import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CTA_BAND } from "@/data/shared/common";
import styles from "./CtaBand.module.css";

/**
 * The closing call-to-action band. The wording can be changed per page; the defaults are the site-wide text.
 * `lead` is the first line of the heading, `accent` the second (green serif italic), `button` the label.
 * The card (colours per theme, the lime hairline) and the signal rings around the button are in CtaBand.module.css.
 * From 1024px it is split in two by a hairline: the proposal (heading) on the left, the offer (text and the one
 * button) on the right. Below 1024px the two stack and the hairline runs across the top of the offer.
 */
export function CtaBand({
  lead = CTA_BAND.lead,
  accent = CTA_BAND.accent,
  button = CTA_BAND.button,
}: {
  lead?: string;
  accent?: string;
  button?: string;
} = {}) {
  return (
    <section className="container-page pt-12 pb-20">
      <Reveal className={`${styles.band} relative isolate overflow-hidden rounded-3xl`}>
        <div className="relative z-10 grid min-w-0 lg:grid-cols-[1.35fr_1fr]">
          <div className="px-5 py-9 sm:px-8 sm:py-12 md:px-14 md:py-14 lg:flex lg:items-center">
            <h2 className="text-reveal w-full text-3xl font-bold md:text-4xl lg:text-5xl">
              <span className="block">{lead}</span>
              <span className="font-serif font-medium italic text-(--cta-accent)">{accent}</span>
            </h2>
          </div>
          <div className="relative flex min-w-0 flex-col gap-6 px-5 py-8 before:pointer-events-none before:absolute before:top-0 before:right-5 before:left-5 before:h-px before:bg-[linear-gradient(90deg,transparent,var(--cta-divider)_14%,var(--cta-divider)_86%,transparent)] sm:px-8 md:flex-row md:items-center md:justify-between md:gap-10 md:px-14 md:py-10 lg:flex-col lg:items-start lg:justify-center lg:gap-7 lg:px-12 lg:py-14 lg:before:top-10 lg:before:right-auto lg:before:bottom-10 lg:before:left-0 lg:before:h-auto lg:before:w-px lg:before:bg-[linear-gradient(180deg,transparent,var(--cta-divider)_18%,var(--cta-divider)_82%,transparent)]">
            <p className="text-reveal text-(--cta-muted) md:max-w-md">
              <strong className="font-bold text-(--cta-strong)">{CTA_BAND.strong}</strong>{CTA_BAND.text}
            </p>
            <div className={`${styles.signal} relative flex flex-col md:inline-flex md:shrink-0`}>
              <Link href={CTA_BAND.href} className="btn btn-lg btn-signal text-center">
                {button} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
