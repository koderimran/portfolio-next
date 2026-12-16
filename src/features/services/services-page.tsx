import { CtaBand } from "@/components/sections/CtaBand";
import { ServicesHero } from "@/features/services/hero/ServicesHero";
import { ServicesGridSection } from "@/features/services/grid/ServicesGridSection";
import { ServicesProcess } from "@/features/services/process/ServicesProcess";

/** The Services page (the list of the four services). Each service has its own page: see src/features/service-detail/. */
export function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGridSection />
      <ServicesProcess />
      <CtaBand />
    </>
  );
}
