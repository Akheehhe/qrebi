import type { Metadata } from 'next'
import AnswerPage from '@/components/AnswerPage'
import JsonLd from '@/components/JsonLd'
import { Star } from '@/components/icons'
import { T } from '@/components/shared'
import { REVIEW_FAQ } from '@/lib/answers'
import { PRICES } from '@/lib/prices'
import { SITE, productJsonLd } from '@/lib/seo'

const description = `Google შეფასების NFC ბარათი ${PRICES.reviewPlain}₾-დან: კლიენტი ტელეფონს ადებს და შენი ბიზნესის შეფასების გვერდი იხსნება. შენი ლოგოთი, თვიური გადასახადის გარეშე, მიწოდება მთელ საქართველოში.`

export const metadata: Metadata = {
  title: `Google შეფასების ბარათი NFC და QR კოდით, ${PRICES.reviewPlain}₾-დან | QRebi`,
  description,
  alternates: { canonical: '/google-review-card' },
  openGraph: {
    type: 'website', url: `${SITE}/google-review-card`, locale: 'ka_GE',
    title: 'Google შეფასების NFC ბარათი | QRebi', description,
    images: [{ url: '/qrebi-og.png', width: 1200, height: 630 }],
  },
}

export default function Page() {
  return (
    <>
      <JsonLd data={productJsonLd({
        name: 'QRebi Google შეფასების NFC ბარათი', description, path: '/google-review-card',
        low: PRICES.reviewPlain, high: PRICES.reviewStand, image: '/img/use-review.webp',
      })} />
      <AnswerPage
        path="/google-review-card"
        crumb={{ ge: 'Google შეფასების ბარათი', en: 'Google review card' }}
        icon={<Star />}
        h1={{
          ge: <>Google შეფასების ბარათი, <mark>ერთი შეხებით.</mark></>,
          en: <>The Google review card: <mark>one tap to review.</mark></>,
        }}
        lede={{
          ge: `კლიენტი ტელეფონს ბარათს ადებს და პირდაპირ შენი ბიზნესის შეფასების გვერდი იხსნება. სადგამის გარეშე ${PRICES.reviewPlain}₾, სადგამით ${PRICES.reviewStand}₾, თვიური გადასახადი არ აქვს.`,
          en: `The customer holds their phone to the card and your business's review page opens. ${PRICES.reviewPlain} GEL without a stand, ${PRICES.reviewStand} GEL with one, and no monthly fee.`,
        }}
        cta={{ ge: 'მინდა შეფასების ბარათი', en: 'I want a review card' }}
        second={{ ge: 'ყველა ფასი', en: 'All prices', href: '/prices' }}
        who={[
          { ge: 'რესტორანი', en: 'Restaurants' }, { ge: 'სალონი', en: 'Salons' },
          { ge: 'სასტუმრო', en: 'Hotels' }, { ge: 'ტაქსი', en: 'Taxis' }, { ge: 'მაღაზია', en: 'Shops' },
        ]}
        visual={
          <figure className="mock" aria-label="შეფასების გვერდის ილუსტრაცია">
            <div className="mock-phone">
              <p className="mock-top"><Star /><T ge="Google შეფასება" en="Google review" /></p>
              <p className="mock-name"><T ge="შენი ობიექტის სახელი" en="Your business name" /></p>
              <p className="mock-stars" aria-hidden="true">★★★★★</p>
              <p className="mock-sub"><T ge="როგორ მოგეწონათ ჩვენთან?" en="How was your visit?" /></p>
              <span className="mock-btn"><Star /><T ge="დაწერე შეფასება" en="Write a review" /></span>
            </div>
            <figcaption><T ge="ილუსტრაცია: რას ხედავს კლიენტი ტელეფონში" en="Illustration: what the customer sees on their phone" /></figcaption>
          </figure>
        }
        faqTitle={{
          ge: <>კითხვები შეფასების ბარათზე, <mark>პასუხებით.</mark></>,
          en: <>Review card questions, <mark>answered.</mark></>,
        }}
        faq={REVIEW_FAQ}
      />
    </>
  )
}
