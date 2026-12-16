import { Check } from "lucide-react";
import { SERVICE_PAGE_COPY as copy, type ServicePage } from "@/data/pages/service-pages";
import type { Service } from "@/data/shared/services";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";

/** The short answer: the question the page answers, the answer text and the outcomes. */
export function ServiceDetailAnswer({ service, page }: { service: Service; page: ServicePage }) {
  return (
    <section className="container-page py-16 md:py-20">
      <SectionIntro eyebrow={copy.answer.eyebrow} title={page.overviewTitle} text={service.answer} />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {service.outcomes.map((outcome, index) => (
          <Reveal key={outcome} as="article" delay={index * 85} className="hover-lift rounded-3xl border bg-card p-6 sm:p-8">
            <span className="grid size-9 place-items-center rounded-full bg-signal text-signal-foreground" aria-hidden="true">
              <Check className="size-4" strokeWidth={3} />
            </span>
            <p className="eyebrow mt-5">{copy.answer.outcome} {String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight">{outcome}</h3>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
