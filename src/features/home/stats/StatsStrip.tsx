import { HOME } from "@/data/pages/home";
import { Reveal } from "@/components/ui/Reveal";
import { SkillsMarquee } from "@/features/home/stats/SkillsMarquee";

/** The strip under the hero: the row of tools and figures, between two hairlines. */
export function StatsStrip() {
  return (
    <div className="rule-t dark:[border-top:0]">
      <Reveal>
        <SkillsMarquee items={HOME.marquee.items} label={HOME.marquee.label} />
      </Reveal>
    </div>
  );
}
