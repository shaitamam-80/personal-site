import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // info.shaitamam.com served a full duplicate of the site; send it to the main domain.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "info.shaitamam.com" }],
        destination: "https://www.shaitamam.com/:path*",
        permanent: true,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
