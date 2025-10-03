import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react']
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'bni.co.il',
        pathname: '/web/open/appsCmsImageDownload',
        port: ''
      },
      {
        protocol: 'https',
        hostname: 'cdn.bniconnectglobal.com',
        pathname: '/**',
        port: ''
      }
    ]
  }
};

export default withNextIntl(nextConfig);