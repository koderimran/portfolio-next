import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicePage } from "@/data/pages/service-pages";
import { SERVICES } from "@/data/shared/services";
import { SERVICES_PAGE } from "@/data/pages/services";
import { breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, pageMetadata, serviceId, serviceJsonLd, servicePath, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { ServiceDetailPage } from "@/features/service-detail/service-detail-page";

type Params = { slug: string };

/**
 * One page per service: /services/<slug>, for slugs in SERVICES (src/data/shared/services.ts). Every slug is built at build time
 * (generateStaticParams) and a slug that is not a service is a real 404 (dynamicParams = false, and notFound() as a
 * second guard), so crawlers get the status code and not a soft 404.
 */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata(servicePath(service.slug));
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  const page = servicePage(slug);
  if (!service || !page) notFound();

  const path = servicePath(service.slug);
  const jsonLd = [
    webPageJsonLd(path, "WebPage", { mainEntity: { "@id": serviceId(service.slug) }, breadcrumb: { "@id": breadcrumbId(path) } }),
    breadcrumbJsonLd(path, service.title, { name: SERVICES_PAGE.breadcrumb, path: "/services" }),
    serviceJsonLd(service),
    faqPageJsonLd(page.faqs),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ServiceDetailPage service={service} page={page} />
    </>
  );
}
