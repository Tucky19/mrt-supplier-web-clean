import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  // Serve checked-in assets directly; image transformations currently return 402.
  images: { unoptimized: true },
  allowedDevOrigins: ["192.168.1.49", "192.168.1.33"],
  skipProxyUrlNormalize: true,
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      {
        source: "/catalog",
        destination: "/th/products",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
