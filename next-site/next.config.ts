import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/handshake-mission", destination: "/handshake-mission.html" }];
  },
  async redirects() {
    return [
      // Legacy CRA routes → Next.js destinations
      { source: "/Atom", destination: "/Atom/support", permanent: true },
      // The old site addressed posts by number
      { source: "/blog/3", destination: "/blog/gta-6-launch-day", permanent: true },
    ];
  },
};

export default nextConfig;
