import { HOME } from "@/data/pages/home";
import { AmbientGrid } from "@/components/ui/Ambient";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { Process } from "@/components/sections/process/Process";

/** The process section of the home page: the heading and the steps with their service tabs. */
export function HomeProcess() {
  return (
    <section className="section-divider relative isolate overflow-y-clip container-page py-20">
      <AmbientGrid />
      <SectionIntro
        eyebrow={HOME.process.eyebrow}
        title={HOME.process.title}
        text={HOME.process.text}
      />
      <Process />
    </section>
  );
}
