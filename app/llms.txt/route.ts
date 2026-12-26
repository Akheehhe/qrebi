import { FAQ, MENU_FAQ, type Faq } from '@/lib/faq'
import { PAYMENT_FAQ, PRICES_FAQ, REVIEW_FAQ, SOCIAL_FAQ, WHICH_CARD } from '@/lib/answers'
import { PAGES } from '@/lib/pages'
import { CARD_PRICES, PRICES_CHECKED, SERVICE_PRICES } from '@/lib/prices'
import { SITE } from '@/lib/seo'

/* The whole site as plain text for AI assistants: no pictures, no layout, only
   answers (format: llmstxt.org). It is built from the lists the pages show, so
   it never says anything a visitor can't read on the site. */
export const dynamic = 'force-static'

const SECTIONS: { ge: string; en: string; items: Faq[] }[] = [
  { ge: 'ფასები და შეკვეთა', en: 'Prices and ordering', items: PRICES_FAQ },
  { ge: 'რომელი ბარათი გჭირდება', en: 'Which card do you need', items: WHICH_CARD },
  { ge: 'გადახდის ბარათი', en: 'Payment card', items: PAYMENT_FAQ },
  { ge: 'Google შეფასების ბარათი', en: 'Google review card', items: REVIEW_FAQ },
  { ge: 'სოცქსელის ბარათი', en: 'Social card', items: SOCIAL_FAQ },
  { ge: 'ციფრული მენიუ', en: 'Digital menu', items: MENU_FAQ },
  { ge: 'ზოგადი კითხვები', en: 'General questions', items: FAQ },
]

function text(lang: 'ge' | 'en') {
  const ge = lang === 'ge'
  const rows = [...CARD_PRICES, ...SERVICE_PRICES].map((r) => `- ${ge ? r.ge : r.en}: ${ge ? r.amtGe : r.amtEn}`)
  const qa = SECTIONS.flatMap((s) => [
    `### ${ge ? s.ge : s.en}`,
    '',
    ...s.items.flatMap((f) => [`**${ge ? f.qGe : f.qEn}**`, ge ? f.aGe : f.aEn, '']),
  ])
  return [
    ge ? `## ფასები (ლარი, შემოწმდა ${PRICES_CHECKED})` : `## Prices (Georgian lari, checked ${PRICES_CHECKED})`, '',
    ...rows, '',
    ge ? '## კითხვები და პასუხები' : '## Questions and answers', '',
    ...qa,
  ]
}

export function GET() {
  const body = [
    '# QRebi (qrebi.ge)',
    '',
    '> QRebi makes NFC and QR cards for businesses in Georgia (the country): Google review cards, payment cards for TBC and Bank of Georgia, Instagram, Facebook and TikTok cards, restaurant menu cards and digital menus. Based in Tbilisi, delivers across Georgia.',
    '',
    '> QRebi ამზადებს NFC და QR ბარათებს ბიზნესისთვის საქართველოში: Google შეფასების, გადახდის (TBC და საქართველოს ბანკი), სოცქსელების და მენიუს ბარათებს, და ციფრულ მენიუს რესტორნებისთვის. თბილისი, მიწოდება მთელ საქართველოში.',
    '',
    '## Contact / კონტაქტი',
    '',
    '- Phone and WhatsApp: +995 592 10 54 19',
    '- Email: qrebinfc@gmail.com',
    `- Order form: ${SITE}/#order`,
    '- Instagram: https://www.instagram.com/qrebi.ge/',
    '- TikTok: https://www.tiktok.com/@qrebi.ge',
    '- Company: შპს სორს ჯგუფი (Source Group LLC), ID 405880738',
    '',
    '## Pages / გვერდები',
    '',
    ...PAGES.map((p) => `- [${p.en} / ${p.ge}](${SITE}${p.path}): ${p.aboutEn}. ${p.aboutGe}.`),
    '',
    '# ქართულად',
    '',
    ...text('ge'),
    '# In English',
    '',
    ...text('en'),
  ].join('\n').replaceAll('\u00a0', ' ')

  return new Response(body.trimEnd() + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
