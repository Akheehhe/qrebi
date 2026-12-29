import type { Metadata } from 'next'
import { alternates, at, type Lang } from './lang'
import { DELIVERY as D, PRICES as P } from './prices'

/* Every page meant to be found, listed once: its address, its name in the menu,
   its title and description for search engines, and its share picture. The
   sitemap, /llms.txt, the footer and the pages themselves read this list.
   Titles stay under about 580px and descriptions under 920px, which is what
   Google shows. Change `updated` when the words on that page change. */
export type PageKey = 'home' | 'prices' | 'payment' | 'review' | 'social' | 'menu' | 'pos' | 'qr' | 'maps'

export type PageInfo = {
  key: PageKey
  path: string
  ge: string
  en: string
  titleGe: string
  titleEn: string
  descGe: string
  descEn: string
  updated: string
}

export const PAGES: PageInfo[] = [
  {
    key: 'home', path: '/', ge: 'მთავარი', en: 'Home', updated: '2026-12-30',
    titleGe: `NFC ბარათები და QR მენიუ ბიზნესისთვის, ${P.reviewPlain}₾-დან | QRebi`,
    titleEn: 'NFC Cards and QR Menus for Business in Georgia | QRebi',
    descGe: 'კლიენტი ტელეფონს ბარათს ადებს და იხსნება მენიუ, გადახდა, Google შეფასება ან Instagram. შენი ლოგოთი, მიტანა მთელ საქართველოში.',
    descEn: `Customers tap a phone on the card and your menu, payment page, Google review or Instagram opens. From ${P.reviewPlain} GEL, delivery across Georgia.`,
  },
  {
    key: 'payment', path: '/payment-card', ge: 'გადახდის ბარათი', en: 'Payment card', updated: '2026-12-30',
    titleGe: `NFC გადახდის ბარათი პოს ტერმინალის გარეშე, ${P.payment}₾ | QRebi`,
    titleEn: 'NFC Payment Card in Georgia, No POS Terminal | QRebi',
    descGe: `კლიენტი ტელეფონს ადებს ან QR კოდს ასკანირებს და თანხა შენს TBC ან საქართველოს ბანკის ანგარიშზე ირიცხება. ${P.payment}₾, ერთხელ.`,
    descEn: `Customers tap or scan and the money goes straight to your TBC or Bank of Georgia account. ${P.payment} GEL once, no monthly fee, no terminal.`,
  },
  {
    key: 'review', path: '/google-review-card', ge: 'Google შეფასების ბარათი', en: 'Google review card', updated: '2026-12-27',
    titleGe: `Google Review NFC ბარათი შეფასებისთვის, ${P.reviewPlain}₾-დან | QRebi`,
    titleEn: `Google Review NFC Card in Georgia, from ${P.reviewPlain} GEL | QRebi`,
    descGe: `კლიენტი ტელეფონს ადებს და შენი Google შეფასების გვერდი იხსნება. სადგამის გარეშე ${P.reviewPlain}₾, სადგამით ან ლოგოთი ${P.reviewStand}₾. ერთხელ იხდი.`,
    descEn: `One tap opens your Google review page. ${P.reviewPlain} GEL without a stand, ${P.reviewStand} GEL with a stand or your logo. You pay once, delivery across Georgia.`,
  },
  {
    key: 'social', path: '/social-card', ge: 'სოცქსელის ბარათი', en: 'Social card', updated: '2026-12-27',
    titleGe: `Instagram, TikTok და Facebook NFC ბარათი, ${P.social}₾ | QRebi`,
    titleEn: `Instagram, TikTok, Facebook NFC Card, ${P.social} GEL | QRebi`,
    descGe: `კლიენტი ტელეფონს ადებს, შენი პროფილი იხსნება და იქვე გამოგიწერს, სახელს აღარ ეძებს. შენი ლოგოთი, ${P.social}₾, ერთხელ იხდი.`,
    descEn: `Customers tap a phone, your profile opens and they follow you on the spot. With your logo, ${P.social} GEL, paid once. Delivery across Georgia.`,
  },
  {
    key: 'menu', path: '/qr-menu', ge: 'ციფრული მენიუ', en: 'Digital menu', updated: '2026-12-30',
    titleGe: `QR მენიუ რესტორნისთვის, ${P.menuSite}₾ + ${P.menuSiteMonthly}₾ თვეში | QRebi`,
    titleEn: 'QR Menu for Restaurants in Georgia, 18+ Languages | QRebi',
    descGe: `ელექტრონული მენიუ 18+ ენაზე, ფოტოებით: ${P.menuSite}₾ ერთხელ და ${P.menuSiteMonthly}₾ თვეში. ვაწყობთ შენი მენიუს ფოტოდან, სტუმარი QR კოდით ხსნის.`,
    descEn: `A digital menu in 18+ languages with photos. Guests tap or scan, we build it: ${P.menuSite} GEL once and ${P.menuSiteMonthly} GEL a month.`,
  },
  {
    key: 'prices', path: '/prices', ge: 'ფასები', en: 'Prices', updated: '2026-12-30',
    titleGe: `NFC ბარათის ფასი ${P.reviewPlain}₾-დან, ერთჯერადად | QRebi`,
    titleEn: `NFC Card Prices in Georgia, from ${P.reviewPlain} GEL | QRebi`,
    descGe: `Google შეფასების ბარათი ${P.reviewPlain}₾-დან, ლოგოთი ${P.customDesign}₾, გადახდის ბარათი ${P.payment}₾, QR მენიუს საიტი ${P.menuSite}₾ და ${P.menuSiteMonthly}₾ თვეში. მიტანა ${D.tbilisi}₾-დან.`,
    descEn: `Google review card from ${P.reviewPlain} GEL, with your logo ${P.customDesign}, payment card ${P.payment}, QR menu website ${P.menuSite} GEL and ${P.menuSiteMonthly} GEL a month.`,
  },
  {
    key: 'pos', path: '/pos-terminal', ge: 'პოს ტერმინალი', en: 'POS terminals', updated: '2026-12-30',
    titleGe: 'პოს ტერმინალი: ფასი, საკომისიო და ალტერნატივა | QRebi',
    titleEn: 'POS Terminal in Georgia: Fees and the Alternative | QRebi',
    descGe: `რა ღირს პოს ტერმინალი თიბისისა და საქართველოს ბანკში, რა საკომისიო აქვს და როდის გეყოფა ${P.payment}₾-იანი გადახდის ბარათი.`,
    descEn: `What a POS terminal costs at TBC and Bank of Georgia, the fees per payment, and when a ${P.payment} GEL payment card with no monthly fee is enough.`,
  },
  {
    key: 'qr', path: '/qr-code', ge: 'QR კოდის დამზადება', en: 'Free QR code maker', updated: '2026-12-27',
    titleGe: 'QR კოდის დამზადება უფასოდ, რეგისტრაციის გარეშე | QRebi',
    titleEn: 'Free QR Code Maker, No Sign-Up, PNG and SVG | QRebi',
    descGe: `ჩასვი ბმული, აირჩიე ფერი და ჩამოტვირთე QR კოდი უფასოდ, PNG ან SVG. ვადა არ აქვს. გინდა მზა ბარათი QR კოდით და NFC-ით? ${P.customDesign}₾.`,
    descEn: `Paste a link, pick a colour and download your QR code free as PNG or SVG. It never expires. Want a ready card with QR and NFC? ${P.customDesign} GEL.`,
  },
  {
    key: 'maps', path: '/google-maps', ge: 'ბიზნესის დამატება გუგლში', en: 'Business on Google Maps', updated: '2026-12-27',
    titleGe: 'გუგლში მისამართის დამატება: ბიზნესი Google Maps-ზე | QRebi',
    titleEn: 'How to Add Your Business to Google Maps, Free | QRebi',
    descGe: 'როგორ დაამატო მისამართი და ბიზნესი გუგლში უფასოდ, როგორ დაადასტურო, გაასწორო და სად ნახო შეფასების ბმული. ნაბიჯ-ნაბიჯ.',
    descEn: 'Add your business to Google for free, verify it, fix a wrong address and find the link that asks customers for a review. Step by step.',
  },
]

export const page = (key: PageKey) => PAGES.find((p) => p.key === key)!

/** Everything a search engine or a chat preview needs for one page. */
export function pageMeta(key: PageKey, lang: Lang): Metadata {
  const p = page(key)
  const en = lang === 'en'
  const title = en ? p.titleEn : p.titleGe
  const description = en ? p.descEn : p.descGe
  const image = { url: `/og/${key}-${lang}.jpg`, width: 1200, height: 630, alt: title.replace(' | QRebi', '') }
  return {
    title: { absolute: title },
    description,
    alternates: alternates(lang, p.path),
    openGraph: {
      type: 'website', url: at(lang, p.path), siteName: 'QRebi', title: title.replace(' | QRebi', ''), description,
      locale: en ? 'en_US' : 'ka_GE', alternateLocale: en ? 'ka_GE' : 'en_US', images: [image],
    },
    twitter: { card: 'summary_large_image', title: title.replace(' | QRebi', ''), description, images: [image.url] },
  }
}

/** what every page shares, whatever its language */
export const siteMeta: Metadata = {
  metadataBase: new URL('https://qrebi.ge'),
  title: { default: 'QRebi', template: '%s | QRebi' },
  applicationName: 'QRebi',
  verification: { other: { 'facebook-domain-verification': 'lnscqkqitzhrs5fuqvkwtuagiw3fkn' } },
}
