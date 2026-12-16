import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME } from "@/data/pages/home";
import { Accent } from "@/components/ui/Accent";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { WorkGrid } from "@/features/home/work/WorkGrid";

/** The Selected work section of the home page: the heading, a link to all work and the three featured projects. */
export function HomeWork() {
  return (
    <section className="home-section-divider bg-secondary/50">
      <div className="container-page py-20">
        <SectionIntro
          eyebrow={HOME.work.eyebrow}
          title={<>{HOME.work.title.lead}<Accent>{HOME.work.title.accent}</Accent></>}
          action={
            <Link href={HOME.work.browseAll.href} className="btn btn-lg btn-outline">{HOME.work.browseAll.label} <ArrowRight className="btn-arrow size-4" aria-hidden="true" /></Link>
          }
        />
        <WorkGrid limit={3} featured />
      </div>
    </section>
  );
}
