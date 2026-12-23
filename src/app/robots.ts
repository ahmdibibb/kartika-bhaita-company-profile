import type { MetadataRoute } from 'next'

import { absoluteURL } from '@/lib/paths'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        allow: ['/', '/api/media/'],
        disallow: ['/admin', '/api'],
        userAgent: '*'
      }
    ],
    sitemap: absoluteURL('/sitemap.xml')
  }
}
