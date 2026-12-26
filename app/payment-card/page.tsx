import type { Metadata } from 'next'
import AnswerPage from '@/components/AnswerPage'
import JsonLd from '@/components/JsonLd'
import { Pay } from '@/components/icons'
import { T } from '@/components/shared'
import { PAYMENT_FAQ } from '@/lib/answers'
import { PRICES } from '@/lib/prices'
import { SITE, productJsonLd } from '@/lib/seo'

const description = `გადახდის NFC ბარათი TBC-ის ან საქართველოს ბანკის ანგარიშისთვის, ${PRICES.payment}₾. კლიენტი ტელეფონს ადებს და თანხა პირდაპირ შენს ანგარიშზე ირიცხება. ტერმინალი და თვიური გადასახადი არ გჭირდება.`

export const metadata: Metadata = {
  title: `გადახდის NFC ბარათი: TBC და საქართველოს ბანკი, ${PRICES.payment}₾ | QRebi`,
  description,
  alternates: { canonical: '/payment-card' },
  openGraph: {
    type: 'website', url: `${SITE}/payment-card`, locale: 'ka_GE',
    title: 'გადახდის NFC ბარათი, ტერმინალის გარეშე | QRebi', description,
    images: [{ url: '/qrebi-og.png', width: 1200, height: 630 }],
  },
}

export default function Page() {
  return (
    <>
      <JsonLd data={productJsonLd({ name: 'QRebi გადახდის NFC ბარათი', description, path: '/payment-card', low: PRICES.payment })} />
      <AnswerPage
        path="/payment-card"
        crumb={{ ge: 'გადახდის ბარათი', en: 'Payment card' }}
        icon={<Pay />}
        h1={{
          ge: <>გადახდის NFC ბარათი, <mark>ტერმინალის გარეშე.</mark></>,
          en: <>An NFC payment card, <mark>no terminal needed.</mark></>,
        }}
        lede={{
          ge: `კლიენტი ტელეფონს ბარათს ადებს ან QR კოდს ასკანირებს, იხდის და თანხა პირდაპირ შენს ანგარიშზე ირიცხება. ბარათი ${PRICES.payment}₾ ღირს, თვიური გადასახადი არ აქვს.`,
          en: `The customer holds their phone to the card or scans the QR code, pays, and the money goes straight to your account. The card costs ${PRICES.payment} GEL, with no monthly fee.`,
        }}
        cta={{ ge: 'მინდა გადახდის ბარათი', en: 'I want a payment card' }}
        second={{ ge: 'ყველა ფასი', en: 'All prices', href: '/prices' }}
        who={[
          { ge: 'ტაქსისტი', en: 'Taxi drivers' }, { ge: 'კურიერი', en: 'Couriers' },
          { ge: 'ხელოსანი', en: 'Tradespeople' }, { ge: 'პატარა მაღაზია', en: 'Small shops' },
          { ge: 'ტრენერი, მასწავლებელი', en: 'Tutors, trainers' },
        ]}
        visual={
          <figure className="mock" aria-label="გადახდის გვერდის ილუსტრაცია">
            <div className="mock-phone">
              <p className="mock-top"><Pay /><T ge="გადახდა" en="Payment" /></p>
              <p className="mock-name"><T ge="შენი ბიზნესის სახელი" en="Your business name" /></p>
              <ul className="mock-links">
                <li><b>TBC</b><span><T ge="საკომისიო 0₾" en="Fee 0 GEL" /></span></li>
                <li><b><T ge="საქართველოს ბანკი" en="Bank of Georgia" /></b><span><T ge="1₾ გადახდაზე" en="1 GEL per payment" /></span></li>
              </ul>
              <span className="mock-btn"><Pay /><T ge="გადახდა" en="Pay" /></span>
            </div>
            <figcaption><T ge="ილუსტრაცია: საკომისიო ბანკის მიხედვით" en="Illustration: the fee by bank" /></figcaption>
          </figure>
        }
        faqTitle={{
          ge: <>კითხვები გადახდის ბარათზე, <mark>პასუხებით.</mark></>,
          en: <>Payment card questions, <mark>answered.</mark></>,
        }}
        faq={PAYMENT_FAQ}
      />
    </>
  )
}
