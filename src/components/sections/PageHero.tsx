import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { AmbientGlow } from "@/components/ui/Ambient";
import { BOOK_CALL } from "@/data/shared/common";

export function PageHero({ eyebrow, title, text, cta = BOOK_CALL.label, compact = false, extraAction }: { eyebrow: string; title: string; text: string; cta?: string; compact?: boolean; extraAction?: ReactNode }) {
  return (
    <section className="bg-grid rule-b ambient-host">
      <AmbientGlow />
      <div className={compact ? "container-page py-12 md:py-16" : "container-page py-20 md:py-28"}>
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="page-hero-title title-settle mt-3 max-w-4xl font-bold">{title}</h1>
        <p className="animate-rise mt-4 text-lg text-muted-foreground md:max-w-2xl" style={{ animationDelay: "180ms" }}>{text}</p>
        {extraAction ? (
          // Two buttons: the extra action is the one primary button, the contact button is the secondary (outline) one.
          // Stacked and full width on phones (767px and below), one row from 768px up.
          <div className="page-hero-actions animate-rise mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center" style={{ animationDelay: "270ms" }}>
            {extraAction}
            <Link href={BOOK_CALL.href} className="page-hero-cta btn btn-lg btn-outline w-full md:w-auto">
              {cta} <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <Link href={BOOK_CALL.href} className="page-hero-cta btn btn-lg btn-ink animate-rise mt-6" style={{ animationDelay: "270ms" }}>
            {cta} <ArrowUpRight className="btn-arrow-up size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
