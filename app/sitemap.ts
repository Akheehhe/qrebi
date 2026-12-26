import type { MetadataRoute } from 'next'
import { PAGES } from '@/lib/pages'
import { SITE } from '@/lib/seo'

/* The dates are when a page's words last changed, not when the site was built:
   search engines stop trusting a date that moves on every deploy. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: `${SITE}${p.path}`,
    lastModified: p.updated,
    changeFrequency: p.path === '/' ? 'weekly' : 'monthly',
    priority: p.path === '/' ? 1 : 0.9,
  }))
}
