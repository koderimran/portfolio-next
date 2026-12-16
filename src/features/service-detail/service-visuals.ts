import type { LucideIcon } from "lucide-react";
import { BarChart3, LayoutTemplate, Megaphone, MousePointerClick, ShoppingBag, Target, Unplug } from "lucide-react";
import type { ComponentType } from "react";
import { AdsVisual, RedesignVisual, TrackingVisual, WebsiteVisual } from "@/components/ui/BundleVisuals";

/**
 * The pictures of the service pages, by service slug: the icon of each service, the drawing next to "what is
 * included" and the three problem icons. A new service (src/data/shared/services.ts) needs an entry in the first two.
 */
export const SERVICE_ICONS: Record<string, LucideIcon> = {
  "web-analytics-tracking": BarChart3,
  "ads-management-optimization": Megaphone,
  "shopify-design-tracking-ads": ShoppingBag,
  "wordpress-design-tracking-ads": LayoutTemplate,
};

export const SERVICE_VISUALS: Record<string, ComponentType> = {
  "web-analytics-tracking": TrackingVisual,
  "ads-management-optimization": AdsVisual,
  "shopify-design-tracking-ads": RedesignVisual,
  "wordpress-design-tracking-ads": WebsiteVisual,
};

export const PROBLEM_ICONS = [Unplug, Target, MousePointerClick] as const;
