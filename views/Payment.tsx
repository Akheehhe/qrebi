import AnswerPage from '@/components/AnswerPage'
import JsonLd from '@/components/JsonLd'
import { Pay } from '@/components/icons'
import { BankTable } from '@/components/sections'
import { T } from '@/components/T'
import { PAYMENT_FAQ } from '@/lib/answers'
import { wa } from '@/lib/contact'
import { at, type Lang } from '@/lib/lang'
import { page } from '@/lib/pages'
import { PRICES as P } from '@/lib/prices'
import { PRODUCTS, orderText, priceEn, priceGe } from '@/lib/products'
import { productJsonLd } from '@/lib/seo'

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
        <section className="pay-sec tint">
          <div className="wrap pay-grid">
            <div>
              <h2 data-rise><T ge={<>რომელი ბანკის <mark>ბარათი ავიღო?</mark></>} en={<>Which bank&apos;s <mark>card do I need?</mark></>} /></h2>
              <p className="sec-lede" data-rise>
                <T ge={`იმ ბანკის, სადაც ანგარიში გაქვს. თუ ორივეში გაქვს და პატარა თანხებს იღებ, TBC აირჩიე: 10₾-იან გადახდაზე საქართველოს ბანკის 1₾ უკვე 10%-ია.`}
                  en="The one where you have an account. If you have both and take small amounts, choose TBC: on a 10 GEL payment, the 1 GEL Bank of Georgia fee is already 10%." />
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
