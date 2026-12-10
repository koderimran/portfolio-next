import type { Metadata } from "next";
import { BUNDLE } from "@/data/shared/package";
import { PACKAGE_PAGE } from "@/data/pages/ecommerce-service-package";
import { PACKAGE_PROCESS } from "@/data/shared/process";
import { SERVICES_PAGE } from "@/data/pages/services";
import { ID, bundleJsonLd, breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { PackageLanding } from "@/components/sections/PackageLanding";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata("/ecommerce-service-package");

const JSON_LD = [
  webPageJsonLd("/ecommerce-service-package", "WebPage", {
    mainEntity: { "@id": ID.bundle },
    breadcrumb: { "@id": breadcrumbId("/ecommerce-service-package") },
  }),
  breadcrumbJsonLd("/ecommerce-service-package", BUNDLE.name, { name: SERVICES_PAGE.breadcrumb, path: "/services" }),
  bundleJsonLd(),
  faqPageJsonLd(BUNDLE.faqs),
];

/**
 * Landing page of the E-commerce Service Package (website redesign + tracking implementation + ads management).
 * The markup is components/sections/PackageLanding.tsx; the text comes from BUNDLE (src/data/shared/package.ts),
 * PACKAGE_PAGE (src/data/pages/ecommerce-service-package.ts) and PACKAGE_PROCESS (src/data/shared/process.ts).
 */
export default function EcommercePackagePage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <PackageLanding bundle={BUNDLE} copy={PACKAGE_PAGE} steps={PACKAGE_PROCESS} />
    </>
  );
}
