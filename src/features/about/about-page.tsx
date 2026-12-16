import { CtaBand } from "@/components/sections/CtaBand";
import { AboutHero } from "@/features/about/hero/AboutHero";
import { AboutFaq } from "@/features/about/faq/AboutFaq";

/** The About page, top to bottom. The closing call to action is shared with the other pages. */
export function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutFaq />
      <CtaBand />
    </>
  );
}
