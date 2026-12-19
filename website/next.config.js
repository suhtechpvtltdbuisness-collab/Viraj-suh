/** @type {import('next').NextConfig} */
const nextConfig = {
  // The application has MongoDB-backed route handlers, so it must run on a
  // server-capable Next.js deployment rather than a static export host.
  eslint: {
    ignoreDuringBuilds: false,
  },
  images: {
    unoptimized: false,
    // Pictures uploaded from the admin panel.
    remotePatterns: [{ protocol: "https", hostname: "ik.imagekit.io" }],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  swcMinify: true,
  productionBrowserSourceMaps: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  // Forms, gold rates and uploaded images are served by the backend.
  async rewrites() {
    const backend = (process.env.BACKEND_URL || "http://localhost:4000").replace(/\/$/, "");
    return ["contact", "doorstep-service", "gold-check", "gold-rates", "gold-sell", "loan-calculator", "media/:id"].map(
      (path) => ({ source: `/api/${path}`, destination: `${backend}/api/${path}` }),
    );
  },
  async redirects() {
    // The admin panel is a separate app; send /admin to wherever it runs.
    const adminUrl =
      process.env.ADMIN_URL ||
      (process.env.NODE_ENV === "development" ? "http://localhost:3001" : "");

    return [
      ...(adminUrl ? [{ source: "/admin", destination: adminUrl, permanent: false }] : []),
    ];
  },
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      // Only for production builds, where every file name contains a content hash.
      // In development the names repeat, so a cached copy would outlive the code.
      ...(process.env.NODE_ENV === "production"
        ? [
            {
              source: "/_next/static/:path*",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
              ],
            },
          ]
        : []),
    ];
  },
};

module.exports = nextConfig;
