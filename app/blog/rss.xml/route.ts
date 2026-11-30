import { POSTS, postPath } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'
import { site } from '@/lib/portfolio'

export const dynamic = 'force-static'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function GET() {
  const items = POSTS.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE_URL}${postPath(p.slug)}</link>
      <guid>${SITE_URL}${postPath(p.slug)}</guid>
      <pubDate>${new Date(p.date + 'T12:00:00Z').toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog · ${esc(site.name)}</title>
    <link>${SITE_URL}/blog</link>
    <description>Notas de ${esc(site.name)} sobre backend, proyectos y aprendizaje.</description>
    <language>es</language>
${items}
  </channel>
</rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
