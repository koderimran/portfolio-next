import { BarChart3, Check } from "lucide-react";
import { SERVICE_PAGE_COPY as copy } from "@/data/pages/service-pages";
import type { Service } from "@/data/shared/services";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Accent";
import { TrackingVisual } from "@/components/ui/BundleVisuals";
import { SERVICE_ICONS, SERVICE_VISUALS } from "@/features/service-detail/service-visuals";

/** What is included: the deliverables list and the drawing next to it. The hero button "#included" scrolls here. */
export function ServiceDetailIncluded({ service }: { service: Service }) {
  const Icon = SERVICE_ICONS[service.slug] ?? BarChart3;
  const Visual = SERVICE_VISUALS[service.slug] ?? TrackingVisual;

  return (
    <section id="included" className="container-page scroll-mt-24 py-16 md:py-24">
      <SectionIntro
        eyebrow={copy.included.eyebrow}
        title={<>{copy.included.title.lead}<Accent inlineBlock>{copy.included.title.accent}</Accent></>}
        text={copy.included.text}
      />
      <Reveal className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl border text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)" aria-hidden="true">
              <Icon className="size-6" strokeWidth={1.7} />
            </span>
            <span className="inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold text-(--tag-fg) bg-(--tag-bg) border-(--tag-border)">{service.deliverables.length} {copy.included.deliverables}</span>
          </div>
          <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">{service.title}</h3>
          <ul className="mt-6 space-y-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-signal text-signal-foreground" aria-hidden="true">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <Visual />
      </Reveal>
    </section>
  );
}
