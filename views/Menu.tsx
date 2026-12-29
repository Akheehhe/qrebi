import Image from 'next/image'
import AnswerPage from '@/components/AnswerPage'
import JsonLd from '@/components/JsonLd'
import { Arrow, Cart, Menu as MenuIcon, NoFee, Pencil, Spark } from '@/components/icons'
import { Rates } from '@/components/sections'
import { T } from '@/components/T'
import { wa } from '@/lib/contact'
import { MENU_FAQ } from '@/lib/faq'
import type { Lang } from '@/lib/lang'
import { CARD_PRICES, DELIVERY_EN, DELIVERY_GE, PRICES as P, SERVICE_PRICES } from '@/lib/prices'
import { PRODUCTS } from '@/lib/products'
import { menuJsonLd } from '@/lib/seo'

const POINTS = [
  { Icon: Spark, hGe: '18+ ენა უცხოელი სტუმრისთვის', hEn: '18+ languages, the guest\'s own',
    pGe: 'უცხოელი სტუმარი მენიუს თავის ენაზე კითხულობს და ოფიციანტს თარგმნა აღარ უწევს.',
    pEn: 'Foreign guests read the menu in their own language and the waiter does not have to translate.' },
  { Icon: MenuIcon, hGe: 'კერძი ფოტოზე ჩანს', hEn: 'Guests see photos of the dishes',
    pGe: 'შენი კერძები, შენი ფასები და შენი ბრენდის ფერები. მენიუს თავიდან ბოლომდე ჩვენ ვაწყობთ.',
    pEn: 'Your dishes, your prices, your brand colours. We build the whole menu for you.' },
  { Icon: Cart, hGe: 'სტუმარი თვითონ ირჩევს', hEn: 'Guests pick for themselves',
    pGe: 'კერძებს სიაში აგროვებს და მზა სიას ოფიციანტს აჩვენებს.',
    pEn: 'They collect dishes in a list and show the finished list to the waiter.' },
  { Icon: Pencil, hGe: 'ფასი ბეჭდვის გარეშე იცვლება', hEn: 'Prices change without printing',
    pGe: 'ახალი ფასი ან კერძი ონლაინ მენიუში შედის და ყველა მაგიდაზე მაშინვე ჩანს.',
    pEn: 'A new price or dish goes into the online menu and shows on every table at once.' },
  { Icon: NoFee, hGe: 'გაცვეთილი მენიუ აღარ გექნება', hEn: 'No worn-out paper menus',
    pGe: 'ბეჭდვა, ლამინირება და გაცვეთილი მენიუების გამოცვლა აღარ გიწევს.',
    pEn: 'No printing, no laminating, no replacing worn copies.' },
]

export default function Menu({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const card = PRODUCTS.find((x) => x.key === 'menu')!
  const cards = 12 * P.menuCard
  const rows = [SERVICE_PRICES[0], CARD_PRICES.find((r) => r.n === P.menuCard && r.href === '/qr-menu')!, ...SERVICE_PRICES.slice(1)]
    .map((r) => ({ ...r, href: undefined }))
  return (
    <>
      <JsonLd data={menuJsonLd(lang)} />
      <AnswerPage
        lang={lang}
        page="menu"
        h1={{
          ge: <>QR მენიუ რესტორნისთვის, <mark>სტუმრის ენაზე.</mark></>,
          en: <>A QR menu for your restaurant, <mark>in your guest&apos;s language.</mark></>,
        }}
        lede={{
          ge: 'ელექტრონული მენიუ, რომელიც სტუმრის ტელეფონში იხსნება: სტუმარი ტელეფონს ადებს მაგიდაზე მდგარ ბარათს ან QR კოდს ასკანირებს. ვაწყობთ შენი ახლანდელი მენიუდან, მისი ფოტოც საკმარისია.',
          en: 'A digital menu that opens on the guest\'s phone: they tap the table card or scan the QR code. We build it from the menu you already have, a photo of it is enough.',
        }}
        price={{ ge: `${P.menuSite}₾`, en: `${P.menuSite}\u00a0GEL` }}
        priceNote={{ ge: `ერთხელ და ${P.menuSiteMonthly}₾ თვეში. მაგიდის ბარათი ${P.menuCard}₾ ცალი`, en: `once and ${P.menuSiteMonthly} GEL a month. Table cards ${P.menuCard} GEL each` }}
        photo={{ src: card.img, ge: card.altGe, en: card.altEn, plain: true }}
        order={wa(en ? `Hello! I want a digital menu for my restaurant (${P.menuSite} GEL + ${P.menuSiteMonthly} GEL a month).` : `გამარჯობა! მინდა ციფრული მენიუ რესტორნისთვის (${P.menuSite}₾ + ${P.menuSiteMonthly}₾ თვეში).`)}
        second={{ ge: 'გახსენი ნამდვილი მენიუ', en: 'Open a real menu', href: 'https://chito-gvrito-menu.vercel.app' }}
        who={[
          { ge: 'რესტორანი', en: 'Restaurants' }, { ge: 'კაფე', en: 'Cafés' }, { ge: 'ბარი', en: 'Bars' },
          { ge: 'სასტუმროს რესტორანი', en: 'Hotel restaurants' }, { ge: 'საცხობი', en: 'Bakeries' },
        ]}
        faqTitle={{ ge: 'ხშირი კითხვები ციფრულ მენიუზე', en: 'Digital menu questions' }}
        faq={MENU_FAQ}
      >
        <section className="menu-sec menu-dark">
          <div className="wrap menu-grid">
            <div className="menu-copy">
              <h2 data-rise><T ge={<>რას იღებს <mark>შენი რესტორანი.</mark></>} en={<>What your restaurant <mark>gets.</mark></>} /></h2>
              <ul className="menu-points" data-stagger>
                {POINTS.map((m, i) => (
                  <li key={m.hEn} style={{ '--i': i } as React.CSSProperties}>
                    <span className="inc-icon"><m.Icon /></span>
                    <div><h3><T ge={m.hGe} en={m.hEn} /></h3><p><T ge={m.pGe} en={m.pEn} /></p></div>
                  </li>
                ))}
              </ul>
              <div className="menu-cta">
                <a className="btn btn-ghost" href="https://chito-gvrito-menu.vercel.app" target="_blank" rel="noopener">
                  <T ge="„ჩიტო გვრიტოს“ მენიუ" en="Open the Chito Gvrito menu" /><Arrow />
                </a>
              </div>
            </div>
            <figure className="menu-shots">
              <Image src="/img/chito-landing.webp" alt={en ? 'First page of the Chito Gvrito restaurant digital menu' : 'რესტორან ჩიტო გვრიტოს ციფრული მენიუს პირველი გვერდი'}
                width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
              <Image src="/img/chito-menu-home.webp" alt={en ? 'QR menu on a phone: signature dishes and categories' : 'QR მენიუ ტელეფონში: საფირმო კერძები და კატეგორიები'}
                width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
              <Image src="/img/chito-menu-order.webp" alt={en ? 'Adding dishes to an order from the photo menu' : 'კერძების არჩევა ფოტოებიანი მენიუდან'}
                width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
              <figcaption>
                <T ge="რესტორანი „ჩიტო გვრიტო“, სიონის ქუჩა 8, თბილისი. ეს მისი ნამდვილი მენიუა, კერძების სახელები ქართულად და ინგლისურადაა. შენსას 18+ ენაზე ავაწყობთ."
                  en="Chito Gvrito restaurant, 8 Sioni Street, Tbilisi. This is its real menu, with dish names in Georgian and English. We will build yours in 18+ languages." />
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="price-sec" id="menu-prices">
          <div className="wrap">
            <h2 data-rise><T ge="რა ღირს რესტორნის ციფრული მენიუ" en="What a digital menu costs" /></h2>
            <Rates rows={rows} lang={lang} />
            <p className="price-note">
              <T ge={`მაგალითი: 12 მაგიდას 12 ბარათი სჭირდება, ${cards}₾. მენიუს საიტი ცალკეა: ${P.menuSite}₾ ერთხელ და ${P.menuSiteMonthly}₾ თვეში. ${DELIVERY_GE}.`}
                en={`Example: 12 tables need 12 cards, ${cards} GEL. The menu website is separate: ${P.menuSite} GEL once and ${P.menuSiteMonthly} GEL a month. ${DELIVERY_EN}.`} />
            </p>
          </div>
        </section>
      </AnswerPage>
    </>
  )
}
