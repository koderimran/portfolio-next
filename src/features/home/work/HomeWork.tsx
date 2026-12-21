import { HOME } from "@/data/pages/home";
import { Accent } from "@/components/ui/Accent";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { WorkGrid } from "@/features/home/work/WorkGrid";
import { Button } from "@/components/ui/button";

/** The Selected work section of the home page: the heading, a link to all work and the three featured projects. */
export function HomeWork() {
  return (
    <section className="section-divider bg-secondary dark:bg-transparent">
      <div className="container-page py-20">
        <SectionIntro
          eyebrow={HOME.work.eyebrow}
          title={<>{HOME.work.title.lead}<Accent>{HOME.work.title.accent}</Accent></>}
          action={
            <Button href={HOME.work.browseAll.href} variant="outline" size="lg" arrow="right">{HOME.work.browseAll.label}</Button>
          }
        />
        <WorkGrid limit={3} featured />
      </div>
    </section>
  );
}
