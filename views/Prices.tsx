import AnswerPage, { AnswerList } from '@/components/AnswerPage'
import PriceSheet from '@/components/PriceSheet'
import { T } from '@/components/T'
import { PRICES_FAQ, WHICH_CARD } from '@/lib/answers'
import { hello } from '@/lib/contact'
import type { Lang } from '@/lib/lang'
import { PRICES as P, PRICES_CHECKED } from '@/lib/prices'
import { PRODUCTS } from '@/lib/products'

export default function Prices({ lang }: { lang: Lang }) {
  const all = PRODUCTS.find((x) => x.key === 'all')!
  return (
    <AnswerPage
      lang={lang}
      page="prices"
      h1={{
        ge: <>რა ღირს NFC ბარათი: <mark>{P.reviewPlain}₾-დან.</mark></>,
        en: <>What an NFC card costs: <mark>from {P.reviewPlain} GEL.</mark></>,
      }}
      lede={{
        ge: 'ბარათს ერთხელ ყიდულობ, თვიური გადასახადი და ვადა არ აქვს. ყველა ბარათში NFC ჩიპია და QR კოდიც აქვს. მიტანა მთელ საქართველოში.',
        en: 'You buy the card once, with no monthly fee and no expiry. Every card has an NFC chip and a QR code. We deliver across Georgia.',
      }}
      price={{ ge: `${P.reviewPlain}₾-დან`, en: `from ${P.reviewPlain}\u00a0GEL` }}
      priceNote={{ ge: `შენი ლოგოთი ${P.customDesign}₾, გადახდის ბარათი ${P.payment}₾`, en: `With your logo ${P.customDesign} GEL, payment card ${P.payment} GEL` }}
      photo={{ src: all.img, ge: all.altGe, en: all.altEn, plain: true }}
      order={hello(lang)}
      second={{ ge: 'რომელი ავირჩიო?', en: 'Which one do I need?', href: '#which' }}
      faqTitle={{ ge: 'ხშირი კითხვები ფასებზე', en: 'Price questions' }}
      faq={PRICES_FAQ}
      moreFaq={WHICH_CARD}
    >
      <section className="price-sec" id="list">
        <div className="wrap">
          <h2 data-rise><T ge={<>დაითვალე <mark>შენი შეკვეთა.</mark></>} en={<>Add up <mark>your order.</mark></>} /></h2>
          <PriceSheet />
          <p className="price-note">
            <T ge="ფასები ლარშია, მიტანა ცალკე ემატება. ბოლოს შემოწმდა " en="Prices are in Georgian lari, delivery is extra. Last checked " />
            <time dateTime={PRICES_CHECKED}>{PRICES_CHECKED.split('-').reverse().join('.')}</time>
          </p>
        </div>
      </section>
      <section className="which-sec" id="which">
        <div className="wrap">
          <h2 data-rise><T ge={<>რომელი ბარათი <mark>გჭირდება?</mark></>} en={<>Which card <mark>do you need?</mark></>} /></h2>
          <AnswerList items={WHICH_CARD} />
        </div>
      </section>
    </AnswerPage>
  )
}
