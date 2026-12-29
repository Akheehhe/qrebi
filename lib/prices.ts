/* Every price the site states, in one place. The pages, the structured data
   and /llms.txt all read from here, so a price is changed once. */
export const PRICES = {
  reviewPlain: 30,
  reviewStand: 35,
  social: 35,
  customDesign: 35,
  allInOne: 35,
  menuCard: 35,
  payment: 45,
  menuSite: 150,
  menuSiteMonthly: 10,
  waiter: 300,
  waiterMonthly: 50,
  photos: 200,
} as const

/** Shown on the pages and in /llms.txt. Update it together with a price. */
export const PRICES_CHECKED = '2026-12-30'

/** Delivery, for the whole order. One sentence, so every page says the same. */
export const DELIVERY = { tbilisi: 8, regions: 15 } as const
export const DELIVERY_GE = `მიტანა თბილისში ${DELIVERY.tbilisi}₾, რეგიონში ${DELIVERY.regions}₾`
export const DELIVERY_EN = `Delivery is ${DELIVERY.tbilisi} GEL in Tbilisi and ${DELIVERY.regions} GEL elsewhere in Georgia`

export type PriceRow = { ge: string; en: string; n: number; monthly?: number; amtGe: string; amtEn: string; href?: string }

// \u00a0 keeps a number and its unit on one line on a phone
const once = (n: number) => ({ n, amtGe: `${n}₾`, amtEn: `${n}\u00a0GEL` })
const plusMonthly = (n: number, m: number) => ({
  n, monthly: m,
  amtGe: `${n}₾ + ${m}₾\u00a0თვეში`,
  amtEn: `${n}\u00a0GEL + ${m}\u00a0GEL\u00a0a\u00a0month`,
})

export const CARD_PRICES: PriceRow[] = [
  { ge: 'Google შეფასების ბარათი, სადგამის გარეშე', en: 'Google review card, no stand', ...once(PRICES.reviewPlain), href: '/google-review-card' },
  { ge: 'Google შეფასების ბარათი, სადგამით', en: 'Google review card, with a stand', ...once(PRICES.reviewStand), href: '/google-review-card' },
  { ge: 'Instagram, Facebook ან TikTok ბარათი', en: 'Instagram, Facebook or TikTok card', ...once(PRICES.social), href: '/social-card' },
  { ge: 'Google შეფასების ბარათი შენი ლოგოთი და დიზაინით', en: 'Google review card with your logo and design', ...once(PRICES.customDesign), href: '/google-review-card' },
  { ge: 'ყველაფერი ერთ ბარათზე: მენიუ, Wi-Fi, სოცქსელი, Google შეფასება', en: 'All-in-one card: menu, Wi-Fi, social page, Google review', ...once(PRICES.allInOne), href: '/social-card#all-in-one' },
  { ge: 'მენიუს ბარათი მაგიდისთვის, მყარი პლასტმასისგან', en: 'Menu card for a table, hard plastic', ...once(PRICES.menuCard), href: '/qr-menu' },
  { ge: 'გადახდის ბარათი, TBC ან საქართველოს ბანკი', en: 'Payment card, TBC or Bank of Georgia', ...once(PRICES.payment), href: '/payment-card' },
]

export const SERVICE_PRICES: PriceRow[] = [
  { ge: 'ციფრული მენიუს საიტი, 18+ ენაზე, ფოტოებით', en: 'Digital menu website, 18+ languages, with photos', ...plusMonthly(PRICES.menuSite, PRICES.menuSiteMonthly), href: '/qr-menu' },
  { ge: 'ოფიციანტის გამოძახება მაგიდიდან', en: 'Waiter call from the table', ...plusMonthly(PRICES.waiter, PRICES.waiterMonthly) },
  { ge: 'კერძების ფოტოსესია, 1\u00a0დღე', en: 'Dish photo session, 1 day', ...once(PRICES.photos) },
]
