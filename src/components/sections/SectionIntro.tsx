import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/**
 * Home-page section header: below 1024px the title is full width with the description under it; from 1024px up the
 * title takes the left 50% and the description (or the action, right-aligned) the right 50%.
 */
export function SectionIntro({ eyebrow, title, text, action }: { eyebrow: string; title: ReactNode; text?: string; action?: ReactNode }) {
  return (
    <Reveal className="w-full">
      <div className={cn("grid grid-cols-1 items-end lg:grid-cols-2 lg:gap-x-12 lg:gap-y-0", action ? "gap-y-5" : "gap-y-4")}>
        <div className="min-w-0">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="text-reveal mt-3 text-3xl leading-[1.12] font-bold [overflow-wrap:anywhere] sm:text-4xl md:text-5xl md:leading-[1.05]">{title}</h2>
        </div>
        {text && <p className="min-w-0 text-base leading-[1.6] text-muted-foreground md:text-lg lg:pb-[0.4rem]">{text}</p>}
        {action && <div className="flex min-w-0 items-end justify-start lg:justify-end lg:pb-1">{action}</div>}
      </div>
    </Reveal>
  );
}
