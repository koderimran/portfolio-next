import type { Metadata } from "next";
import { ID, breadcrumbId, breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { CONTACT } from "@/data/pages/contact";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactPage } from "@/features/contact/contact-page";

export const metadata: Metadata = pageMetadata("/contact");

const JSON_LD = [
  webPageJsonLd("/contact", "ContactPage", { mainEntity: { "@id": ID.business }, breadcrumb: { "@id": breadcrumbId("/contact") } }),
  breadcrumbJsonLd("/contact", CONTACT.breadcrumb),
];

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <ContactPage />
    </>
  );
}
