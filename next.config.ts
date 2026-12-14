import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365,
    qualities: [60, 65, 70, 75, 80, 90],
    dangerouslyAllowSVG: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.indiaholidaydestinations.com",
      },
      {
        protocol: "https",
        hostname: "treks.indiaholidaydestination.com",
      },
      {
        protocol: "https",
        hostname: "api.treks.indiaholidaydestination.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3010",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "4000",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "4000",
      },
      {
        protocol: "https",
        hostname: "eegoitaly.in",
      },
      {
        protocol: "https",
        hostname: "images.stockcake.com",
      },
      {
        protocol: "https",
        hostname: "i.pinimg.com",
      },
    ],
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-accordion",
      "@radix-ui/react-dialog",
      "@radix-ui/react-label",
      "@radix-ui/react-navigation-menu",
      "@radix-ui/react-scroll-area",
      "@radix-ui/react-select",
      "@radix-ui/react-separator",
      "@radix-ui/react-slot",
      "@radix-ui/react-tabs",
      "@radix-ui/react-visually-hidden",
      "embla-carousel-react",
      "zustand",
      "@tanstack/react-virtual",
      "sonner",
      "class-variance-authority",
      "react-markdown",
      "remark-gfm",
      "axios",
    ],
  },
  async rewrites() {
    // Always proxy to the local Express process — never the public site URL
    // (that would loop when API_URL points at the same hostname).
    const apiOrigin = (process.env.API_PROXY_ORIGIN || "http://127.0.0.1:4000").replace(
      /\/$/,
      "",
    );

    return [
      { source: "/blog", destination: "/blogs" },
      { source: "/blog/:slug", destination: "/blogs/:slug" },
      // Local uploads live on Express; needed for next/image + local/dev without nginx.
      { source: "/api/uploads/:path*", destination: `${apiOrigin}/api/uploads/:path*` },
      { source: "/api/:path*", destination: `${apiOrigin}/api/:path*` },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "Accept-CH", value: "Sec-CH-UA-Mobile, Viewport-Width" },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
      {
        source: "/favicon.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/icons/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Only in production: dev file names don't change, so caching them hides edits.
      ...(process.env.NODE_ENV === "production"
        ? [
          {
            source: "/_next/static/:path*",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=31536000, immutable",
              },
            ],
          },
          ]
        : []),
    ];
  },
};

let exportedConfig: NextConfig = nextConfig;

if (process.env.ANALYZE === "true") {
  try {
    // Optional — only used for `npm run analyze`
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const withBundleAnalyzer = require("@next/bundle-analyzer")({
      enabled: true,
    });
    exportedConfig = withBundleAnalyzer(nextConfig);
  } catch {
    exportedConfig = nextConfig;
  }
}

export default exportedConfig;
