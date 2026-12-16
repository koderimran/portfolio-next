import { BUNDLE } from "@/data/shared/package";
import { WOOCOMMERCE_PAGE } from "@/data/pages/woocommerce-store";
import { PACKAGE_PROCESS } from "@/data/shared/process";
import { PackageLanding } from "@/features/woocommerce-store/package-landing/PackageLanding";

/**
 * Landing page of the WooCommerce Store Package (store redesign + tracking implementation + ads management for
 * stores on WordPress with WooCommerce), the one package of the site. The markup is
 * package-landing/PackageLanding.tsx; the text comes from BUNDLE (src/data/shared/package.ts),
 * WOOCOMMERCE_PAGE (src/data/pages/woocommerce-store.ts) and PACKAGE_PROCESS (src/data/shared/process.ts). The home
 * band, the Services hero button and the footer link to it. It shows the client offer strip (OFFER,
 * shared/offer.ts): pass `showOffer={false}` to PackageLanding to leave it out. The old address
 * /ecommerce-service-package redirects here (next.config.ts).
 */
export function WooCommerceStorePage() {
  return <PackageLanding bundle={BUNDLE} copy={WOOCOMMERCE_PAGE} steps={PACKAGE_PROCESS} />;
}
