import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { ID, breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { SectionHead } from "@/components/sections/SectionHead";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { AmbientGlow } from "@/components/ui/Ambient";
import { Reveal } from "@/components/ui/Reveal";
import { Portrait } from "@/components/ui/Portrait";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata("/about", { ogType: "profile" });

const JSON_LD = [
        webPageJsonLd("/about", "AboutPage", { mainEntity: { "@id": ID.person }, breadcrumb: { "@id": breadcrumbId("/about") } }),
        breadcrumbJsonLd("/about", "About"),
        faqPageJsonLd(),
      ];

const SKILLS = ["Google Ads", "Performance Max", "Merchant Center", "GA4", "Google Tag Manager", "Meta CAPI", "Looker Studio", "Shopify", "Liquid", "WordPress", "WooCommerce", "Elementor Pro", "Speed optimisation", "Technical SEO"];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <section className="bg-grid rule-b ambient-host">
        <AmbientGlow />
        <div className="container-page grid items-center gap-8 py-12 sm:gap-10 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-12 lg:py-20">
          <Portrait alt="Portrait of Imran" className="animate-rise mx-auto aspect-[4/5] w-full max-w-sm lg:mx-0 rounded-[2rem] bg-muted shadow-soft" />
          <div>
            <p className="eyebrow animate-rise">About me</p>
            <h1 className="page-hero-title title-settle mt-4 font-bold">Hi, I'm Imran.</h1>
            <p className="animate-rise mt-6 text-lg text-muted-foreground" style={{ animationDelay: "180ms" }}>
              I'm a web developer and digital marketer from {SITE.location}. I help e-commerce brands and service
              businesses build websites that convert, set up analytics they can trust, and run Google Ads that are
              profitable.
            </p>
            <p className="animate-rise mt-4 text-lg text-muted-foreground" style={{ animationDelay: "270ms" }}>
              Most businesses lose money in the gaps — a slow store, broken tracking, or ads optimised on bad data. I
              close those gaps by handling the website, the tracking and the ads together.
            </p>
            <Reveal className="mt-8 flex flex-wrap gap-2" delay={360}>
              {SKILLS.map((s) => (
                <span key={s} className="pill rounded-full px-3 py-1.5 text-sm font-semibold">{s}</span>
              ))}

            </Reveal>
          </div>
        </div>
      </section>
      <section className="container-page py-20">
        <SectionHead eyebrow="FAQ" title="Working with me" />
        <Faq />
      </section>
      <CtaBand />
    </>
  );
}
