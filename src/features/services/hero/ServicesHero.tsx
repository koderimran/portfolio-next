import { BUNDLE } from "@/data/shared/package";
import { SERVICES_PAGE } from "@/data/pages/services";
import { PageHero } from "@/features/services/hero/PageHero";
import { Button } from "@/components/ui/button";

/** The Services hero. Its one primary button leads to the package page; "Let's Get Started" next to it is the outline one. */
export function ServicesHero() {
  return (
    <PageHero
      eyebrow={SERVICES_PAGE.hero.eyebrow}
      title={SERVICES_PAGE.hero.title}
      text={SERVICES_PAGE.hero.text}
      cta={SERVICES_PAGE.hero.cta}
      compact
      // The one primary button of this hero: "Let’s Get Started" next to it is the secondary (outline) one.
      extraAction={
        <Button href={BUNDLE.path} variant="primary" size="lg" arrow="right" className="w-full md:w-auto">
          {SERVICES_PAGE.hero.bundleCta}
        </Button>
      }
    />
  );
}
