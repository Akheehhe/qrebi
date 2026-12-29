import type { Faq } from './faq'
import { at, type Lang } from './lang'
import { page } from './pages'
import { DELIVERY, PRICES as P } from './prices'
import { PRODUCTS, type Product } from './products'

export const SITE = 'https://qrebi.ge'

export const organizationJsonLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: 'QRebi',
  legalName: 'შპს სორს ჯგუფი',
  alternateName: ['QRebi.ge', 'Source Group LLC'],
  taxID: '405880738',
  url: SITE,
  logo: `${SITE}/img/qrebi-mark-512.png`,
  image: `${SITE}/og/home-ka.jpg`,
  description:
    lang === 'en'
      ? 'NFC and QR cards for businesses in Georgia: Google reviews, payments (TBC, Bank of Georgia), social media and menus. Digital menus for restaurants. Delivery across Georgia.'
      : 'NFC და QR ბარათები ბიზნესისთვის: Google შეფასება, გადახდა (TBC, საქართველოს ბანკი), სოცქსელები და მენიუ. ციფრული მენიუ რესტორნებისთვის. მიტანა მთელ საქართველოში.',
  telephone: '+995592105419',
  email: 'qrebinfc@gmail.com',
  address: { '@type': 'PostalAddress', addressCountry: 'GE' },
  areaServed: { '@type': 'Country', name: 'Georgia' },
  // the same accounts we print on the cards and posters
  sameAs: ['https://www.instagram.com/qrebi.ge/', 'https://www.tiktok.com/@qrebi.ge'],
  contactPoint: [
    { '@type': 'ContactPoint', telephone: '+995592105419', contactType: 'sales', availableLanguage: ['Georgian', 'English'] },
  ],
})

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'QRebi',
  alternateName: ['QRebi.ge', 'qrebi.ge'],
  inLanguage: ['ka', 'en'],
  publisher: { '@id': `${SITE}/#org` },
}

/** FAQPage built from the very list the page renders, in the page's language. */
export function faqJsonLd(items: Faq[], lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: lang === 'en' ? f.qEn : f.qGe,
      acceptedAnswer: { '@type': 'Answer', text: lang === 'en' ? f.aEn : f.aGe },
    })),
  }
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[], lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${SITE}${at(lang, t.path)}`,
    })),
  }
}

const ships = (value: number, addressRegion?: string) => ({
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value, currency: 'GEL' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'GE', ...(addressRegion && { addressRegion }) },
})

/** One card, its photograph and its price. No ratings: there are none to show. */
export function productJsonLd(p: Product, lang: Lang, description?: string) {
  const url = `${SITE}${at(lang, p.href)}`
  const en = lang === 'en'
  const offer = (price: number, name?: string) => ({
    '@type': 'Offer',
    ...(name && { name }),
    price,
    priceCurrency: 'GEL',
    availability: 'https://schema.org/InStock',
    itemCondition: 'https://schema.org/NewCondition',
    url,
    seller: { '@id': `${SITE}/#org` },
    // GE-TB is Tbilisi in ISO 3166-2
    shippingDetails: [ships(DELIVERY.tbilisi, 'GE-TB'), ships(DELIVERY.regions)],
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: lang === 'en' ? `QRebi ${p.en}` : `QRebi ${p.ge}`,
    description: description ?? (lang === 'en' ? p.doesEn : p.doesGe),
    url,
    image: [`${SITE}${p.img}`],
    brand: { '@type': 'Brand', name: 'QRebi' },
    offers: p.key === 'review'
      ? [
          offer(P.reviewPlain, en ? 'Without a stand' : 'სადგამის გარეშე'),
          offer(P.reviewStand, en ? 'With a stand' : 'სადგამით'),
          offer(P.customDesign, en ? 'With your logo' : 'შენი ლოგოთი'),
        ]
      : offer(p.price),
  }
}

/** The digital menu is work we do, not a thing in a box: a service with its
 *  one-time price, its monthly price and the card for each table. */
export function menuJsonLd(lang: Lang) {
  const en = lang === 'en'
  const m = page('menu')
  const url = `${SITE}${at(lang, m.path)}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: en ? 'QRebi digital QR menu for restaurants' : 'QRebi ციფრული QR მენიუ რესტორნისთვის',
    serviceType: en ? 'Digital restaurant menu' : 'ციფრული მენიუ რესტორნისთვის',
    description: en ? m.descEn : m.descGe,
    url,
    image: `${SITE}/img/cards/menu-card.webp`,
    provider: { '@id': `${SITE}/#org` },
    areaServed: { '@type': 'Country', name: 'Georgia' },
    offers: [
      { '@type': 'Offer', name: en ? 'Set-up, once' : 'დამზადება, ერთხელ', price: P.menuSite, priceCurrency: 'GEL', url },
      {
        '@type': 'Offer', name: en ? 'Monthly fee' : 'თვიური გადასახადი', url,
        priceSpecification: { '@type': 'UnitPriceSpecification', price: P.menuSiteMonthly, priceCurrency: 'GEL', unitCode: 'MON' },
      },
      { '@type': 'Offer', name: en ? 'Table card, each' : 'მაგიდის ბარათი, ცალი', price: P.menuCard, priceCurrency: 'GEL', url },
    ],
  }
}

/** The shelf on the home page, as a list of the pages it links to. */
export function productListJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: PRODUCTS.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: lang === 'en' ? p.en : p.ge,
      url: `${SITE}${at(lang, p.href)}`,
    })),
  }
}
