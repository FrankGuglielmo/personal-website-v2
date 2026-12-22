import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/paradiso/operator", destination: "/paradiso-operator.html" }, { source: "/paradiso/fellow", destination: "/paradiso.html" }, { source: "/handshake-mission/paradiso", destination: "/paradiso.html" }, { source: "/handshake-mission", destination: "/handshake-mission.html" }];
  },
  async redirects() {
    return [
      { source: "/Librario/privacy", destination: "https://www.getlibrario.com/privacy", permanent: true },
      { source: "/librario/privacy", destination: "https://www.getlibrario.com/privacy", permanent: true },
      { source: "/Librario/support", destination: "https://www.getlibrario.com/support", permanent: true },
      { source: "/librario/support", destination: "https://www.getlibrario.com/support", permanent: true },
      // Legacy CRA routes → Next.js destinations
      { source: "/Atom", destination: "/Atom/support", permanent: true },
      // The old site addressed posts by number
      { source: "/blog/3", destination: "/blog/gta-6-launch-day", permanent: true },
    ];
  },
};

export default nextConfig;
