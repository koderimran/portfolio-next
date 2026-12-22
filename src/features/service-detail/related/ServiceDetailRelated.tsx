import Link from "next/link";
import { ArrowUpRight, BarChart3, ShoppingBag } from "lucide-react";
import { BUNDLE } from "@/data/shared/package";
import { SERVICE_PAGE_COPY as copy } from "@/data/pages/service-pages";
import { SERVICES, type Service } from "@/data/shared/services";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Accent";
import { SERVICE_ICONS } from "@/features/service-detail/service-visuals";

/** The other services and the package: plain links between the pages (internal links for search engines). */
export function ServiceDetailRelated({ service }: { service: Service }) {
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <section className="container-page py-16 md:py-24">
      <SectionIntro
        eyebrow={copy.others.eyebrow}
        title={<>{copy.others.title.lead}<Accent inlineBlock>{copy.others.title.accent}</Accent></>}
        text={copy.others.text}
      />
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {others.map((other, index) => {
          const OtherIcon = SERVICE_ICONS[other.slug] ?? BarChart3;
          return (
            <Reveal key={other.slug} as="article" delay={index * 85} className="hover-lift flex flex-col rounded-3xl border bg-card p-6">
              <span className="grid size-11 place-items-center rounded-2xl border text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)" aria-hidden="true">
                <OtherIcon className="size-5" strokeWidth={1.7} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold leading-tight tracking-tight">{other.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{other.short}</p>
              <Link href={`/services/${other.slug}`} className="link-arrow mt-auto pt-5 font-semibold text-foreground">
                {copy.others.view} <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Reveal>
          );
        })}
        <Reveal as="article" delay={others.length * 85} className="hover-lift flex flex-col rounded-3xl border bg-card p-6">
          <span className="grid size-11 place-items-center rounded-2xl border text-(--tile-fg) bg-(--tile-bg) border-(--tile-border)" aria-hidden="true">
            <ShoppingBag className="size-5" strokeWidth={1.7} />
          </span>
          <h3 className="mt-4 font-display text-lg font-bold leading-tight tracking-tight">{BUNDLE.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.others.packageText}</p>
          <Link href={BUNDLE.path} className="link-arrow mt-auto pt-5 font-semibold text-foreground">
            {copy.others.viewPackage} <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
