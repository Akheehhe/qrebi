import { PRICES as P } from './prices'

/* The five cards, as the shop shows them. Name, photo, price and page live
   here once: the hero, the shelf and the structured data all read this. */
export type ProductKey = 'pay' | 'review' | 'social' | 'menu' | 'all'

export type Product = {
  key: ProductKey
  href: string
  img: string
  ge: string
  en: string
  tabGe: string
  tabEn: string
  doesGe: string
  doesEn: string
  altGe: string
  altEn: string
  price: number
  from?: boolean
}

export const PRODUCTS: Product[] = [
  {
    key: 'pay', href: '/payment-card', img: '/img/cards/payment-card.webp', price: P.payment,
    ge: 'გადახდის ბარათი', en: 'Payment card', tabGe: 'გადახდა', tabEn: 'Payment',
    doesGe: 'კლიენტი ტელეფონს ადებს და თანხა პირდაპირ შენს ანგარიშზე ირიცხება. ტერმინალი არ გჭირდება.',
    doesEn: 'The customer taps their phone and the money goes straight to your account. No terminal needed.',
    altGe: 'ხელი ტელეფონს ადებს ყვითელ NFC გადახდის ბარათს, რომელიც დახლზე დგას',
    altEn: 'A hand holds a phone to a yellow NFC payment card standing on a counter',
  },
  {
    key: 'review', href: '/google-review-card', img: '/img/cards/google-review-card.webp', price: P.reviewPlain, from: true,
    ge: 'Google შეფასების ბარათი', en: 'Google review card', tabGe: 'შეფასება', tabEn: 'Reviews',
    doesGe: 'ერთი შეხებით შენი ბიზნესის შეფასების გვერდი იხსნება.',
    doesEn: 'One tap opens the review page of your business.',
    altGe: 'Google შეფასების NFC ბარათი გამჭვირვალე სადგამით კაფეს მაგიდაზე',
    altEn: 'Google review NFC card on a clear stand on a café table',
  },
  {
    key: 'social', href: '/social-card', img: '/img/cards/social-card.webp', price: P.social,
    ge: 'სოცქსელის ბარათი', en: 'Social card', tabGe: 'სოცქსელი', tabEn: 'Social',
    doesGe: 'Instagram, Facebook ან TikTok იხსნება და კლიენტი გამოგიწერს.',
    doesEn: 'Opens your Instagram, Facebook or TikTok, and the customer follows you.',
    altGe: 'Instagram-ის, Facebook-ის და TikTok-ის NFC ბარათი სალონის დახლზე, ტელეფონის გვერდით',
    altEn: 'Instagram, Facebook and TikTok NFC card on a salon counter next to a phone',
  },
  {
    key: 'menu', href: '/qr-menu', img: '/img/cards/menu-card.webp', price: P.menuCard,
    ge: 'მენიუს ბარათი', en: 'Menu card', tabGe: 'მენიუ', tabEn: 'Menu',
    doesGe: 'სტუმარი მაგიდასთან ხსნის მენიუს, ფოტოებით და ფასებით.',
    doesEn: 'Guests open the menu at the table, with photos and prices.',
    altGe: 'ციფრული მენიუს მაღალი ბარათი QR კოდით და NFC-ით რესტორნის მაგიდაზე',
    altEn: 'Tall digital menu card with a QR code and NFC on a restaurant table',
  },
  {
    key: 'all', href: '/social-card#all-in-one', img: '/img/cards/all-in-one-card.webp', price: P.allInOne,
    ge: 'ყველაფერი ერთ ბარათზე', en: 'All-in-one card', tabGe: 'ყველაფერი', tabEn: 'All in one',
    doesGe: 'მენიუ, Wi-Fi, სოცქსელი და Google შეფასება ერთად.',
    doesEn: 'Menu, Wi-Fi, social page and Google review together.',
    altGe: 'ბარათი, რომელზეც მენიუ, Wi-Fi, სოცქსელი და Google შეფასება ერთადაა, რესტორნის მაგიდაზე',
    altEn: 'Card with menu, Wi-Fi, social page and Google review together on a restaurant table',
  },
]

export const priceGe = (p: Product) => `${p.price}₾${p.from ? '-დან' : ''}`
export const priceEn = (p: Product) => `${p.from ? 'from ' : ''}${p.price}\u00a0GEL`

/** the message a visitor sends when they order this card */
export const orderText = (p: Product, lang: 'ka' | 'en') =>
  lang === 'en' ? `Hello! I want to order: ${p.en} (${priceEn(p)}).` : `გამარჯობა! მინდა შევუკვეთო: ${p.ge} (${priceGe(p)}).`
