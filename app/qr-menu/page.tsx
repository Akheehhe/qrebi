import type { Metadata } from 'next'
import Image from 'next/image'
import JsonLd from '@/components/JsonLd'
import { T } from '@/components/shared'
import { Arrow, Cart, Menu, NoFee, Pencil, Spark, Stand, Tap } from '@/components/icons'
import { MENU_FAQ } from '@/lib/faq'
import { SITE, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

/* The page that answers "QR მენიუ" / "ციფრული მენიუ რესტორნისთვის" in full.
   The home page sells four different cards; someone searching for a menu
   should land on one page that is only about the menu. */
export const metadata: Metadata = {
  title: 'ციფრული QR და NFC მენიუ რესტორნისთვის, შეკვეთით | QRebi',
  description:
    'ციფრული მენიუ რესტორნისთვის, კაფესა და ბარისთვის: სტუმარი NFC ბარათს ეხება ან QR კოდს ასკანირებს, მენიუ ტელეფონში იხსნება და მაგიდიდანვე შეკვეთას აგზავნის. ფასს თვითონ ცვლი, ბეჭდვა აღარ გჭირდება. თბილისი, მიწოდება მთელ საქართველოში.',
  alternates: { canonical: '/qr-menu' },
  openGraph: {
    type: 'website',
    url: `${SITE}/qr-menu`,
    title: 'ციფრული QR და NFC მენიუ რესტორნისთვის | QRebi',
    description:
      'სტუმარი NFC ბარათს ეხება ან QR კოდს ასკანირებს, მენიუ ტელეფონში იხსნება და მაგიდიდან შეკვეთას აგზავნის.',
    images: [{ url: '/img/chito-menu-home.webp', width: 760, height: 1520 }],
    locale: 'ka_GE',
  },
}

const POINTS = [
  {
    Icon: Tap,
    hGe: 'NFC ბარათი და QR კოდი ერთ მენიუზე', hEn: 'NFC card and QR code, one menu',
    pGe: 'სტუმარი ტელეფონს ბარათს მიადებს ან QR კოდს დაასკანირებს და მენიუ ბრაუზერში იხსნება. აპლიკაცია არ სჭირდება.',
    pEn: 'The guest holds the phone to the card or scans the QR code and the menu opens in the browser. No app needed.',
  },
  {
    Icon: Cart,
    hGe: 'შეკვეთა მენიუდანვე', hEn: 'Ordering inside the menu',
    pGe: 'სტუმარი კალათაში აგროვებს კერძებს, ირჩევს მაგიდას და შეკვეთას გიგზავნის. საქართველოში ეს ჯერ ცოტას აქვს.',
    pEn: 'The guest fills a basket, picks the table and sends the order through. Very few places in Georgia have this yet.',
  },
  {
    Icon: Pencil,
    hGe: 'ფასს თვითონ ცვლი', hEn: 'You change the prices',
    pGe: 'ფასი ან კერძი წამებში იცვლება და მაშინვე ჩანს ყველა მაგიდაზე. ტიპოგრაფიაში ხელახლა დაბეჭდვა აღარ არის საჭირო.',
    pEn: 'A price or a dish changes in seconds and shows on every table at once. No print run needed.',
  },
  {
    Icon: Spark,
    hGe: 'AI ინტეგრაცია', hEn: 'AI built in',
    pGe: 'აღწერები, თარგმანი და კერძის რეკომენდაცია სტუმრის არჩევანის მიხედვით. ხელით წერას საათებს აღარ უთმობ.',
    pEn: 'Descriptions, translation and dish suggestions based on what the guest is choosing. No more hours of typing.',
  },
  {
    Icon: Menu,
    hGe: 'შენი კერძები, შენი ბრენდი', hEn: 'Your dishes, your brand',
    pGe: 'მენიუს სისტემას თავიდან ბოლომდე ჩვენ ვაწყობთ: შენი კერძებით, შენი ფასებით და შენი ბრენდის ფერებით.',
    pEn: 'We build the whole menu system: your dishes, your prices, your brand\'s colours.',
  },
  {
    Icon: NoFee,
    hGe: 'ქაღალდის მენიუ აღარ გჭირდება', hEn: 'No more paper menus',
    pGe: 'დაბეჭდვა, ლამინირება და ცვეთილი მენიუების გამოცვლა იკლებს. მენიუ ერთია და ყოველთვის განახლებული.',
    pEn: 'No printing, no laminating, no swapping worn-out copies. One menu, always up to date.',
  },
]

const STEPS = [
  { n: '01', Icon: Pencil, hGe: 'ჩვენ ვაწყობთ მენიუს', hEn: 'We build your menu',
    pGe: 'გვიგზავნი კერძებს, ფასებს და ფოტოებს, ჩვენ მენიუს შენი ბრენდის ფერებით ვაწყობთ.',
    pEn: 'You send us dishes, prices and photos; we build the menu in your brand colours.' },
  { n: '02', Icon: Stand, hGe: 'ბარათი მაგიდაზე', hEn: 'The card goes on the table',
    pGe: 'NFC ბარათს (QR კოდითაც) ვამზადებთ შენი ლოგოთი და მაგიდებზე აწყობ.',
    pEn: 'We make the NFC card, with a QR code too, carrying your logo. You place it on the tables.' },
  { n: '03', Icon: Tap, hGe: 'სტუმარი ეხება და შეკვეთს', hEn: 'The guest taps and orders',
    pGe: 'მენიუ ტელეფონში იხსნება, სტუმარი კერძებს ირჩევს და შეკვეთას მაგიდიდან გიგზავნის.',
    pEn: 'The menu opens on the phone; the guest picks dishes and sends the order from the table.' },
]

const WHO = [
  { ge: 'რესტორანი', en: 'Restaurants' }, { ge: 'კაფე', en: 'Cafés' }, { ge: 'ბარი', en: 'Bars' },
  { ge: 'სასტუმროს რესტორანი', en: 'Hotel restaurants' }, { ge: 'საცხობი', en: 'Bakeries' },
]

export default function QrMenuPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(MENU_FAQ)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'QRebi', path: '/' },
          { name: 'ციფრული მენიუ', path: '/qr-menu' },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'ციფრული QR და NFC მენიუ რესტორნისთვის',
          serviceType: 'Digital menu with ordering',
          provider: { '@id': `${SITE}/#org` },
          areaServed: { '@type': 'Country', name: 'Georgia' },
          url: `${SITE}/qr-menu`,
          description:
            'NFC ბარათით ან QR კოდით გახსნილი ციფრული მენიუ, მაგიდიდან შეკვეთით, ფასის თვითონ შეცვლით და AI ინტეგრაციით.',
        }}
      />

      <main className="qm">
        <section className="qm-hero">
          <div className="wrap qm-grid">
            <div>
              <nav className="crumbs" aria-label="breadcrumb">
                <a href="/">QRebi</a><span aria-hidden="true">/</span>
                <span><T ge="ციფრული მენიუ" en="Digital menu" /></span>
              </nav>
              <p className="kicker"><Menu /><T ge="ციფრული მენიუ" en="Digital menu" /></p>
              <h1>
                <T
                  ge={<>QR და NFC მენიუ რესტორნისთვის, <mark>შეკვეთით მაგიდიდან.</mark></>}
                  en={<>A QR and NFC menu for your restaurant, <mark>ordering from the table.</mark></>}
                />
              </h1>
              <p className="lede">
                <T
                  ge="სტუმარი NFC ბარათს ეხება ან QR კოდს ასკანირებს და შენი მენიუ ტელეფონში იხსნება. კერძებს ირჩევს და შეკვეთას მაგიდიდანვე გიგზავნის. ქაღალდის მენიუს ბეჭდვა აღარ გჭირდება."
                  en="The guest taps the NFC card or scans the QR code and your menu opens on their phone. They pick dishes and send the order from the table. No more printing paper menus."
                />
              </p>
              <div className="menu-cta">
                <a className="btn btn-gold" href="/#order">
                  <T ge="მინდა ციფრული მენიუ" en="I want a digital menu" />
                  <Arrow />
                </a>
                <a className="btn btn-ghost" href="https://chito-gvrito-menu.vercel.app" target="_blank" rel="noopener">
                  <T ge="ნახე ცოცხალი მენიუ" en="See a live menu" />
                  <Arrow />
                </a>
              </div>
            </div>

            <figure className="menu-shots">
              <Image src="/img/chito-landing.webp" alt="ციფრული მენიუს პირველი გვერდი რესტორან ჩიტო გვრიტოსთვის" priority
                width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
              <Image src="/img/chito-menu-home.webp" alt="QR მენიუ ტელეფონში: საფირმო კერძები და კატეგორიები"
                width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
              <Image src="/img/chito-menu-order.webp" alt="კერძების დამატება შეკვეთაში ციფრული მენიუდან"
                width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
              <figcaption>
                <T ge="რესტორანი „ჩიტო გვრიტო“, სიონის ქუჩა 8, თბილისი: ჩვენი ცოცხალი მენიუ"
                  en="Chito Gvrito restaurant, 8 Sioni St, Tbilisi: our live menu" />
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="uses-sec">
          <div className="wrap">
            <h2 data-rise>
              <T ge={<>რას იღებს <mark>შენი რესტორანი.</mark></>} en={<>What your restaurant <mark>gets.</mark></>} />
            </h2>
            <ul className="uses qm-points" data-stagger>
              {POINTS.map((m, i) => (
                <li key={m.hEn} style={{ '--i': i } as React.CSSProperties}>
                  <span className="use-ico"><m.Icon /></span>
                  <h3><T ge={m.hGe} en={m.hEn} /></h3>
                  <p><T ge={m.pGe} en={m.pEn} /></p>
                </li>
              ))}
            </ul>
            <p className="who-h"><T ge="ვისთვისაა" en="Who it is for" /></p>
            <ul className="who">
              {WHO.map((w) => (
                <li key={w.en}><T ge={w.ge} en={w.en} /></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="steps-sec">
          <div className="wrap">
            <h2 data-rise>
              <T ge={<>როგორ ვაწყობთ, <mark>სამ ნაბიჯში.</mark></>} en={<>How it works, <mark>in three steps.</mark></>} />
            </h2>
          </div>
          <ol className="steps" data-stagger>
            {STEPS.map((s, i) => (
              <li key={s.n} className={`step step-${['a', 'b', 'c'][i]}`} style={{ '--i': i } as React.CSSProperties}>
                <span className="step-ico"><s.Icon /></span>
                <span className="step-n">{s.n}</span>
                <h3><T ge={s.hGe} en={s.hEn} /></h3>
                <p><T ge={s.pGe} en={s.pEn} /></p>
              </li>
            ))}
          </ol>
        </section>

        <section className="faq-sec">
          <div className="wrap">
            <h2 data-rise>
              <T ge={<>კითხვები ციფრულ მენიუზე, <mark>პასუხებით.</mark></>} en={<>Digital menu questions, <mark>answered.</mark></>} />
            </h2>
            <ul className="faq" data-stagger>
              {MENU_FAQ.map((f, i) => (
                <li key={f.qEn} style={{ '--i': i } as React.CSSProperties}>
                  <h3><T ge={f.qGe} en={f.qEn} /></h3>
                  <p><T ge={f.aGe} en={f.aEn} /></p>
                </li>
              ))}
            </ul>
            <div className="menu-cta">
              <a className="btn btn-gold" href="/#order">
                <T ge="დაგვიტოვე ნომერი" en="Leave your number" />
                <Arrow />
              </a>
              <a className="btn btn-ghost" href="/"><T ge="ყველა ბარათი" en="All cards" /></a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
