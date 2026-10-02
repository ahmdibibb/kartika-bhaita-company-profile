import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**'
      }
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co'
      }
    ]
  },
  async headers() {
    const securityHeaders = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
      },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' }
    ]

    if (process.env.NODE_ENV === 'production') {
      securityHeaders.push({
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload'
      })
    }

    return [
      {
        source: '/:path*',
        headers: securityHeaders
      }
    ]
  },
  async rewrites() {
    return [
      { source: '/tentang', destination: '/about' },
      { source: '/kontak', destination: '/contact' },
      { source: '/layanan', destination: '/services' },
      { source: '/layanan/:slug*', destination: '/services/:slug*' },
      { source: '/proyek', destination: '/projects' },
      { source: '/proyek/:slug*', destination: '/projects/:slug*' },
      { source: '/en/kontak', destination: '/contact' },
      { source: '/en/layanan', destination: '/services' },
      { source: '/en/layanan/:slug*', destination: '/services/:slug*' },
      { source: '/en/proyek', destination: '/projects' },
      { source: '/en/proyek/:slug*', destination: '/projects/:slug*' },
      { source: '/en/tentang', destination: '/about' },
      { source: '/en/contact', destination: '/contact' },
      { source: '/en/services', destination: '/services' },
      { source: '/en/services/:slug*', destination: '/services/:slug*' },
      { source: '/en/projects', destination: '/projects' },
      { source: '/en/projects/:slug*', destination: '/projects/:slug*' },
      { source: '/en/about', destination: '/about' }
    ]
  },
  turbopack: {
    root: path.resolve(dirname)
  },
  webpack(webpackConfig) {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs']
    }

    return webpackConfig
  }
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
