import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUNDLE } from "@/data/ecommerce-service-package";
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
  breadcrumbJsonLd("/services", "Services"),
  servicesJsonLd(),
];

export default function ServicesPage() {
  return (
  <>
      <JsonLd data={JSON_LD} />
    <PageHero
      eyebrow="Services"
      title="Websites, Ads & Analytics — All Under One Roof."
      text="Get professional website design, expert Google Ads management, and accurate analytics and conversion tracking, all delivered by one dedicated specialist to help your business grow."
      cta="Let’s Get Started"
      compact
      // The one primary button of this hero: "Let’s Get Started" next to it is the secondary (outline) one.
      extraAction={
        <Link href={BUNDLE.path} className="btn btn-lg btn-signal w-full md:w-auto">
          View Bundle Package <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
        </Link>
      }
    />
    <section className="pb-14 md:pb-20"><ServiceGrid detailed /></section>
    <section className="ambient-grid-host container-page pb-6 md:pb-10">
      <AmbientGrid />
      <SectionHead eyebrow="Process" title="From first call to growth" />
      <Process />
    </section>
    <CtaBand />
  </>

  );
}
