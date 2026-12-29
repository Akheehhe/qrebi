import AnswerPage from '@/components/AnswerPage'
import JsonLd from '@/components/JsonLd'
import { Pay } from '@/components/icons'
import { BankTable } from '@/components/sections'
import { T } from '@/components/T'
import { PAYMENT_FAQ } from '@/lib/answers'
import { wa } from '@/lib/contact'
import { at, type Lang } from '@/lib/lang'
import { page } from '@/lib/pages'
import { PRODUCTS, orderText, priceEn, priceGe } from '@/lib/products'
import { productJsonLd } from '@/lib/seo'

/* What the customer sees, in order. Filmed on a real TBC card. */
const FLOW = [
  { ge: 'ტელეფონს ბარათს ადებს', en: 'They tap the card', pGe: 'ან ბარათზე დაბეჭდილ QR კოდს კამერით ასკანირებს.', pEn: 'Or scan the QR code printed on it with the camera.' },
  { ge: 'შენი ბანკის გვერდი იხსნება', en: 'Your bank page opens', pGe: 'მიმღები უკვე შენ ხარ. ანგარიშის ნომრის კარნახი არ გჭირდება.', pEn: 'You are already set as the recipient, so nobody dictates an account number.' },
  { ge: 'თანხას წერს', en: 'They type the amount', pGe: 'მერე ირჩევს, საიდან გადაიხადოს. TBC-ის გვერდზე Apple Pay და სხვა ბანკებიცაა.', pEn: 'Then they choose how to pay. The TBC page also offers Apple Pay and other banks.' },
  { ge: 'ფული შენს ანგარიშზეა', en: 'The money is in your account', pGe: 'თანხა პირდაპირ შენთან ირიცხება. QRebi გადახდაში არ მონაწილეობს.', pEn: 'It goes straight to you. QRebi takes no part in the payment.' },
]

export default function Payment({ lang }: { lang: Lang }) {
  const p = PRODUCTS.find((x) => x.key === 'pay')!
  return (
    <>
      <JsonLd data={productJsonLd(p, lang, lang === 'en' ? page('payment').descEn : page('payment').descGe)} />
      <AnswerPage
        lang={lang}
        page="payment"
        h1={{
          ge: <>NFC გადახდის ბარათი <mark>პოს ტერმინალის გარეშე.</mark></>,
          en: <>The payment card: <mark>get paid without a POS terminal.</mark></>,
        }}
        lede={{
          ge: 'კლიენტი ტელეფონს ბარათს ადებს ან QR კოდს ასკანირებს, შენი ბანკის გადახდის გვერდი იხსნება და თანხა პირდაპირ შენს TBC-ის ან საქართველოს ბანკის ანგარიშზე ირიცხება.',
          en: 'The customer holds their phone to the card or scans the QR code, your bank\'s payment page opens and the money goes straight to your TBC or Bank of Georgia account.',
        }}
        price={{ ge: priceGe(p), en: priceEn(p) }}
        priceNote={{ ge: 'შენი ლოგოთი. ერთხელ იხდი, თვიური გადასახადი არ არის', en: 'With your logo. You pay once, there is no monthly fee' }}
        photo={{ src: p.img, ge: p.altGe, en: p.altEn }}
        order={wa(orderText(p, lang))}
        who={[
          { ge: 'ტაქსისტი', en: 'Taxi drivers' }, { ge: 'კურიერი', en: 'Couriers' },
          { ge: 'ხელოსანი', en: 'Tradespeople' }, { ge: 'პატარა მაღაზია', en: 'Small shops' },
          { ge: 'ტრენერი, მასწავლებელი', en: 'Tutors, trainers' },
        ]}
        faqTitle={{ ge: 'ხშირი კითხვები გადახდის ბარათზე', en: 'Payment card questions' }}
        faq={PAYMENT_FAQ}
      >
        <section className="flow-sec">
          <div className="wrap">
            <h2 data-rise><T ge={<>როგორ იხდის <mark>კლიენტი.</mark></>} en={<>How your <mark>customer pays.</mark></>} /></h2>
            <ol className="flow" data-stagger>
              {FLOW.map((f, i) => (
                <li key={f.en} style={{ '--i': i } as React.CSSProperties}>
                  <span aria-hidden="true">{i + 1}</span>
                  <h3><T ge={f.ge} en={f.en} /></h3>
                  <p><T ge={f.pGe} en={f.pEn} /></p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="pay-sec tint">
          <div className="wrap pay-grid">
            <div>
              <h2 data-rise><T ge={<>რომელი ბანკის <mark>ბარათი ავიღო?</mark></>} en={<>Which bank&apos;s <mark>card do I need?</mark></>} /></h2>
              <p className="sec-lede" data-rise>
                <T ge="იმ ბანკის, სადაც ანგარიში გაქვს. თუ ორივეში გაქვს და პატარა თანხებს იღებ, TBC აირჩიე: საქართველოს ბანკზე კლიენტს ყოველ გადახდაზე 1₾ ემატება, 10₾-ზე ეს უკვე 10%-ია."
                  en="The one where you have an account. If you have both and take small amounts, choose TBC: with Bank of Georgia your customer pays 1 GEL extra each time, which is already 10% of a 10 GEL payment." />
              </p>
              <p className="sec-lede" data-rise>
                <T ge={<>ტერმინალთან შედარება, ბანკების ტარიფებით: <a className="link" href={at(lang, '/pos-terminal')}>პოს ტერმინალი თუ ბარათი?</a></>}
                  en={<>Compared with terminals, using the banks&apos; own tariffs: <a className="link" href={at(lang, '/pos-terminal')}>POS terminal or card?</a></>} />
              </p>
            </div>
            <BankTable />
          </div>
        </section>
      </AnswerPage>
    </>
  )
}
