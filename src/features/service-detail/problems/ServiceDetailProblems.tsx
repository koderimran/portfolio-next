import { Target } from "lucide-react";
import { SERVICE_PAGE_COPY as copy, type ServicePage } from "@/data/pages/service-pages";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Accent";
import { PROBLEM_ICONS } from "@/features/service-detail/service-visuals";

/** The problems this service solves (three cards). */
export function ServiceDetailProblems({ page }: { page: ServicePage }) {
  return (
    <section className="rule-t rule-b bg-secondary/40">
      <div className="container-page py-16 md:py-24">
        <SectionIntro
          eyebrow={copy.problems.eyebrow}
          title={<>{copy.problems.title.lead}<Accent inlineBlock>{copy.problems.title.accent}</Accent></>}
          text={copy.problems.text}
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {page.problems.map((problem, index) => {
            const ProblemIcon = PROBLEM_ICONS[index % PROBLEM_ICONS.length] ?? Target;
            return (
              <Reveal key={problem.title} as="article" delay={index * 85} className="hover-lift rounded-3xl border bg-card p-6 sm:p-8">
                <span className="grid size-12 place-items-center rounded-2xl border text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)" aria-hidden="true">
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
  );
}
