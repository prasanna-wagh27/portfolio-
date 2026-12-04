import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // opened inline in a new tab; the filename is what the viewer saves it as
        source: "/Prasanna-Wagh-Fullstack-Engineer.pdf",
        headers: [
          { key: "Content-Disposition", value: 'inline; filename="Prasanna-Wagh-Fullstack-Engineer.pdf"' },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
    ];
  },
  // the case study pages were removed; old links land on the work section
  async redirects() {
    return [{ source: "/work/:slug", destination: "/#work", permanent: false }];
  },
};

export default nextConfig;
