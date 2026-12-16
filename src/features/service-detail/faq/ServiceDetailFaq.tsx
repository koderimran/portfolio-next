import { SERVICE_PAGE_COPY as copy, type ServicePage } from "@/data/pages/service-pages";
import { fill } from "@/lib/utils";
import { SectionHead } from "@/components/sections/SectionHead";
import { Faq } from "@/components/sections/Faq";

/** The questions of this service (the same list is the FAQPage structured data in the route file). */
export function ServiceDetailFaq({ page }: { page: ServicePage }) {
  return (
    <section className="container-page pb-6 md:pb-10">
      <SectionHead eyebrow={copy.faq.eyebrow} title={fill(copy.faq.title, { label: page.label })} />
      <Faq items={page.faqs} />
    </section>
  );
}
