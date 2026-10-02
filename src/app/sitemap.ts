import type { MetadataRoute } from 'next'

import { getSiteContent } from '@/lib/content'
import { absoluteURL, localizedPath } from '@/lib/paths'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getSiteContent()
  const generatedAt = new Date()
  const entries: MetadataRoute.Sitemap = []
  const staticPages = ['home', 'about', 'services', 'projects', 'contact'] as const

  for (const page of staticPages) {
    const url = absoluteURL(localizedPath(page))

    entries.push({
      changeFrequency: page === 'home' ? 'weekly' : 'monthly',
      lastModified: generatedAt,
      priority: page === 'home' ? 1 : 0.8,
      url
    })
  }

  for (const service of content.services) {
    entries.push({
      changeFrequency: 'monthly',
      lastModified: generatedAt,
      priority: 0.7,
      url: absoluteURL(localizedPath('services', service.slug))
    })
  }

  for (const project of content.projects) {
    entries.push({
      changeFrequency: 'monthly',
      lastModified: generatedAt,
      priority: 0.75,
      url: absoluteURL(localizedPath('projects', project.slug))
    })
  }

  return entries
}
