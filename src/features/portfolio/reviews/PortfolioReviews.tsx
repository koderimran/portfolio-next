import { Reviews } from "@/components/sections/Reviews";
import { AmbientGlow } from "@/components/ui/Ambient";

/** The reviews section of the Portfolio page, the last one before the closing call to action (so no rule under it). */
export function PortfolioReviews() {
  return (
    <section className="home-section-divider home-section-divider--no-bottom-rule ambient-host testimonial-section overflow-hidden py-20 text-foreground">
      <AmbientGlow variant="proof" />
      <div className="container-page">
        <Reviews />
      </div>
    </section>
  );
}
