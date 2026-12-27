import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // Tells coding agents about security upgrades only
    agentUpgrade: 'security',
  },
};

export default nextConfig;
