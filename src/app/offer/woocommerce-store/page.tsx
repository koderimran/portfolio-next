import type { Metadata } from "next";
import { WOOCOMMERCE_STORE, WOOCOMMERCE_PAGE, WOOCOMMERCE_PROCESS } from "@/data/pages/woocommerce-store";
import { SERVICES_PAGE } from "@/data/pages/services";
import { bundleJsonLd, breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, packageId, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { PackageLanding } from "@/components/sections/PackageLanding";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata("/offer/woocommerce-store");

const JSON_LD = [
  webPageJsonLd("/offer/woocommerce-store", "WebPage", {
    mainEntity: { "@id": packageId(WOOCOMMERCE_STORE) },
    breadcrumb: { "@id": breadcrumbId("/offer/woocommerce-store") },
  }),
  breadcrumbJsonLd("/offer/woocommerce-store", WOOCOMMERCE_STORE.name, { name: SERVICES_PAGE.breadcrumb, path: "/services" }),
  bundleJsonLd(WOOCOMMERCE_STORE),
  faqPageJsonLd(WOOCOMMERCE_STORE.faqs),
];

/**
 * Landing page of the WooCommerce Store Package: the E-commerce Service Package for stores on WordPress with
 * WooCommerce. The markup is components/sections/PackageLanding.tsx (shared with /ecommerce-service-package); the text
 * comes from src/data/pages/woocommerce-store.ts. It shows the client offer strip (OFFER, shared/offer.ts): pass
 * `showOffer={false}` to PackageLanding to leave it out. Pages under /offer are not linked from the header or the
 * footer; they are reached by their own link and the sitemap.
 */
export default function WooCommerceStorePage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PackageLanding bundle={WOOCOMMERCE_STORE} copy={WOOCOMMERCE_PAGE} steps={WOOCOMMERCE_PROCESS} />
    </>
  );
}
