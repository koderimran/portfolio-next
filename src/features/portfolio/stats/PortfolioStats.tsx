import { DEMO_STATS, PORTFOLIO } from "@/data/pages/portfolio";
import { SHOW_DEMO_BADGE } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

/** The three figures under the works. Shows nothing when `DEMO_STATS` is empty (src/data/pages/portfolio.ts). */
export function PortfolioStats() {
  if (DEMO_STATS.length === 0) return null;
  return (
    <section className="container-page pb-20">
      <div className="grid gap-6 rounded-3xl border bg-card p-8 text-center md:grid-cols-3 md:p-10">
        {DEMO_STATS.map((stat) => (
          <Reveal key={stat.label}>
            <p className="text-reveal font-display text-4xl font-bold md:text-5xl">{stat.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </Reveal>
        ))}
      </div>
      {SHOW_DEMO_BADGE && (
        <p className="mt-3 text-center text-xs text-muted-foreground">{PORTFOLIO.demoStatsNote}</p>
      )}
    </section>
  );
}
