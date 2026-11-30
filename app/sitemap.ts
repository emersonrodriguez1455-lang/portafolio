import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { PROJECTS, projectPath } from '@/lib/portfolio'
import { POSTS, postPath } from '@/lib/blog'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...PROJECTS.map((p) => ({
      url: `${SITE_URL}${projectPath(p.id)}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [`${SITE_URL}${p.og}`],
    })),
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    ...POSTS.map((p) => ({
      url: `${SITE_URL}${postPath(p.slug)}`,
      lastModified: new Date(p.date + 'T12:00:00Z'),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/llms.txt`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/cv/emerson-sontay-cv.pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ]
}
