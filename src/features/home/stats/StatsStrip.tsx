import { HOME } from "@/data/pages/home";
import { Reveal } from "@/components/ui/Reveal";
import { SkillsMarquee } from "@/features/home/stats/SkillsMarquee";

/** The strip under the hero: the row of tools and figures, between two hairlines. */
export function StatsStrip() {
  return (
    <div className="home-section-top-rule home-stats-section">
      <Reveal>
        <SkillsMarquee items={HOME.marquee.items} label={HOME.marquee.label} />
      </Reveal>
    </div>
  );
}
