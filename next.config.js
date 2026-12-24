/** @type {import('next').NextConfig} */
const nextConfig = {
  // These two stop `next dev` from writing an AGENTS.md file
  agentRules: false,
  experimental: {agentUpgrade: false},
  pageExtensions: ['tsx', 'mdx', 'ts'],
  poweredByHeader: false,
  reactStrictMode: true,
};

module.exports = nextConfig;
