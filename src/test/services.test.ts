import { describe, expect, it } from "vitest";
import { SERVICES } from "@/data/shared/services";

describe("Services", () => {
  it("uses the agreed names and URL slugs", () => {
    // Each slug is a public URL, /services/<slug> (home cards, footer, Services page), and still the anchor
    // /services#service-<slug> of its panel on the Services page.
    expect(SERVICES.map((s) => [s.slug, s.title])).toEqual([
      ["web-analytics-tracking", "Web Analytics & Advanced Tracking"],
      ["ads-management-optimization", "Paid Ads Management & Optimization"],
      ["shopify-design-tracking-ads", "Shopify Store Design, Tracking & Ads"],
      ["wordpress-design-tracking-ads", "WordPress Website Design, Tracking & Ads"],
    ]);
  });

  it("has unique slugs that are safe to use as anchor ids", () => {
    const slugs = SERVICES.map((s) => s.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
});
