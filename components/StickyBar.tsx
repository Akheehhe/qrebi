'use client'

import { usePathname } from 'next/navigation'
import { Phone } from './icons'
import { PHONE, T, WhatsAppIcon } from './shared'
import { hello, wa } from '@/lib/contact'
import type { Lang } from '@/lib/lang'
import { PRICES as P } from '@/lib/prices'
import { PRODUCTS, orderText } from '@/lib/products'

const product = (key: string) => PRODUCTS.find((p) => p.key === key)!

/* the bar offers what the page is about, with its price */
const BAR: Record<string, { ge: string; en: string; text: (l: Lang) => string }> = {
  '/payment-card': { ge: `შეუკვეთე, ${P.payment}₾`, en: `Order, ${P.payment}\u00a0GEL`, text: (l) => orderText(product('pay'), l) },
  '/pos-terminal': { ge: `გადახდის ბარათი, ${P.payment}₾`, en: `Payment card, ${P.payment}\u00a0GEL`, text: (l) => orderText(product('pay'), l) },
  '/google-review-card': { ge: `შეუკვეთე, ${P.reviewPlain}₾-დან`, en: `Order, from ${P.reviewPlain}\u00a0GEL`, text: (l) => orderText(product('review'), l) },
  '/google-maps': { ge: `შეფასების ბარათი, ${P.reviewPlain}₾-დან`, en: `Review card, from ${P.reviewPlain}\u00a0GEL`, text: (l) => orderText(product('review'), l) },
  '/social-card': { ge: `შეუკვეთე, ${P.social}₾`, en: `Order, ${P.social}\u00a0GEL`, text: (l) => orderText(product('social'), l) },
  '/qr-code': {
    ge: `შეუკვეთე ბარათი, ${P.customDesign}₾`, en: `Order a card, ${P.customDesign}\u00a0GEL`,
    text: (l) => l === 'en' ? `Hello! I want a card with a QR code and NFC (${P.customDesign} GEL).` : `გამარჯობა! მინდა ბარათი QR კოდით და NFC-ით (${P.customDesign}₾).`,
  },
  '/qr-menu': {
    ge: `მენიუ, ${P.menuSite}₾ + ${P.menuSiteMonthly}₾ თვეში`, en: `Menu, ${P.menuSite}\u00a0GEL + ${P.menuSiteMonthly} a month`,
    text: (l) => l === 'en' ? `Hello! I want a digital menu for my restaurant (${P.menuSite} GEL + ${P.menuSiteMonthly} GEL a month).` : `გამარჯობა! მინდა ციფრული მენიუ რესტორნისთვის (${P.menuSite}₾ + ${P.menuSiteMonthly}₾ თვეში).`,
  },
}

/** Phone order bar + desktop WhatsApp button. SiteRuntime shows the bar
 *  whenever the page's own order button is not on the screen. */
export default function StickyBar({ lang }: { lang: Lang }) {
  const path = (usePathname() || '/').replace(/^\/en(?=\/|$)/, '') || '/'
  const b = BAR[path]
  const href = b ? wa(b.text(lang)) : hello(lang)
  return (
    <>
      <div className="cta-bar">
        <a className="btn" href={href} target="_blank" rel="noopener">
          <WhatsAppIcon />
          {b ? <T ge={b.ge} en={b.en} /> : <T ge={`შეუკვეთე, ${P.reviewPlain}₾-დან`} en={`Order, from ${P.reviewPlain}\u00a0GEL`} />}
        </a>
        <a className="call" href={`tel:${PHONE}`} aria-label={lang === 'en' ? 'Call us' : 'დაგვირეკე'}><Phone /></a>
      </div>
      <a className="wa-fab" href={href} target="_blank" rel="noopener"
        aria-label={lang === 'en' ? 'Message us on WhatsApp' : 'მოგვწერე WhatsApp-ზე'}>
        <WhatsAppIcon />
      </a>
    </>
  )
}
