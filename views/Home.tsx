import Image from 'next/image'
import CardBuilder from '@/components/CardBuilder'
import JsonLd from '@/components/JsonLd'
import Showcase from '@/components/Showcase'
import { BankTable, FaqList, Guides, OrderSection, Rates, Steps } from '@/components/sections'
import { WhatsAppIcon } from '@/components/shared'
import { T } from '@/components/T'
import {
  Arrow, Bed, Bell, Camera, Cart, Fork, Menu, Pay, Pencil, Rank, Scissors,
  Share, Shop, Spark, Stand, Star, Tap, Taxi, Truck,
} from '@/components/icons'
import { hello, wa } from '@/lib/contact'
import { FAQ } from '@/lib/faq'
import { at, type Lang } from '@/lib/lang'
import { CARD_PRICES, PRICES as P, SERVICE_PRICES } from '@/lib/prices'
import { PRODUCTS, orderText, priceEn, priceGe } from '@/lib/products'
import { faqJsonLd, productListJsonLd } from '@/lib/seo'

const TICKER = [
  { ge: `გადახდის ბარათი ${P.payment}₾`, en: `Payment card ${P.payment} GEL` },
  { ge: `Google შეფასების ბარათი ${P.reviewPlain}₾-დან`, en: `Google review card from ${P.reviewPlain} GEL` },
  { ge: `ბარათი შენი ლოგოთი ${P.customDesign}₾`, en: `Card with your logo ${P.customDesign} GEL` },
  { ge: 'ბარათს თვიური გადასახადი არ აქვს', en: 'No monthly fee on cards' },
  { ge: 'აპლიკაცია არ სჭირდება', en: 'No app needed' },
  { ge: 'მზადდება საქართველოში', en: 'Made in Georgia' },
  { ge: 'მიტანა მთელ საქართველოში', en: 'Delivery across Georgia' },
]

const MENU_POINTS = [
  { Icon: Spark, hGe: '18+ ენა, ფოტოებით', hEn: '18+ languages, with photos',
    pGe: 'უცხოელი სტუმარი მენიუს თავის ენაზე კითხულობს და კერძს ფოტოზე ხედავს.',
    pEn: 'Foreign guests read the menu in their own language and see the dish in a photo.' },
  { Icon: Cart, hGe: 'სტუმარი თვითონ ირჩევს', hEn: 'Guests pick for themselves',
    pGe: 'კერძებს სიაში აგროვებს და მზა სიას ოფიციანტს აჩვენებს.',
    pEn: 'They collect dishes in a list and show the finished list to the waiter.' },
  { Icon: Pencil, hGe: 'ფასი ბეჭდვის გარეშე იცვლება', hEn: 'Prices change without printing',
    pGe: 'ახალი ფასი ონლაინ მენიუში შედის და ყველა მაგიდაზე მაშინვე ჩანს.',
    pEn: 'A new price goes into the online menu and shows on every table at once.' },
]

const REVIEW_POINTS = [
  { Icon: Star, ge: 'Google, Tripadvisor ან სხვა გვერდი: შენ ირჩევ', en: 'Google, Tripadvisor or another page: you choose' },
  { Icon: Tap, ge: 'სახელის ძებნა არ სჭირდება, გვერდი მაშინვე იხსნება', en: 'No searching for your name, the page opens at once' },
  { Icon: Stand, ge: `სადგამით ${P.reviewStand}₾, ორმხრივი სკოჩით ${P.reviewPlain}₾`, en: `With a stand ${P.reviewStand} GEL, with double-sided tape ${P.reviewPlain} GEL` },
]
const SOCIAL_POINTS = [
  { Icon: Share, ge: 'ყველა გვერდი ერთად ან პირდაპირ ერთი პროფილი', en: 'All your pages together, or straight to one profile' },
  { Icon: Tap, ge: 'კლიენტი ადგილზევე გამოგიწერს', en: 'The customer follows you on the spot' },
  { Icon: Pencil, ge: 'შენი ლოგოთი და ფერებით, იმავე ფასად', en: 'With your logo and colours, for the same price' },
]

/* One row per kind of business: what it takes and what it comes to. */
const TRADES = [
  { Icon: Scissors, ge: 'სალონი, ბარბერშოპი', en: 'Salon, barbershop', takeGe: 'Google შეფასება სადგამით + Instagram', takeEn: 'Google review with a stand + Instagram', sum: P.reviewStand + P.social },
  { Icon: Fork, ge: 'რესტორანი, 12 მაგიდა', en: 'Restaurant, 12 tables', takeGe: 'მენიუს ბარათი თითო მაგიდაზე', takeEn: 'A menu card on every table', sum: 12 * P.menuCard },
  { Icon: Taxi, ge: 'ტაქსი, კურიერი', en: 'Taxi, courier', takeGe: 'გადახდის ბარათი', takeEn: 'Payment card', sum: P.payment },
  { Icon: Shop, ge: 'მაღაზია', en: 'Shop', takeGe: 'გადახდის ბარათი + Google შეფასება სადგამით', takeEn: 'Payment card + Google review with a stand', sum: P.payment + P.reviewStand },
  { Icon: Bed, ge: 'აპარტამენტი, კოტეჯი', en: 'Apartment, cottage', takeGe: 'Wi-Fi, გვერდი და შეფასება ერთ ბარათზე', takeEn: 'Wi-Fi, a web page and reviews on one card', sum: P.allInOne },
]

const SERVICES = [
  { Icon: Bell, hGe: 'ოფიციანტის გამოძახება', hEn: 'Waiter call',
    pGe: `სტუმარი ოფიციანტს მაგიდიდან იძახებს და გუნდი ხედავს, რომელ მაგიდასთან უნდა მივიდეს. ${P.waiter}₾ და ${P.waiterMonthly}₾ თვეში.`,
    pEn: `The guest calls from the table and your team sees which one. ${P.waiter} GEL and ${P.waiterMonthly} GEL a month.` },
  { Icon: Camera, hGe: 'კერძების ფოტოსესია', hEn: 'Dish photo session',
    pGe: `ერთი დღე, ${P.photos}₾.`, pEn: `One day, ${P.photos} GEL.` },
  { Icon: Rank, hGe: 'Google პროფილის მართვა', hEn: 'Google profile management',
    pGe: 'ვუვლით შენი ბიზნესის პროფილს Google-ში. ფასის გასაგებად მოგვწერე.', pEn: 'We look after your business profile on Google. Ask us for the price.' },
]

export default function Home({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const order = hello(lang)
  const [pay, review, social, menu, all] = PRODUCTS

  return (
    <main>
      <JsonLd data={faqJsonLd(FAQ, lang)} />
      <JsonLd data={productListJsonLd(lang)} />

      {/* ── HERO: what it is, what it costs, how to order ── */}
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>
              <span className="kicker"><Tap /><T ge="NFC და QR ბარათები ბიზნესისთვის" en="NFC and QR cards for business" /></span>{' '}
              <T ge={<>მიიღე გადახდა და შეფასება <mark>ერთი შეხებით.</mark></>}
                en={<>Take payments and get reviews <mark>in one tap.</mark></>} />
            </h1>
            <p className="lede">
              <T ge="კლიენტი ტელეფონს ბარათს ადებს და იხდის, შეფასებას გიწერს, Instagram-ზე გამოგიწერს ან მენიუს ხსნის. აპლიკაცია არ სჭირდება."
                en="The customer holds a phone to the card and pays, leaves a review, follows you on Instagram or opens the menu. No app needed." />
            </p>
            <p className="hero-price">
              <b><T ge={`${P.reviewPlain}₾-დან`} en={`from ${P.reviewPlain}\u00a0GEL`} /></b>
              <span><T ge="ერთხელ იხდი, თვიური გადასახადი არ არის" en="You pay once, there is no monthly fee" /></span>
            </p>
            <div className="hero-cta">
              <a className="btn btn-gold" href={order} target="_blank" rel="noopener">
                <WhatsAppIcon /><T ge="შეუკვეთე WhatsApp-ზე" en="Order on WhatsApp" />
              </a>
              <a className="btn btn-ghost" href="#prices"><T ge="ნახე ფასები" en="See prices" /></a>
            </div>
          </div>
          <Showcase />
        </div>
      </section>

      <div className="ticker">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {TICKER.map((t) => <li key={t.en}><Tap /><T ge={t.ge} en={t.en} /></li>)}
            </ul>
          ))}
        </div>
      </div>

      {/* ── THE SHELF ── */}
      <section className="shelf-sec" id="cards">
        <div className="wrap">
          <h2 data-rise><T ge={<>აირჩიე <mark>შენი NFC ბარათი.</mark></>} en={<>Pick <mark>your NFC card.</mark></>} /></h2>
          <p className="sec-lede" data-rise>
            <T ge="ყველა NFC ბარათს QR კოდიც აქვს, ამიტომ ნებისმიერ ტელეფონზე მუშაობს. ფოტოებზე ნიმუშებია, შენსას შენთვის ვამზადებთ."
              en="Every NFC card also has a QR code, so it works with any phone. The photos show sample designs, yours is made for you." />
          </p>
          <ul className="shelf" data-stamp>
            {[pay, review, social, menu, all].map((p, i) => (
              <li key={p.key} className={`item item-${p.key}`} style={{ '--i': i } as React.CSSProperties}>
                <div className="item-shot">
                  <Image src={p.img} alt={en ? p.altEn : p.altGe} width={1400} height={1050}
                    sizes={i === 0 ? '(max-width:900px) 94vw, 700px' : '(max-width:640px) 94vw, (max-width:900px) 46vw, 380px'} />
                  <span className="item-price"><T ge={priceGe(p)} en={priceEn(p)} /></span>
                </div>
                <div className="item-body">
                  <h3><a href={at(lang, p.href)}><T ge={p.ge} en={p.en} /></a></h3>
                  <p><T ge={p.doesGe} en={p.doesEn} /></p>
                  <div className="item-go">
                    <a className="item-order" href={wa(orderText(p, lang))} target="_blank" rel="noopener">
                      <WhatsAppIcon /><T ge="შეკვეთა" en="Order" />
                    </a>
                    <span className="item-more" aria-hidden="true"><T ge="დეტალურად" en="Details" /><Arrow /></span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── BUILD YOUR CARD ── */}
      <section className="build-sec cut" id="design">
        <div className="wrap">
          <h2 data-rise><T ge="ააწყვე ბარათი და აქვე ნახე" en="Build your card and see it here" /></h2>
          <p className="sec-lede" data-rise>
            <T ge="აირჩიე, რას გახსნის, ჩაწერე სახელი და შეარჩიე ფერი. ფასს მაშინვე ნახავ."
              en="Choose what it opens, type your name and pick a colour. You see the price straight away." />
          </p>
          <CardBuilder />
        </div>
      </section>

      {/* ── DIGITAL MENU ── */}
      <section className="menu-sec menu-dark" id="menu">
        <div className="wrap menu-grid">
          <div className="menu-copy">
            <p className="kicker"><Menu /><T ge="QR მენიუ რესტორნისთვის" en="QR menu for restaurants" /></p>
            <h2 data-rise>
              <T ge="ციფრული მენიუ სტუმრის ენაზე" en="A digital menu in your guest's language" />
            </h2>
            <ul className="menu-points" data-stagger>
              {MENU_POINTS.map((m, i) => (
                <li key={m.hEn} style={{ '--i': i } as React.CSSProperties}>
                  <span className="inc-icon"><m.Icon /></span>
                  <div><h3><T ge={m.hGe} en={m.hEn} /></h3><p><T ge={m.pGe} en={m.pEn} /></p></div>
                </li>
              ))}
            </ul>
            <p className="big-price" data-rise>
              <b><T ge={`${P.menuSite}₾`} en={`${P.menuSite}\u00a0GEL`} /></b>
              <span><T ge={<>ერთხელ და <strong>{P.menuSiteMonthly}₾ თვეში</strong></>} en={<>once and <strong>{P.menuSiteMonthly} GEL a month</strong></>} /></span>
            </p>
            <div className="menu-cta">
              <a className="btn btn-gold" href={at(lang, '/qr-menu')}><T ge="ნახე, როგორ მუშაობს" en="See how it works" /><Arrow /></a>
              <a className="btn btn-ghost" href="https://chito-gvrito-menu.vercel.app" target="_blank" rel="noopener">
                <T ge="გახსენი ნამდვილი მენიუ" en="Open a real menu" />
              </a>
            </div>
          </div>
          <figure className="menu-shots">
            <Image src="/img/chito-landing.webp" alt={en ? 'First page of the Chito Gvrito restaurant digital menu' : 'ჩიტო გვრიტოს ციფრული მენიუს პირველი გვერდი: მენიუ, Google შეფასება, Wi-Fi'}
              width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
            <Image src="/img/chito-menu-home.webp" alt={en ? 'Digital menu on a phone: signature dishes and categories' : 'ციფრული მენიუ ტელეფონში: საფირმო კერძები და კატეგორიები'}
              width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
            <Image src="/img/chito-menu-order.webp" alt={en ? 'Adding dishes to an order from the photo menu' : 'კერძების დამატება შეკვეთაში ფოტოებიანი მენიუდან'}
              width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
            <figcaption>
              <T ge="რესტორანი „ჩიტო გვრიტო“, სიონის ქუჩა 8, თბილისი. ეს მისი ნამდვილი მენიუა, კერძების სახელები ქართულად და ინგლისურადაა. შენსას 18+ ენაზე ავაწყობთ."
                en="Chito Gvrito restaurant, 8 Sioni Street, Tbilisi. This is its real menu, with dish names in Georgian and English. We will build yours in 18+ languages." />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── PAYMENT: the two banks, side by side ── */}
      <section className="pay-sec" id="pay">
        <div className="wrap pay-grid">
          <div>
            <p className="kicker"><Pay /><T ge="გადახდის ბარათი" en="Payment card" /></p>
            <h2 data-rise>
              <T ge={<>მიიღე გადახდა <mark>პოს ტერმინალის გარეშე.</mark></>} en={<>Take payments <mark>without a POS terminal.</mark></>} />
            </h2>
            <p className="sec-lede" data-rise>
              <T ge="კლიენტი ტელეფონს ადებს, შენი ბანკის გადახდის გვერდი იხსნება და თანხა პირდაპირ შენს ანგარიშზე ირიცხება. ჩვენს ანგარიშზე ფული არ ხვდება."
                en="The customer taps their phone, your bank's payment page opens and the money goes straight to your account. It never passes through us." />
            </p>
            <div className="menu-cta">
              <a className="btn btn-gold" href={wa(orderText(pay, lang))} target="_blank" rel="noopener">
                <WhatsAppIcon /><T ge={`შეუკვეთე, ${P.payment}₾`} en={`Order, ${P.payment}\u00a0GEL`} />
              </a>
              <a className="btn btn-line" href={at(lang, '/payment-card')}><T ge="დეტალურად" en="Details" /></a>
            </div>
          </div>
          <BankTable />
        </div>
      </section>

      <Steps />

      {/* ── REVIEWS AND SOCIAL: two photographs, two jobs ── */}
      <section className="duo-sec">
        <div className="duo">
          {([
            [review, 'review', 'Google', REVIEW_POINTS,
              <>შეფასებას გიწერენ, სანამ შენთან არიან</>, <>They review you while they are still with you</>],
            [social, 'social', 'Instagram', SOCIAL_POINTS,
              <>გამოგიწერენ, სანამ წავლენ</>, <>They follow you before they leave</>],
          ] as const).map(([p, id, , points, hGe, hEn]) => (
            <article key={id} id={id}>
              <div className="duo-shot">
                <Image src={p.img} alt="" width={1400} height={1050} sizes="(max-width:900px) 100vw, 50vw" />
              </div>
              <div className="duo-copy">
                <h2 data-rise><T ge={hGe} en={hEn} /></h2>
                <ul data-stagger>
                  {points.map((x, i) => (
                    <li key={x.en} style={{ '--i': i } as React.CSSProperties}><x.Icon /><T ge={x.ge} en={x.en} /></li>
                  ))}
                </ul>
                <div className="menu-cta">
                  <a className="btn btn-gold" href={wa(orderText(p, lang))} target="_blank" rel="noopener">
                    <WhatsAppIcon /><T ge={`შეუკვეთე, ${priceGe(p)}`} en={`Order, ${priceEn(p)}`} />
                  </a>
                  <a className="btn btn-line" href={at(lang, p.href)}><T ge="დეტალურად" en="Details" /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── WHICH BUSINESS TAKES WHAT ── */}
      <section className="trades-sec cut" id="who">
        <div className="wrap">
          <h2 data-rise><T ge="რა სჭირდება შენს ბიზნესს?" en="What does your business need?" /></h2>
          <ul className="trades" data-stagger>
            {TRADES.map((t, i) => (
              <li key={t.en} style={{ '--i': i } as React.CSSProperties}>
                <a target="_blank" rel="noopener"
                  href={wa(en ? `Hello! ${t.en}. I want: ${t.takeEn}. Total on the site: ${t.sum} GEL.` : `გამარჯობა! ${t.ge}. მინდა: ${t.takeGe}. ჯამი საიტზე: ${t.sum}₾.`)}>
                  <span className="trade-ico"><t.Icon /></span>
                  <b><T ge={t.ge} en={t.en} /></b>
                  <span className="trade-take"><T ge={t.takeGe} en={t.takeEn} /></span>
                  <em><T ge={`${t.sum}₾`} en={`${t.sum}\u00a0GEL`} /></em>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
          <p className="note-dim"><T ge={`ჯამი ერთჯერადია, მიტანა ცალკე ემატება. რესტორნის ჯამში მენიუს საიტი არ შედის: ${P.menuSite}₾ და ${P.menuSiteMonthly}₾ თვეში.`}
            en={`Totals are one-time, delivery is extra. The restaurant total does not include the menu website: ${P.menuSite} GEL and ${P.menuSiteMonthly} GEL a month.`} /></p>
        </div>
      </section>

      {/* ── PRICES ── */}
      <section className="price-sec" id="prices">
        <div className="wrap">
          <div className="price-head">
            <h2 data-rise><T ge="ყველა ფასი ერთ ადგილას" en="Every price in one place" /></h2>
          </div>
          <Rates rows={CARD_PRICES} lang={lang} />
          <h3 className="rates-h"><T ge="რესტორნისთვის" en="For restaurants" /></h3>
          <Rates rows={SERVICE_PRICES} lang={lang} />
          <div className="price-foot">
            <a className="btn btn-gold" href={order} target="_blank" rel="noopener"><WhatsAppIcon /><T ge="შეუკვეთე WhatsApp-ზე" en="Order on WhatsApp" /></a>
            <a className="btn btn-ghost" href={at(lang, '/prices')}><T ge="დაითვალე შენი შეკვეთა" en="Add up your order" /></a>
            <p className="price-note"><Truck /><T ge="ბარათს ერთხელ ყიდულობ. მიტანა მთელ საქართველოში, ფასი ცალკე ემატება." en="You buy the card once. We deliver across Georgia, charged separately." /></p>
          </div>
        </div>
      </section>

      <Guides lang={lang} />

      {/* ── FAQ ── */}
      <section className="faq-sec" id="faq">
        <div className="wrap faq-grid">
          <div>
            <h2 data-rise><T ge="რასაც ყველაზე ხშირად გვეკითხებიან" en="What people ask us most" /></h2>
            <ul className="also" data-stagger>
              {SERVICES.map((s, i) => (
                <li key={s.hEn} style={{ '--i': i } as React.CSSProperties}>
                  <s.Icon /><div><b><T ge={s.hGe} en={s.hEn} /></b><p><T ge={s.pGe} en={s.pEn} /></p></div>
                </li>
              ))}
            </ul>
          </div>
          <FaqList items={FAQ} />
        </div>
      </section>

      <OrderSection lang={lang} from="home" title={{
        ge: <>ერთი შეხება და <mark>კლიენტი უკვე შენთანაა.</mark></>,
        en: <>One tap and <mark>your customer is already with you.</mark></>,
      }} />
    </main>
  )
}
