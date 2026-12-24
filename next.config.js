/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stops `next dev` from writing an AGENTS.md file
  agentRules: false,
  pageExtensions: ['tsx', 'mdx', 'ts'],
  poweredByHeader: false,
  reactStrictMode: true,
};

module.exports = nextConfig;
