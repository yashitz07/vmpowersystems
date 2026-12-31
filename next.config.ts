import type { NextConfig } from 'next';

const config: NextConfig = {
  // the local database must stay a normal Node module
  serverExternalPackages: ['@electric-sql/pglite'],
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(free-electrical-panel-design|thank-you|design-thank-you).html', destination: '/:page', permanent: true }
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
    ] }];
  }
};
export default config;
