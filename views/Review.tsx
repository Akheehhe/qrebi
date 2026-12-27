import AnswerPage from '@/components/AnswerPage'
import JsonLd from '@/components/JsonLd'
import { Star } from '@/components/icons'
import { Options } from '@/components/sections'
import { T } from '@/components/T'
import { REVIEW_FAQ } from '@/lib/answers'
import { wa } from '@/lib/contact'
import { at, type Lang } from '@/lib/lang'
import { page } from '@/lib/pages'
import { PRICES as P } from '@/lib/prices'
import { PRODUCTS, orderText, priceEn, priceGe } from '@/lib/products'
import { productJsonLd } from '@/lib/seo'

export default function Review({ lang }: { lang: Lang }) {
  const p = PRODUCTS.find((x) => x.key === 'review')!
  const en = lang === 'en'
  return (
    <>
      <JsonLd data={productJsonLd(p, lang, en ? page('review').descEn : page('review').descGe)} />
      <AnswerPage
        lang={lang}
        page="review"
        h1={{
          ge: <>Google შეფასების NFC ბარათი: <mark>შეფასება ერთი შეხებით.</mark></>,
          en: <>Google review NFC card: <mark>a{'\u00a0'}review in one tap.</mark></>,
        }}
        lede={{
          ge: 'კლიენტი ტელეფონს ბარათს ადებს ან QR კოდს ასკანირებს და პირდაპირ შენი ბიზნესის Google Review გვერდი იხსნება. სახელის ძებნა აღარ სჭირდება.',
          en: 'The customer holds their phone to the card or scans the QR code and your Google review page opens straight away. No searching for your name.',
        }}
        price={{ ge: priceGe(p), en: priceEn(p) }}
        priceNote={{ ge: 'ერთხელ იხდი, თვიური გადასახადი არ არის', en: 'You pay once, there is no monthly fee' }}
        photo={{ src: p.img, ge: p.altGe, en: p.altEn }}
        order={wa(orderText(p, lang))}
        who={[
          { ge: 'რესტორანი', en: 'Restaurants' }, { ge: 'სალონი', en: 'Salons' },
          { ge: 'სასტუმრო', en: 'Hotels' }, { ge: 'ტაქსი', en: 'Taxis' }, { ge: 'მაღაზია', en: 'Shops' },
        ]}
        faqTitle={{ ge: 'ხშირი კითხვები შეფასების ბარათზე', en: 'Review card questions' }}
        faq={REVIEW_FAQ}
      >
        <Options
          title={{ ge: <>სადგამით <mark>თუ სადგამის გარეშე?</mark></>, en: <>With a stand <mark>or without?</mark></> }}
          items={[
            {
              price: P.reviewPlain,
              h: { ge: 'მისაკრავი, სტანდარტული დიზაინით', en: 'Stick-on, standard design' },
              p: { ge: 'ორმხრივი სკოჩით ეწებება: სალაროზე, კედელზე, მინაზე ან მაგიდაზე.', en: 'Fixes with double-sided tape: on the till, a wall, glass or a table.' },
              href: wa(en ? `Hello! I want a Google review card without a stand (${P.reviewPlain} GEL).` : `გამარჯობა! მინდა Google შეფასების ბარათი სადგამის გარეშე (${P.reviewPlain}₾).`),
            },
            {
              price: P.reviewStand,
              h: { ge: 'სადგამით', en: 'With a stand' },
              p: { ge: 'დახლზე ან მაგიდაზე დგას და კლიენტს თვალში ხვდება.', en: 'Stands on the counter or table, where customers see it.' },
              href: wa(en ? `Hello! I want a Google review card with a stand (${P.reviewStand} GEL).` : `გამარჯობა! მინდა Google შეფასების ბარათი სადგამით (${P.reviewStand}₾).`),
            },
            {
              price: P.customDesign,
              h: { ge: 'შენი ლოგოთი და ფერებით', en: 'Your logo and colours' },
              p: { ge: 'დიზაინს ჩვენ ვამზადებთ და დაბეჭდვამდე გაჩვენებთ.', en: 'We make the design and show it to you before printing.' },
              href: wa(en ? `Hello! I want a Google review card with my logo (${P.customDesign} GEL).` : `გამარჯობა! მინდა Google შეფასების ბარათი ჩემი ლოგოთი (${P.customDesign}₾).`),
            },
          ]}
        />
        <section className="note-sec">
          <div className="wrap">
            <p>
              <T ge={<><b>ბიზნესი ჯერ Google Maps-ზე არ გაქვს?</b> დამატება უფასოა. <a className="link" href={at(lang, '/google-maps')}>ნახე, როგორ დაამატო და სად არის შეფასების ბმული</a></>}
                en={<><b>Not on Google Maps yet?</b> Adding your business is free. <a className="link" href={at(lang, '/google-maps')}>See how to add it and where to find the review link</a></>} />
            </p>
          </div>
        </section>
      </AnswerPage>
    </>
  )
}
