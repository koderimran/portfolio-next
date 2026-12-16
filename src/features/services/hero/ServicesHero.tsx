import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUNDLE } from "@/data/shared/package";
import { SERVICES_PAGE } from "@/data/pages/services";
import { PageHero } from "@/features/services/hero/PageHero";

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
        <Link href={BUNDLE.path} className="btn btn-lg btn-signal w-full md:w-auto">
          {SERVICES_PAGE.hero.bundleCta} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
        </Link>
      }
    />
  );
}
