import type { Metadata } from 'next'
import AnswerPage from '@/components/AnswerPage'
import JsonLd from '@/components/JsonLd'
import { Share } from '@/components/icons'
import { T } from '@/components/shared'
import { SOCIAL_FAQ } from '@/lib/answers'
import { PRICES } from '@/lib/prices'
import { SITE, productJsonLd } from '@/lib/seo'

const description = `Instagram-ის, Facebook-ის და TikTok-ის NFC ბარათი, ${PRICES.social}₾. კლიენტი ტელეფონს ადებს და შენი პროფილი იხსნება, სახელის ძებნის გარეშე. შენი ლოგოთი, თვიური გადასახადის გარეშე.`

export const metadata: Metadata = {
  title: `Instagram, Facebook და TikTok NFC ბარათი, ${PRICES.social}₾ | QRebi`,
  description,
  alternates: { canonical: '/social-card' },
  openGraph: {
    type: 'website', url: `${SITE}/social-card`, locale: 'ka_GE',
    title: 'Instagram-ის, Facebook-ის და TikTok-ის NFC ბარათი | QRebi', description,
    images: [{ url: '/qrebi-og.png', width: 1200, height: 630 }],
  },
}

export default function Page() {
  return (
    <>
      <JsonLd data={productJsonLd({ name: 'QRebi სოცქსელის NFC ბარათი', description, path: '/social-card', low: PRICES.social })} />
      <AnswerPage
        path="/social-card"
        crumb={{ ge: 'სოცქსელის ბარათი', en: 'Social card' }}
        icon={<Share />}
        h1={{
          ge: <>Instagram-ის, Facebook-ის და TikTok-ის <mark>NFC ბარათი.</mark></>,
          en: <>An NFC card for <mark>Instagram, Facebook and TikTok.</mark></>,
        }}
        lede={{
          ge: `კლიენტი ტელეფონს ბარათს ადებს, შენი პროფილი იხსნება და იქვე გამოგიწერს. ბარათი ${PRICES.social}₾ ღირს, თვიური გადასახადი არ აქვს.`,
          en: `The customer holds their phone to the card, your profile opens and they follow you on the spot. The card costs ${PRICES.social} GEL, with no monthly fee.`,
        }}
        cta={{ ge: 'მინდა სოცქსელის ბარათი', en: 'I want a social card' }}
        second={{ ge: 'ყველა ფასი', en: 'All prices', href: '/prices' }}
        who={[
          { ge: 'ბარბერი, სტილისტი', en: 'Barbers, stylists' }, { ge: 'ფოტოგრაფი', en: 'Photographers' },
          { ge: 'ბლოგერი', en: 'Creators' }, { ge: 'მაღაზია, ბრენდი', en: 'Shops, brands' },
          { ge: 'ივენთი', en: 'Events' },
        ]}
        visual={
          <figure className="mock" aria-label="სოცქსელების გვერდის ილუსტრაცია">
            <div className="mock-phone">
              <p className="mock-top"><Share /><T ge="გამომიწერე" en="Follow me" /></p>
              <p className="mock-name"><T ge="შენი სახელი ან ბრენდი" en="Your name or brand" /></p>
              <ul className="mock-links">
                <li><b>Instagram</b><span>@yourname</span></li>
                <li><b>Facebook</b><span>/yourname</span></li>
                <li><b>TikTok</b><span>@yourname</span></li>
              </ul>
            </div>
            <figcaption><T ge="ილუსტრაცია: რას ხედავს კლიენტი ტელეფონში" en="Illustration: what the customer sees on their phone" /></figcaption>
          </figure>
        }
        faqTitle={{
          ge: <>კითხვები სოცქსელის ბარათზე, <mark>პასუხებით.</mark></>,
          en: <>Social card questions, <mark>answered.</mark></>,
        }}
        faq={SOCIAL_FAQ}
      />
    </>
  )
}
