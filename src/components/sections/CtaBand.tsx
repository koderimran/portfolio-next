import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The closing call-to-action band. The wording can be changed per page; the defaults are the site-wide text.
 * `lead` is the first line of the heading, `accent` the second (green serif italic), `button` the label.
 * Its look is the `.cta-band` class in globals.css: a light sage card in the light theme, the deep green card in the
 * dark theme. From 1024px it is split in two by a hairline: the proposal (heading) on the left, the offer (text and
 * the one button) on the right. The button is the source of the signal rings (`.cta-signal`).
 */
export function CtaBand({
  lead = "Power Your Business Growth with",
  accent = "Websites, Ads & Analytics",
  button = "Get a free audit",
}: {
  lead?: string;
  accent?: string;
  button?: string;
} = {}) {
  return (
    <section className="container-page pt-12 pb-20">
      <Reveal className="cta-band relative isolate overflow-hidden rounded-3xl">
        <div className="relative z-10 grid min-w-0 lg:grid-cols-[1.35fr_1fr]">
          <div className="px-5 py-9 sm:px-8 sm:py-12 md:px-14 md:py-14 lg:flex lg:items-center">
            <h2 className="text-reveal w-full text-3xl font-bold md:text-4xl lg:text-5xl">
              <span className="block">{lead}</span>
              <span className="cta-band-accent font-serif font-medium italic">{accent}</span>
            </h2>
          </div>
          <div className="cta-band-offer flex min-w-0 flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-10 md:px-14 md:py-10 lg:flex-col lg:items-start lg:justify-center lg:gap-7 lg:px-12 lg:py-14">
            <p className="cta-band-text text-reveal md:max-w-md">
              <strong className="cta-band-strong font-bold">Free 30-Minute Audit</strong> of your website, tracking or Google Ads account — with clear recommendations to help you move forward.
            </p>
            <div className="cta-signal md:shrink-0">
              <Link href="/contact" className="btn btn-lg btn-signal text-center">
                {button} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
