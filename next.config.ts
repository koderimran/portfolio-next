import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The E-commerce Service Package page was removed; its address now leads to the WooCommerce Store Package.
      { source: "/ecommerce-service-package", destination: "/offer/woocommerce-store", permanent: true },
    ];
  },
};

export default nextConfig;
