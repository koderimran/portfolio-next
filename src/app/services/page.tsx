import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUNDLE } from "@/data/ecommerce-service-package";
import { SERVICES_PAGE } from "@/data/services";
import { breadcrumbId, breadcrumbJsonLd, pageMetadata, servicesJsonLd, webPageJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { Process } from "@/components/sections/Process";
import { SectionHead } from "@/components/sections/SectionHead";
import { CtaBand } from "@/components/sections/CtaBand";
import { AmbientGrid } from "@/components/ui/Ambient";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata("/services");

const JSON_LD = [
  webPageJsonLd("/services", "CollectionPage", { breadcrumb: { "@id": breadcrumbId("/services") } }),
  breadcrumbJsonLd("/services", SERVICES_PAGE.breadcrumb),
  servicesJsonLd(),
];

export default function ServicesPage() {
  return (
  <>
      <JsonLd data={JSON_LD} />
    <PageHero
      eyebrow={SERVICES_PAGE.hero.eyebrow}
      title={SERVICES_PAGE.hero.title}
      text={SERVICES_PAGE.hero.text}
      cta={SERVICES_PAGE.hero.cta}
      compact
      // The one primary button of this hero: "Let’s Get Started" next to it is the secondary (outline) one.
      extraAction={
        <Link href={BUNDLE.path} className="btn btn-lg btn-signal w-full md:w-auto">
          {SERVICES_PAGE.hero.bundleCta} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
        </Link>
      }
    />
    <section className="pb-14 md:pb-20"><ServiceGrid detailed /></section>
    <section className="ambient-grid-host container-page pb-6 md:pb-10">
      <AmbientGrid />
      <SectionHead eyebrow={SERVICES_PAGE.process.eyebrow} title={SERVICES_PAGE.process.title} />
      <Process />
    </section>
    <CtaBand />
  </>

  );
}
