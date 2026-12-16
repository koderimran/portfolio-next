import type { Metadata } from "next";
import { BUNDLE } from "@/data/shared/package";
import { SERVICES_PAGE } from "@/data/pages/services";
import { ID, bundleJsonLd, breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { WooCommerceStorePage } from "@/features/woocommerce-store/woocommerce-store-page";

export const metadata: Metadata = pageMetadata("/offer/woocommerce-store");

const JSON_LD = [
  webPageJsonLd("/offer/woocommerce-store", "WebPage", {
    mainEntity: { "@id": ID.bundle },
    breadcrumb: { "@id": breadcrumbId("/offer/woocommerce-store") },
  }),
  breadcrumbJsonLd("/offer/woocommerce-store", BUNDLE.name, { name: SERVICES_PAGE.breadcrumb, path: "/services" }),
  bundleJsonLd(),
  faqPageJsonLd(BUNDLE.faqs),
];

/**
 * The route file of the WooCommerce Store Package: metadata and JSON-LD, then one feature. The page itself (its
 * sections, and how the text and the offer strip are wired) is in src/features/woocommerce-store/.
 */
export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <WooCommerceStorePage />
    </>
  );
}
