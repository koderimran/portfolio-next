import type { Metadata } from "next";
import { PORTFOLIO } from "@/data/pages/portfolio";
import { breadcrumbId, breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { PortfolioPage } from "@/features/portfolio/portfolio-page";

export const metadata: Metadata = pageMetadata("/portfolio");

const JSON_LD = [
        webPageJsonLd("/portfolio", "CollectionPage", { breadcrumb: { "@id": breadcrumbId("/portfolio") } }),
        breadcrumbJsonLd("/portfolio", PORTFOLIO.breadcrumb),
      ];

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PortfolioPage />
    </>
  );
}
