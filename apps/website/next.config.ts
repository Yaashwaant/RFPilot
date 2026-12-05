import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  allowedDevOrigins: ["localhost", "127.0.0.1", "192.168.1.107"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async rewrites() {
    const apiTarget = process.env.INTERNAL_API_URL || "http://127.0.0.1:8000";
    const webTarget = process.env.INTERNAL_WEB_URL || "http://127.0.0.1:3002";
    return [
      {
        source: "/api/:path*",
        destination: `${apiTarget}/api/:path*`,
      },
      {
        source: "/projects",
        destination: `${webTarget}/projects`,
      },
      {
        source: "/projects/:path*",
        destination: `${webTarget}/projects/:path*`,
      },
      {
        source: "/knowledge",
        destination: `${webTarget}/knowledge`,
      },
      {
        source: "/knowledge/:path*",
        destination: `${webTarget}/knowledge/:path*`,
      },
      {
        source: "/web-app/:path*",
        destination: `${webTarget}/:path*`,
      },
    ];
  },
};

export default nextConfig;
