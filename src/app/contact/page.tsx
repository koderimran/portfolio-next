import type { Metadata } from "next";
import { ID, breadcrumbId, breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { CONTACT } from "@/data/pages/contact";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata("/contact");

const JSON_LD = [
  webPageJsonLd("/contact", "ContactPage", { mainEntity: { "@id": ID.business }, breadcrumb: { "@id": breadcrumbId("/contact") } }),
  breadcrumbJsonLd("/contact", CONTACT.breadcrumb),
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <ContactSection />
    </>
  );
}
