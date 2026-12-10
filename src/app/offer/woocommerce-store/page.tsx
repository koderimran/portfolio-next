import type { Metadata } from "next";
import { BUNDLE } from "@/data/shared/package";
import { WOOCOMMERCE_PAGE } from "@/data/pages/woocommerce-store";
import { PACKAGE_PROCESS } from "@/data/shared/process";
import { SERVICES_PAGE } from "@/data/pages/services";
import { ID, bundleJsonLd, breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { PackageLanding } from "@/components/sections/PackageLanding";
import { JsonLd } from "@/components/ui/JsonLd";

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
 * Landing page of the WooCommerce Store Package (store redesign + tracking implementation + ads management for
 * stores on WordPress with WooCommerce), the one package of the site. The markup is
 * components/sections/PackageLanding.tsx; the text comes from BUNDLE (src/data/shared/package.ts),
 * WOOCOMMERCE_PAGE (src/data/pages/woocommerce-store.ts) and PACKAGE_PROCESS (src/data/shared/process.ts). The home
 * band, the Services hero button and the footer link to it. It shows the client offer strip (OFFER,
 * shared/offer.ts): pass `showOffer={false}` to PackageLanding to leave it out. The old address
 * /ecommerce-service-package redirects here (next.config.ts).
 */
export default function WooCommerceStorePage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PackageLanding bundle={BUNDLE} copy={WOOCOMMERCE_PAGE} steps={PACKAGE_PROCESS} />
    </>
  );
}
