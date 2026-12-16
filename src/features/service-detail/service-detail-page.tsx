import type { ServicePage } from "@/data/pages/service-pages";
import type { Service } from "@/data/shared/services";
import { SERVICE_PAGE_COPY as copy } from "@/data/pages/service-pages";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceDetailHero } from "@/features/service-detail/hero/ServiceDetailHero";
import { ServiceDetailAnswer } from "@/features/service-detail/answer/ServiceDetailAnswer";
import { ServiceDetailProblems } from "@/features/service-detail/problems/ServiceDetailProblems";
import { ServiceDetailIncluded } from "@/features/service-detail/included/ServiceDetailIncluded";
import { ServiceDetailProcess } from "@/features/service-detail/process/ServiceDetailProcess";
import { ServiceDetailPackages } from "@/features/service-detail/packages/ServiceDetailPackages";
import { ServiceDetailAudience } from "@/features/service-detail/audience/ServiceDetailAudience";
import { ServiceDetailWhy } from "@/features/service-detail/why/ServiceDetailWhy";
import { ServiceDetailRelated } from "@/features/service-detail/related/ServiceDetailRelated";
import { ServiceDetailFaq } from "@/features/service-detail/faq/ServiceDetailFaq";

/**
 * One service page (/services/<slug>), top to bottom: hero with an "at a glance" card, the short answer (what it is,
 * what you get), the problems it solves, what is included, the process, the three packages, who it is for, why
 * work with Imran, the other services, FAQ, closing call to action. What a service includes comes from SERVICES,
 * the packages from src/data/shared/services.ts and the steps from src/data/shared/process.ts, the page-specific
 * text from SERVICE_PAGES and the shared headings and labels from SERVICE_PAGE_COPY (src/data/pages/service-pages.ts).
 * The route file (src/app/services/[slug]/page.tsx) finds the service, and holds the metadata and the JSON-LD.
 */
export function ServiceDetailPage({ service, page }: { service: Service; page: ServicePage }) {
  return (
    <>
      <ServiceDetailHero service={service} page={page} />
      <ServiceDetailAnswer service={service} page={page} />
      <ServiceDetailProblems page={page} />
      <ServiceDetailIncluded service={service} />
      <ServiceDetailProcess service={service} />
      <ServiceDetailPackages service={service} />
      <ServiceDetailAudience page={page} />
      <ServiceDetailWhy page={page} />
      <ServiceDetailRelated service={service} />
      <ServiceDetailFaq page={page} />
      <CtaBand lead={copy.cta.lead} accent={page.label} button={copy.cta.button} />
    </>
  );
}
