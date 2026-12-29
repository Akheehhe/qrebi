import AnswerPage from '@/components/AnswerPage'
import { Check } from '@/components/icons'
import { T } from '@/components/T'
import { wa } from '@/lib/contact'
import { BANKS_CHECKED, BOG_POS, POS_FAQ, POS_ROWS, TBC_POS } from '@/lib/guides'
import { at, type Lang } from '@/lib/lang'
import { PRICES as P } from '@/lib/prices'
import { PRODUCTS, orderText, priceEn, priceGe } from '@/lib/products'

const WHEN = [
  {
    ge: 'აიღე ტერმინალი, თუ', en: 'Choose a terminal if',
    items: [
      { ge: 'ბევრი კლიენტი პლასტიკური ბარათით იხდის', en: 'many customers pay with a plastic card' },
      { ge: 'სალარო აპარატი გჭირდება', en: 'you need a cash register' },
      { ge: 'დღეში ბევრ გადახდას იღებ', en: 'you take many payments a day' },
    ],
  },
  {
    ge: 'აიღე გადახდის ბარათი, თუ', en: 'Choose the payment card if',
    items: [
      { ge: 'გადახდას იშვიათად იღებ და თვიური გადასახადი არ გინდა', en: 'you take payments now and then and do not want a monthly fee' },
      { ge: 'ტაქსში, სახლში ან გამოფენაზე მუშაობ და მოწყობილობის ტარება არ გინდა', en: 'you work in a taxi, at home or at fairs and do not want to carry a device' },
      { ge: 'კლიენტს ტელეფონით გადახდა შეუძლია', en: 'your customers can pay by phone' },
    ],
  },
]

const checked = new Date(BANKS_CHECKED)
const CHECKED_GE = BANKS_CHECKED.split('-').reverse().join('.')
const CHECKED_EN = checked.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function Pos({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const p = PRODUCTS.find((x) => x.key === 'pay')!
  return (
    <AnswerPage
      lang={lang}
      page="pos"
      h1={{
        ge: <>პოს ტერმინალი: <mark>რა ღირს და როდის გეყოფა ბარათი.</mark></>,
        en: <>POS terminals: <mark>what they cost, and when a card is enough.</mark></>,
      }}
      lede={{
        ge: 'თიბისის სტანდარტულ ტერმინალზე თითო გადახდიდან 1.5%-დან 2.5%-მდე იჭრება, თვეში მინიმუმ 50₾. საქართველოს ბანკში ფასი ბრუნვასა და აქციაზეა დამოკიდებული. თუ კლიენტი ტელეფონით იხდის, შეიძლება ბარათიც გეყოს, რომელსაც ერთხელ ყიდულობ.',
        en: 'TBC\'s standard terminal takes 1.5% to 2.5% of each payment, at least 50 GEL a month. At Bank of Georgia the price depends on your turnover and the current offer. If your customers pay by phone, a card you buy once may be enough.',
      }}
      price={{ ge: priceGe(p), en: priceEn(p) }}
      priceNote={{ ge: 'გადახდის ბარათი შენი ლოგოთი. ერთხელ იხდი, თვიური გადასახადი არ არის', en: 'Payment card with your logo. You pay once, there is no monthly fee' }}
      photo={{ src: p.img, ge: p.altGe, en: p.altEn, tagGe: p.ge, tagEn: p.en }}
      order={wa(orderText(p, lang))}
      second={{ ge: 'შეადარე ფასები', en: 'Compare the costs', href: '#compare' }}
      faqTitle={{ ge: 'ხშირი კითხვები პოს ტერმინალზე', en: 'POS terminal questions' }}
      faq={POS_FAQ}
    >
      <section className="cmp-sec" id="compare">
        <div className="wrap">
          <h2 data-rise><T ge={<>ტერმინალი და ბარათი, <mark>გვერდიგვერდ.</mark></>} en={<>Terminals and cards, <mark>side by side.</mark></>} /></h2>
          <p className="sec-lede" data-rise>
            <T ge="ყოველი ვარიანტის ბოლოს წერია, რა დაგიჯდება თვეში 100 გადახდა, თითო 10₾." en="The last figure for each option shows what 100 payments of 10 GEL each would cost you in a month." />
          </p>
          <div className="cmp" data-stagger>
            <table>
              <thead>
                <tr>
                  <th scope="col"><T ge="ვარიანტი" en="Option" /></th>
                  <th scope="col"><T ge="თვეში" en="Monthly" /></th>
                  <th scope="col"><T ge="თითო გადახდაზე" en="Per payment" /></th>
                  <th scope="col"><T ge="პლასტიკური ბარათი" en="Plastic cards" /></th>
                  <th scope="col"><T ge="100 გადახდა, 10₾" en="100 payments, 10 GEL" /></th>
                </tr>
              </thead>
              <tbody>
                {POS_ROWS.map((r) => (
                  <tr key={r.en} className={r.ours ? 'ours' : undefined}>
                    <th scope="row"><T ge={r.ge} en={r.en} /></th>
                    <td data-h={en ? 'Monthly' : 'თვეში'}><T ge={r.monthGe} en={r.monthEn} /></td>
                    <td data-h={en ? 'Per payment' : 'თითო გადახდაზე'}><T ge={r.feeGe} en={r.feeEn} /></td>
                    <td data-h={en ? 'Plastic cards' : 'პლასტიკური ბარათი'}>
                      {r.plastic ? <T ge="იღებს" en="Yes" /> : <T ge="არა, მხოლოდ ტელეფონით" en="No, phones only" />}
                    </td>
                    <td className="cmp-sum" data-h={en ? '100 payments, 10 GEL' : '100 გადახდა, 10₾'}><T ge={r.exGe} en={r.exEn} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="src">
            <T ge={<>QRebi-ს ბარათი {P.payment}₾ ღირს, ერთხელ იხდი. თუ კლიენტი TBC-ის გადახდის ბარათზე სხვა ბანკის, უცხოური ან Amex ბარათით იხდის, საკომისიო TBC ბანკთან დააზუსტე. საქართველოს ბანკის აქცია ახალი ბიზნესებისთვისაა და, ბანკის საიტის მიხედვით, 2026 წლის 31 დეკემბრამდე გრძელდება. ამის შემდეგ ბანკს ჰკითხე, გაგრძელდა თუ არა. ბანკის ჩვეულებრივი ტერმინალის ტარიფი აქ არ წერია. ბანკების პირობები შევამოწმეთ <time dateTime={BANKS_CHECKED}>{CHECKED_GE}</time>, შეკვეთამდე ბანკთან გადაამოწმე: <a className="link" href={TBC_POS} target="_blank" rel="noopener">თიბისი</a>, <a className="link" href={BOG_POS} target="_blank" rel="noopener">საქართველოს ბანკი</a>.</>}
              en={<>A QRebi card costs {P.payment} GEL once. If a customer pays through the TBC payment card with another bank&apos;s card, a foreign card or Amex, check the fee with TBC. Bank of Georgia&apos;s offer is for new businesses and, according to the bank&apos;s site, runs until 31 December 2026. After that, ask the bank whether it was extended. The bank&apos;s ordinary terminal tariff is not listed here. We checked the banks&apos; terms on <time dateTime={BANKS_CHECKED}>{CHECKED_EN}</time>; confirm them with the bank before you order: <a className="link" href={TBC_POS} target="_blank" rel="noopener">TBC</a>, <a className="link" href={BOG_POS} target="_blank" rel="noopener">Bank of Georgia</a>.</>} />
          </p>
          <div className="when">
            {WHEN.map((w) => (
              <div key={w.en}>
                <h3><T ge={w.ge} en={w.en} /></h3>
                <ul>{w.items.map((x) => <li key={x.en}><Check /><T ge={x.ge} en={x.en} /></li>)}</ul>
              </div>
            ))}
          </div>
          <p className="sec-lede">
            <a className="link" href={at(lang, '/payment-card')}><T ge="ყველაფერი გადახდის ბარათზე" en="Everything about the payment card" /></a>
          </p>
        </div>
      </section>
    </AnswerPage>
  )
}
