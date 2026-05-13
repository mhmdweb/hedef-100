// next.config.ts

import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable React strict mode for development
  reactStrictMode: true,

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    domains: [
      'localhost',
      'images.unsplash.com',
      'via.placeholder.com',
      // Add your CDN domains here
    ],
  },

  // Internationalization (optional)
  // i18n: {
  //   locales: ['en', 'tr', 'ar'],
  //   defaultLocale: 'en',
  // },

  // Headers for security
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },

  // Redirects
  async redirects() {
    return [
      {
        source: '/old-page',
        destination: '/new-page',
        permanent: true,
      },
    ]
  },

  // Rewrites
  async rewrites() {
    return {
      beforeFiles: [
        // Rewrite /sitemap.xml to /api/sitemap
        {
          source: '/sitemap.xml',
          destination: '/api/sitemap',
        },
      ],
    }
  },

  // Environment variables
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  },

  // SWR configuration
  swcMinify: true,

  // Production source maps (optional)
  productionBrowserSourceMaps: false,

  // Experimental features
  experimental: {
    // optimizePackageImports: ['lucide-react'],
  },

  // Webpack configuration
  webpack: (config, { isServer }) => {
    return config
  },
}

export default nextConfig
