import { Check, Wallet } from "lucide-react";
import { SERVICE_PAGE_COPY as copy } from "@/data/pages/service-pages";
import { SERVICE_PACKAGES, type Service } from "@/data/shared/services";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Accent";
import { Button } from "@/components/ui/button";

/** The three packages of this service and the button to ask for a quote. */
export function ServiceDetailPackages({ service }: { service: Service }) {
  const packages = SERVICE_PACKAGES[service.slug] ?? [];

  return (
    <section className="rule-t rule-b bg-secondary/40">
      <div className="container-page py-16 md:py-24">
        <SectionIntro
          eyebrow={copy.packages.eyebrow}
          title={<>{copy.packages.title.lead}<Accent inlineBlock>{copy.packages.title.accent}</Accent></>}
          text={copy.packages.text}
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {packages.map((item, index) => (
            <Reveal key={item.name} as="article" delay={index * 85} className="flex flex-col rounded-3xl border bg-card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-bold tracking-tight">{item.name}</h3>
                <span className="inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold text-(--tag-fg) bg-(--tag-bg) border-(--tag-border)">{copy.packages.package} {index + 1}</span>
              </div>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.summary}</p>
              <ul className="mt-5 space-y-3">
                {item.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-ring" strokeWidth={2.5} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto flex items-center gap-2.5 pt-6 text-sm font-medium">
                <Wallet className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                {copy.packages.quote}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" variant="secondary" size="lg" arrow="up-right" className="w-full sm:w-auto">
            {copy.packages.request}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
