import { HOME } from "@/data/pages/home";
import { Accent } from "@/components/ui/Accent";
import { SectionIntro } from "@/components/sections/SectionIntro";
import { HomeServices } from "@/features/home/services/HomeServices";

/** The Services section of the home page: the heading and the four service cards. */
export function HomeServicesSection() {
  return (
    <section className="home-section-divider home-services-section container-page py-20">
      <SectionIntro
        eyebrow={HOME.services.eyebrow}
        title={<>{HOME.services.title.lead}<Accent>{HOME.services.title.accent}</Accent></>}
        text={HOME.services.text}
      />
      <HomeServices />
    </section>
  );
}
