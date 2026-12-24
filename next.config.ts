import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  // These two stop `next dev` from writing an AGENTS.md file
  agentRules: false,
  experimental: {agentUpgrade: false},
  poweredByHeader: false,
  reactStrictMode: true,
};

export default createNextIntlPlugin()(nextConfig);
