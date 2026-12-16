import Link from "next/link";
import { ArrowRight, Clock, Globe, MapPin } from "lucide-react";
import { SERVICE_PAGE_COPY as copy, type ServicePage } from "@/data/pages/service-pages";
import { WORK_WITH } from "@/data/shared/common";
import { SITE } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Accent";

/** Why work with Imran: the short bio on the left and the numbered reasons on the right. */
export function ServiceDetailWhy({ page }: { page: ServicePage }) {
  return (
    <section className="rule-t rule-b bg-secondary/40">
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{WORK_WITH.eyebrow}</p>
            <h2 className="text-reveal mt-3 text-3xl font-bold md:text-5xl">
              {copy.why.title.lead}<Accent inlineBlock>{copy.why.title.accent}</Accent>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              {WORK_WITH.bio}
            </p>
            <ul className="mt-6 space-y-3 text-sm font-medium">
              <li className="flex items-center gap-3"><MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />{SITE.location}</li>
              <li className="flex items-center gap-3"><Globe className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />{WORK_WITH.worldwide}</li>
              <li className="flex items-center gap-3"><Clock className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />{WORK_WITH.replies}</li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/about" className="btn btn-lg btn-outline w-full sm:w-auto">
                {WORK_WITH.more} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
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
  );
}
