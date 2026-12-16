import { HOME } from "@/data/pages/home";
import { SectionHead } from "@/components/sections/SectionHead";
import { Faq } from "@/components/sections/Faq";

/** The FAQ section of the home page, the last one before the closing call to action (so no rule under it). */
export function HomeFaq() {
  return (
    <section className="home-section-divider home-section-divider--no-bottom-rule container-page py-20">
      <SectionHead eyebrow={HOME.faq.eyebrow} title={HOME.faq.title} />
      <Faq />
    </section>
  );
}
