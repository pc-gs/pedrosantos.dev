import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      ...(process.env.NODE_ENV === "production"
        ? [
            { source: "/2027/belmonte", destination: "/", permanent: false },
            {
              source: "/2027/belmonte/projects",
              destination: "/work",
              permanent: false,
            },
            {
              source: "/2027/belmonte/:kind(work|blog|log|writing)/:slug?",
              destination: "/:kind/:slug?",
              permanent: false,
            },
          ]
        : []),
      { source: "/projects", destination: "/work", permanent: true },
      {
        source: "/projects/:slug",
        destination: "/work/:slug",
        permanent: true,
      },
      { source: "/favicon.ico", destination: "/icon.svg", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "seeklogo.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "user-images.githubusercontent.com",
      },
    ],
  },
};

export default nextConfig;
