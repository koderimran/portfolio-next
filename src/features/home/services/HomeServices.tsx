import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles, Wallet, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/data/shared/services";
import { HOME } from "@/data/pages/home";
import { servicePage } from "@/data/pages/service-pages";
import { Reveal } from "@/components/ui/Reveal";

const { serviceCard } = HOME;

export function HomeServices() {
  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-2">
      {SERVICES.map((service, index) => {
        return (
          <Reveal key={service.slug} as="article" delay={index * 85} className={`home-service-card home-service-card--${index + 1} group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] border bg-card`}>
            <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-8">
              <div className="flow-root">
                <span className="home-service-watermark float-right ml-3 select-none text-right text-[3.5rem] font-black leading-[0.85] tracking-[-0.09em] text-foreground/[0.055] sm:text-[5.5rem]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className="service-chip inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold">
                  {serviceCard.badge}
                </div>
                <h3 className="home-service-title text-reveal mt-2 text-2xl font-bold leading-tight tracking-tight sm:text-[1.7rem]">{service.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-muted-foreground">{service.short}</p>

              <div className="service-audience mt-4 rounded-xl border px-4 py-3.5">
                <p className="service-audience-label text-xs font-extrabold uppercase tracking-[0.15em]">{serviceCard.audienceLabel}</p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-foreground/85">{servicePage(service.slug)?.bestFor}</p>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <Wallet className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span className="text-sm font-medium">{serviceCard.quote}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span className="text-sm font-medium">{serviceCard.deliverables}</span>
                </div>
              </div>


              {/* mt-auto pins the buttons to the bottom of the card; pt-6 keeps the usual gap above them. */}
              <div className="service-cta-row mt-auto pt-6">
                <Link href={`/services/${service.slug}`} className="btn btn-lg btn-ink">
                  {serviceCard.explore} <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn btn-lg btn-outline">
                  {serviceCard.discuss} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
