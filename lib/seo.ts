import type { Faq } from './faq'

export const SITE = 'https://qrebi.ge'

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: 'QRebi',
  alternateName: 'QRebi.ge',
  url: SITE,
  logo: `${SITE}/qrebi-og.png`,
  image: `${SITE}/qrebi-og.png`,
  description:
    'NFC ბარათები და ციფრული QR/NFC მენიუ რესტორნებისთვის, შეფასებისთვის, გადარიცხვისთვის და სოცქსელებისთვის. მიწოდება მთელ საქართველოში.',
  telephone: '+995592105419',
  email: 'qrebinfc@gmail.com',
  areaServed: { '@type': 'Country', name: 'Georgia' },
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
