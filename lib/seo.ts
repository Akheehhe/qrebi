import type { Faq } from './faq'

export const SITE = 'https://qrebi.ge'

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: 'QRebi',
  legalName: 'შპს სორს ჯგუფი',
  alternateName: 'QRebi.ge',
  url: SITE,
  logo: `${SITE}/img/qrebi-mark-512.png`,
  image: `${SITE}/qrebi-og.png`,
  description:
    'NFC ბარათები და ციფრული QR/NFC მენიუ რესტორნებისთვის, შეფასებისთვის, გადარიცხვისთვის და სოცქსელებისთვის. მიწოდება მთელ საქართველოში.',
  telephone: '+995592105419',
  email: 'qrebinfc@gmail.com',
  areaServed: { '@type': 'Country', name: 'Georgia' },
  // the same accounts we print on the cards and posters
  sameAs: ['https://www.instagram.com/qrebi.ge/', 'https://www.tiktok.com/@qrebi.ge'],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+995592105419',
      contactType: 'sales',
      availableLanguage: ['Georgian', 'English'],
    },
  ],
}

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: SITE,
  name: 'QRebi.ge',
  inLanguage: ['ka', 'en'],
  publisher: { '@id': `${SITE}/#org` },
}

/** FAQPage built from the very list the page renders (Georgian text). */
export function faqJsonLd(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'ka',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.qGe,
      acceptedAnswer: { '@type': 'Answer', text: f.aGe },
    })),
  }
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${SITE}${t.path}`,
    })),
  }
}

/** One card with its price. `low` and `high` differ when there are variants. */
export function productJsonLd(p: {
  name: string
  description: string
  path: string
  low: number
  high?: number
  image?: string
}) {
  const url = `${SITE}${p.path}`
  const common = { priceCurrency: 'GEL', availability: 'https://schema.org/InStock', url }
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    url,
    brand: { '@type': 'Brand', name: 'QRebi' },
    ...(p.image ? { image: `${SITE}${p.image}` } : {}),
    offers:
      p.high && p.high !== p.low
        ? { '@type': 'AggregateOffer', lowPrice: p.low, highPrice: p.high, offerCount: 2, ...common }
        : { '@type': 'Offer', price: p.low, seller: { '@id': `${SITE}/#org` }, ...common },
  }
}
