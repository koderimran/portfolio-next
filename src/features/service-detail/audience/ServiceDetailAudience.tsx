import { SERVICE_PAGE_COPY as copy, type ServicePage } from "@/data/pages/service-pages";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Accent";

/** Who the service is for (three cards). */
export function ServiceDetailAudience({ page }: { page: ServicePage }) {
  return (
    <section className="container-page py-16 md:py-24">
      <SectionIntro
        eyebrow={copy.audience.eyebrow}
        title={<>{copy.audience.title.lead}<Accent inlineBlock>{copy.audience.title.accent}</Accent></>}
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
  );
}
