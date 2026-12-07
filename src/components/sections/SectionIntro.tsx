import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

/** Home-page section header: below 1024px the title is full width with the description under it; from 1024px up the title takes the left 50% and the description the right 50%. */
export function SectionIntro({ eyebrow, title, text, action }: { eyebrow: string; title: ReactNode; text?: string; action?: ReactNode }) {
  return (
    <Reveal className="w-full">
      <div className={`section-intro${action ? " section-intro--action" : ""}`}>
        <div className="section-intro-title">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="text-reveal mt-3 font-bold">{title}</h2>
        </div>
        {text && <p className="section-intro-text text-muted-foreground">{text}</p>}
        {action && <div className="section-intro-action">{action}</div>}
      </div>
    </Reveal>
  );
}
