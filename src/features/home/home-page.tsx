import { CtaBand } from "@/components/sections/CtaBand";
import { HomeHero } from "@/features/home/hero/HomeHero";
import { StatsStrip } from "@/features/home/stats/StatsStrip";
import { HomeServicesSection } from "@/features/home/services/HomeServicesSection";
import { HomePackage } from "@/features/home/package/HomePackage";
import { HomeWork } from "@/features/home/work/HomeWork";
import { HomeProcess } from "@/features/home/process/HomeProcess";
import { HomeReviews } from "@/features/home/reviews/HomeReviews";
import { HomeFaq } from "@/features/home/faq/HomeFaq";

/**
 * The home page, top to bottom. Sections only this page uses are in this folder; the ones other pages use too
 * (`CtaBand`, `Process`, `Reviews`, `Faq`, `SectionIntro`, `SectionHead`) come from components/sections.
 */
export function HomePage() {
  return (
    <>
      {/* The hero and the stats strip share one section, so the line at the bottom of the section is under the strip. */}
      <section className="section-divider overflow-x-clip">
        <HomeHero />
        <StatsStrip />
      </section>
      <HomeServicesSection />
      <HomePackage />
      <HomeWork />
      <div className="relative isolate home-page-proof">
        <HomeProcess />
        <HomeReviews />
        <HomeFaq />
        <CtaBand />
      </div>
    </>
  );
}
