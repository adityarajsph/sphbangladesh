const path = require('node:path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async rewrites() {
    return [
      { source: '/mbbs-in-russia', destination: '/countries/russia' },
      { source: '/mbbs-in-kyrgyzstan', destination: '/countries/kyrgyzstan' },
      { source: '/mbbs-in-kazakhstan', destination: '/countries/kazakhstan' },
      { source: '/mbbs-in-uzbekistan', destination: '/countries/uzbekistan' },
      { source: '/mbbs-in-georgia', destination: '/countries/georgia' },
    ];
  },
};

module.exports = nextConfig;
