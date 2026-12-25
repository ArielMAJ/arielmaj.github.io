import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

/** The apps that the portfolio opens inside the page */
const apps = [
  'https://gestao.artadevs.tech',
  'https://interface.edgesimpy.artadevs.tech',
  'https://front.finances.artadevs.tech',
  'https://gh-viz.artadevs.tech',
];

const contentSecurityPolicy = Object.entries({
  'default-src': "'none'",
  // Next.js writes scripts in the page. Without allowing them, no page could be ready before someone asks for it
  'script-src': "'self' 'unsafe-inline'",
  'style-src': "'self' 'unsafe-inline'",
  'img-src': "'self' data:",
  'font-src': "'self'",
  'connect-src': "'self'",
  'frame-src': apps.join(' '),
  'manifest-src': "'self'",
  'base-uri': "'none'",
  'form-action': "'none'",
  // No other website can show this one inside of it
  'frame-ancestors': "'none'",
})
  .map(([name, value]) => `${name} ${value}`)
  .join('; ');

const securityHeaders = {
  'Content-Security-Policy': contentSecurityPolicy,
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), geolocation=(), microphone=(), payment=(), usb=()',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
};

const nextConfig: NextConfig = {
  // These two stop `next dev` from writing an AGENTS.md file
  agentRules: false,
  experimental: {agentUpgrade: false},
  poweredByHeader: false,
  reactStrictMode: true,
  headers: async () =>
    // `next dev` needs more than what is allowed
    process.env.NODE_ENV === 'production'
      ? [{source: '/(.*)', headers: Object.entries(securityHeaders).map(([key, value]) => ({key, value}))}]
      : [],
};

export default createNextIntlPlugin()(nextConfig);
