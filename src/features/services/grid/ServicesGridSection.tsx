import { ServiceGrid } from "@/features/services/grid/ServiceGrid";

/** The four service panels (the detailed version of the grid). */
export function ServicesGridSection() {
  return (
    <section className="pb-14 md:pb-20">
      <ServiceGrid detailed />
    </section>
  );
}
