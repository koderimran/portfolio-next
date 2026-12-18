import { AmbientGlow } from "@/components/ui/Ambient";
import { Reviews } from "@/components/sections/Reviews";

/** The testimonials section of the home page. */
export function HomeReviews() {
  return (
    <section className="home-section-divider ambient-host testimonial-section overflow-hidden py-20 text-foreground">
      <AmbientGlow variant="proof" />
      <div className="container-page">
        <Reviews tone="paper" />
      </div>
    </section>
  );
}
