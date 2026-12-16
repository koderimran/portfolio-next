import type { Metadata } from "next";
import { SERVICES_PAGE } from "@/data/pages/services";
import { breadcrumbId, breadcrumbJsonLd, pageMetadata, servicesJsonLd, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ServicesPage } from "@/features/services/services-page";

export const metadata: Metadata = pageMetadata("/services");

const JSON_LD = [
  webPageJsonLd("/services", "CollectionPage", { breadcrumb: { "@id": breadcrumbId("/services") } }),
  breadcrumbJsonLd("/services", SERVICES_PAGE.breadcrumb),
  servicesJsonLd(),
];

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <ServicesPage />
    </>
  );
}
