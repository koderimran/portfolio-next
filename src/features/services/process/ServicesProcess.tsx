import { SERVICES_PAGE } from "@/data/pages/services";
import { Process } from "@/components/sections/process/Process";
import { SectionHead } from "@/components/sections/SectionHead";
import { AmbientGrid } from "@/components/ui/Ambient";

/** The process section of the Services page: the same steps as the home page, with the service tabs. */
export function ServicesProcess() {
  return (
    <section className="relative isolate overflow-y-clip container-page pb-6 md:pb-10">
      <AmbientGrid />
      <SectionHead eyebrow={SERVICES_PAGE.process.eyebrow} title={SERVICES_PAGE.process.title} />
      <Process />
    </section>
  );
}
