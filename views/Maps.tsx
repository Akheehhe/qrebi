import AnswerPage from '@/components/AnswerPage'
import { T, WhatsAppIcon } from '@/components/shared'
import { wa } from '@/lib/contact'
import { MAPS_FAQ, MAPS_GUIDE } from '@/lib/guides'
import { at, type Lang } from '@/lib/lang'
import { PRICES as P } from '@/lib/prices'
import { PRODUCTS, orderText, priceEn, priceGe } from '@/lib/products'

export default function Maps({ lang }: { lang: Lang }) {
  const p = PRODUCTS.find((x) => x.key === 'review')!
  const order = wa(orderText(p, lang))
  return (
    <AnswerPage
      lang={lang}
      page="maps"
      h1={{ ge: <>მისამართის დამატება გუგლში, <mark>უფასოდ.</mark></>, en: <>Add your business to Google Maps, <mark>free.</mark></> }}
      lede={{
        ge: 'როგორ დაამატო მისამართი Google Maps-ზე, როგორ დაადასტურო, როგორ გაასწორო და სად არის ბმული, რომლითაც კლიენტი შეფასებას გიწერს.',
        en: 'How to add your address to Google Maps, verify it, fix it, and where to find the link customers use to review you.',
      }}
      price={{ ge: priceGe(p), en: priceEn(p) }}
      photo={{ src: p.img, ge: p.altGe, en: p.altEn, tagGe: p.ge, tagEn: p.en }}
      jump={MAPS_GUIDE.map((g) => ({ ge: g.ge, en: g.en, href: `#${g.id}` }))}
      order={order}
      faqTitle={{ ge: 'ხშირი კითხვები Google Maps-ზე', en: 'Google Maps questions' }}
      faq={MAPS_FAQ}
      steps={false}
    >
      <section className="guide-sec tint">
        <div className="wrap guide-list">
          {MAPS_GUIDE.map((g) => (
            <article key={g.id} id={g.id} className="guide">
              <h2><T ge={g.ge} en={g.en} /></h2>
              <div>
                <ol>{g.steps.map((s, i) => <li key={s.en}><b>{i + 1}</b><span><T ge={s.ge} en={s.en} /></span></li>)}</ol>
                {g.noteGe && <p className="guide-note"><T ge={g.noteGe} en={g.noteEn} /></p>}
                <a className="link guide-src" href={g.source} target="_blank" rel="noopener"><T ge="Google-ის ინსტრუქცია" en="Google's own instructions" /></a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="sell-sec">
        <div className="wrap sell sell-text">
          <h2 data-rise><T ge={<>პროფილი მზადაა? <mark>ახლა შეფასებები.</mark></>} en={<>Profile ready? <mark>Now the reviews.</mark></>} /></h2>
          <div>
            <p className="sec-lede">
              <T ge="ბარათზე შენი შეფასების ბმულს ვწერთ. კლიენტი ტელეფონს ადებს და პირდაპირ შეფასების გვერდი იხსნება."
                en="We put your review link on a card. The customer taps a phone and the review page opens straight away." />
            </p>
            <p className="page-price"><b><T ge={priceGe(p)} en={priceEn(p)} /></b><span><T ge={`სადგამით ან შენი ლოგოთი ${P.reviewStand}₾`} en={`With a stand or your logo ${P.reviewStand} GEL`} /></span></p>
            <div className="menu-cta">
              <a className="btn btn-gold" href={order} target="_blank" rel="noopener"><WhatsAppIcon /><T ge="შეუკვეთე WhatsApp-ზე" en="Order on WhatsApp" /></a>
              <a className="btn btn-line" href={at(lang, '/google-review-card')}><T ge="დეტალურად" en="Details" /></a>
            </div>
          </div>
        </div>
      </section>
    </AnswerPage>
  )
}
