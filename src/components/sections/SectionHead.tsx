import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: ReactNode; text?: string }) {
  return (
    <Reveal className="w-full lg:max-w-[50%]">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="text-reveal mt-3 text-3xl font-bold md:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted-foreground">{text}</p>}
    </Reveal>
  );
}
