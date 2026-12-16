import { ArrowUpRight } from "lucide-react";
import { WORKS } from "@/data/shared/works";
import { PORTFOLIO } from "@/data/pages/portfolio";
import { SHOW_DEMO_BADGE } from "@/config/site";
import { fill } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

/** The full list of works: the section heading and one card per project (the home page shows three of them in `WorkGrid`). */
export function PortfolioWorks() {
  return (
    <section className="container-page py-20">
      <Reveal className="w-full">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">{PORTFOLIO.showcase.eyebrow}</p>
            <h2 className="text-reveal mt-3 text-3xl font-bold md:text-5xl">{PORTFOLIO.showcase.title}</h2>
          </div>
          <p className="text-muted-foreground lg:max-w-xl">
            {PORTFOLIO.showcase.text}
          </p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        {WORKS.map((work, i) => (
          <Reveal key={work.name} delay={i * 70} className="group overflow-hidden rounded-3xl border bg-card">
            <a href={work.url} target="_blank" rel="noopener noreferrer" aria-label={fill(PORTFOLIO.card.linkLabel, { name: work.name })} className="block">
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={work.img}
                  alt={fill(PORTFOLIO.card.imageAlt, { name: work.name })}
                  loading="lazy"
                  className="size-full object-cover transition duration-700 group-hover:scale-[1.035]"
                />
                <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                  {work.tag}
                </span>
                <span className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-signal text-signal-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">0{i + 1} / {PORTFOLIO.card.position}</p>
                    <h3 className="mt-2 text-2xl font-bold">{work.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{work.services.join(" · ")}</p>
                  </div>
                  <span className="shrink-0 text-sm font-bold underline decoration-border underline-offset-4 group-hover:decoration-foreground">
                    {PORTFOLIO.card.visit}
                  </span>
                </div>
                <dl className="mt-5 space-y-2 border-t pt-5 text-sm leading-relaxed">
                  <div>
                    <dt className="inline font-semibold">{PORTFOLIO.card.challenge}</dt>
                    <dd className="inline text-muted-foreground">{work.problem}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">{PORTFOLIO.card.result}</dt>
                    <dd className="inline text-muted-foreground">{work.result}</dd>
                  </div>
                </dl>
                {SHOW_DEMO_BADGE && (
                  <p className="mt-4 inline-block rounded-full border border-dashed px-3 py-1 text-xs text-muted-foreground">
                    {PORTFOLIO.card.demoResult}
                  </p>
                )}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
