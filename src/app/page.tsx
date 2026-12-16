import type { Metadata } from "next";
import { ID, faqPageJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { HomePage } from "@/features/home/home-page";

export const metadata: Metadata = pageMetadata("/");

const JSON_LD = [webPageJsonLd("/", "WebPage", { about: { "@id": ID.business }, mainEntity: { "@id": ID.business } }), faqPageJsonLd()];

export default function Page() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <HomePage />
    </>
  );
}
