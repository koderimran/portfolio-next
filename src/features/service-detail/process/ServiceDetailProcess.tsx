import { SERVICE_PAGE_COPY as copy } from "@/data/pages/service-pages";
import type { Service } from "@/data/shared/services";
import { SERVICE_PROCESSES } from "@/data/shared/process";
import { ProcessSteps } from "@/components/sections/process/ProcessSteps";
import { SectionHead } from "@/components/sections/SectionHead";
import { AmbientGrid } from "@/components/ui/Ambient";

/** The four steps of this service, without tabs (a server component: no script is sent for it). */
export function ServiceDetailProcess({ service }: { service: Service }) {
  const steps = SERVICE_PROCESSES[service.slug] ?? [];

  return (
    <section className="ambient-grid-host container-page pb-16 md:pb-24">
      <AmbientGrid />
      <SectionHead eyebrow={copy.process.eyebrow} title={copy.process.title} />
      <ProcessSteps steps={steps} className="mt-10" />
    </section>
  );
}
