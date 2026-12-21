import type { NextConfig } from "next";
import imageRedirects from "./src/lib/image-redirects.json";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    // Match only migrated public assets. Parentheses in logo names are literal.
    const encoded = (url: string) => encodeURI(url).replace(/\(/g, "%28").replace(/\)/g, "%29");
    return Object.entries(imageRedirects).flatMap(([from, to]) => {
      const sources = new Set([encodeURI(from).replace(/[()]/g, "\\$&"), encoded(from)]);
      return Array.from(sources, source => ({ source, destination: encoded(to), permanent: true }));
    });
  },
  images: {
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io',
      },
    ],
  },

  async headers() {
    return [
      {
        source: '/sitemap.xsl',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/xsl; charset=utf-8',
          },
        ],
      },
    ];
  },
};

export default nextConfig;