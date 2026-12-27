import type { MetadataRoute } from 'next'
import { at, type Lang } from '@/lib/lang'
import { PAGES } from '@/lib/pages'
import { SITE } from '@/lib/seo'

/* The dates are when a page's words last changed, not when the site was built:
   search engines stop trusting a date that moves on every deploy. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (lang: Lang, path: string) => SITE + at(lang, path)
  return (['ka', 'en'] as const).flatMap((lang) =>
    PAGES.map((p) => ({
      url: url(lang, p.path),
      lastModified: p.updated,
      alternates: { languages: { ka: url('ka', p.path), en: url('en', p.path), 'x-default': url('ka', p.path) } },
    })))
}
