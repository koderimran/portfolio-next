import { Sparkles, Wallet, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/data/shared/services";
import { HOME } from "@/data/pages/home";
import { servicePage } from "@/data/pages/service-pages";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import styles from "./HomeServices.module.css";

const { serviceCard } = HOME;

export function HomeServices() {
  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-2">
      {SERVICES.map((service, index) => {
        return (
          <ServiceCard key={service.slug} delay={index * 85} className="group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] border bg-card">
            <div className="relative z-10 flex flex-1 flex-col p-6 [@media(max-width:380px)]:p-[1.1rem] sm:p-8">
              <div className="flow-root">
                <span className="float-right ml-3 select-none text-right text-[3.5rem] font-black leading-[0.85] tracking-[-0.09em] text-foreground/[0.055] sm:text-[5.5rem]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className="inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold text-(--tag-fg) bg-(--tag-bg) border-(--tag-border)">
                  {serviceCard.badge}
                </div>
                <h3 className="text-reveal mt-2 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-[1.7rem]">{service.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-muted-foreground">{service.short}</p>

              <div className={cn(styles.audience, "mt-4 rounded-xl border px-4 py-3.5")}>
                <p className={cn(styles.audienceLabel, "text-xs font-extrabold uppercase tracking-[0.15em]")}>{serviceCard.audienceLabel}</p>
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
              <div className={cn(styles.cta, "mt-auto pt-6")}>
                <Button href={`/services/${service.slug}`} variant="secondary" size="lg" arrow="up-right">
                  {serviceCard.explore}
                </Button>
                <Button href="/contact" variant="outline" size="lg" arrow="right">
                  {serviceCard.discuss}
                </Button>
              </div>
            </div>
          </ServiceCard>
        );
      })}
    </div>
  );
}
