import { CtaBand } from "@/components/sections/CtaBand";
import { PortfolioHero } from "@/features/portfolio/hero/PortfolioHero";
import { PortfolioWorks } from "@/features/portfolio/works/PortfolioWorks";
import { PortfolioStats } from "@/features/portfolio/stats/PortfolioStats";
import { PortfolioReviews } from "@/features/portfolio/reviews/PortfolioReviews";

/** The Portfolio page, top to bottom. `Reviews` and `CtaBand` are shared with other pages. */
export function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <PortfolioWorks />
      <PortfolioStats />
      <PortfolioReviews />
      <CtaBand />
    </>
  );
}
