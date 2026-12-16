import { ABOUT } from "@/data/pages/about";
import { SectionHead } from "@/components/sections/SectionHead";
import { Faq } from "@/components/sections/Faq";

/** The FAQ section of the About page. */
export function AboutFaq() {
  return (
    <section className="container-page py-20">
      <SectionHead eyebrow={ABOUT.faq.eyebrow} title={ABOUT.faq.title} />
      <Faq />
    </section>
  );
}
