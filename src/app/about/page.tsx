import type { Metadata } from "next";
import { ABOUT } from "@/data/pages/about";
import { ID, breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { AboutPage } from "@/features/about/about-page";

export const metadata: Metadata = pageMetadata("/about", { ogType: "profile" });

const JSON_LD = [
        webPageJsonLd("/about", "AboutPage", { mainEntity: { "@id": ID.person }, breadcrumb: { "@id": breadcrumbId("/about") } }),
        breadcrumbJsonLd("/about", ABOUT.breadcrumb),
        faqPageJsonLd(),
      ];

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <AboutPage />
    </>
  );
}
