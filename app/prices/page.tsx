import type { Metadata } from 'next'
import Image from 'next/image'
import AnswerPage, { AnswerList } from '@/components/AnswerPage'
import { Check } from '@/components/icons'
import { T } from '@/components/shared'
import { PRICES_FAQ, WHICH_CARD } from '@/lib/answers'
import { CARD_PRICES, PRICES, PRICES_CHECKED, SERVICE_PRICES, type PriceRow } from '@/lib/prices'
import { SITE } from '@/lib/seo'

const description = `NFC ბარათის ფასი: Google შეფასების ბარათი ${PRICES.reviewPlain}₾-დან, ლოგოთი ${PRICES.customDesign}₾, გადახდის ბარათი ${PRICES.payment}₾, ციფრული მენიუ ${PRICES.menuSite}₾. ბარათს თვიური გადასახადი არ აქვს. მიწოდება მთელ საქართველოში.`

export const metadata: Metadata = {
  title: `რა ღირს NFC ბარათი: ფასები ${PRICES.reviewPlain}₾-დან | QRebi`,
  description,
  alternates: { canonical: '/prices' },
  openGraph: {
    type: 'website', url: `${SITE}/prices`, locale: 'ka_GE',
    title: 'NFC ბარათების და ციფრული მენიუს ფასები | QRebi', description,
    images: [{ url: '/qrebi-og.png', width: 1200, height: 630 }],
  },
}

/** A real table: it reads line by line for people and for machines. */
function PriceTable({ rows, ge, en }: { rows: PriceRow[]; ge: string; en: string }) {
  return (
    <table className="price-table">
      <thead>
        <tr>
          <th scope="col"><T ge={ge} en={en} /></th>
          <th scope="col"><T ge="ფასი" en="Price" /></th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.en}>
            <td>{r.href ? <a href={r.href}><T ge={r.ge} en={r.en} /></a> : <T ge={r.ge} en={r.en} />}</td>
            <td><T ge={r.amtGe} en={r.amtEn} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function Page() {
  return (
    <AnswerPage
      path="/prices"
      crumb={{ ge: 'ფასები', en: 'Prices' }}
      icon={<Check />}
      h1={{
        ge: <>რა ღირს NFC ბარათი: <mark>{PRICES.reviewPlain}₾-დან.</mark></>,
        en: <>What an NFC card costs: <mark>from {PRICES.reviewPlain} GEL.</mark></>,
      }}
      lede={{
        ge: 'ბარათს ერთხელ ყიდულობ: თვიური გადასახადი და ვადა არ აქვს. ყველა ბარათი NFC ჩიპით მუშაობს, მიწოდება მთელ საქართველოშია.',
        en: 'You buy the card once: no monthly fee and no expiry. Every card has an NFC chip, and we deliver across Georgia.',
      }}
      cta={{ ge: 'შეკვეთა', en: 'Order' }}
      second={{ ge: 'რომელი ბარათი ავიღო?', en: 'Which card do I need?', href: '#which' }}
      visual={
        <figure className="price-shot">
          <Image src="/img/use-review.webp" alt="QRebi-ს NFC ბარათი სადგამით და ტელეფონი" priority
            width={1000} height={1000} sizes="(max-width:900px) 70vw, 420px" />
        </figure>
      }
      faqTitle={{
        ge: <>კითხვები ფასებზე, <mark>პასუხებით.</mark></>,
        en: <>Price questions, <mark>answered.</mark></>,
      }}
      faq={PRICES_FAQ}
      moreFaq={WHICH_CARD}
    >
      <section className="price-list">
        <div className="wrap">
          <h2 data-rise><T ge="ყველა ფასი" en="All prices" /></h2>
          <PriceTable rows={CARD_PRICES} ge="ბარათი (ცალი, ერთჯერადად)" en="Card (each, one-time)" />
          <PriceTable rows={SERVICE_PRICES} ge="მომსახურება" en="Service" />
          <p className="price-date">
            <T ge="ფასები ლარშია, მიტანა ცალკე ემატება. ბოლოს შემოწმდა: " en="Prices are in Georgian lari, delivery is extra. Last checked: " />
            <time dateTime={PRICES_CHECKED}>{PRICES_CHECKED.split('-').reverse().join('.')}</time>
          </p>
        </div>
      </section>

      <section className="which-sec" id="which">
        <div className="wrap">
          <h2 data-rise>
            <T ge={<>რომელი ბარათი <mark>გჭირდება?</mark></>} en={<>Which card <mark>do you need?</mark></>} />
          </h2>
          <AnswerList items={WHICH_CARD} />
        </div>
      </section>
    </AnswerPage>
  )
}
