import { Arrow, Check, Pencil, Share, Stand } from './icons'
import OrderForm from './OrderForm'
import { EMAIL, PHONE, T, WhatsAppIcon } from './shared'
import { hello } from '@/lib/contact'
import type { Faq } from '@/lib/faq'
import { at, type Lang } from '@/lib/lang'
import { PAGES, page, type PageKey } from '@/lib/pages'
import type { PriceRow } from '@/lib/prices'
import { PRICES as P } from '@/lib/prices'

type CSS = React.CSSProperties
type Bi = { ge: React.ReactNode; en: React.ReactNode }

/** Questions that open one at a time. Every answer is in the HTML from the
 *  start, so search engines and AI assistants read all of them. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="qa">
      {items.map((f, i) => (
        <details key={f.qEn} open={i === 0}>
          <summary><h3><T ge={f.qGe} en={f.qEn} /></h3></summary>
          <p><T ge={f.aGe} en={f.aEn} /></p>
        </details>
      ))}
    </div>
  )
}

/** The price list: name, leader dots, figure. */
export function Rates({ rows, lang }: { rows: PriceRow[]; lang: Lang }) {
  return (
    <ul className="rates" data-draw>
      {rows.map((r, i) => (
        <li key={r.en} className="rate" style={{ '--i': i } as CSS}>
          <span className="qty">
            {r.href ? <a href={at(lang, r.href)}><T ge={r.ge} en={r.en} /></a> : <T ge={r.ge} en={r.en} />}
          </span>
          <span className="dots" aria-hidden="true" />
          <span className="amt">
            <T ge={`${r.n}₾`} en={<>{r.n}<i>{'\u00a0'}GEL</i></>} />
            {r.monthly ? <em><T ge={`+ ${r.monthly}₾ თვეში`} en={`+ ${r.monthly} GEL a month`} /></em> : null}
          </span>
        </li>
      ))}
    </ul>
  )
}

const STEPS = [
  { n: '01', tone: 'a', Icon: Share, hGe: 'გვიგზავნი ლოგოს და ბმულს', hEn: 'You send a logo and a link',
    pGe: 'ბმული ის გვერდია, რომელიც ბარათმა უნდა გახსნას: ბანკის გადახდის გვერდი, Google Maps, Instagram ან მენიუ.',
    pEn: 'The link is the page the card should open: your bank payment page, Google Maps, Instagram or the menu.' },
  { n: '02', tone: 'b', Icon: Pencil, hGe: 'დიზაინს დაბეჭდვამდე ნახულობ', hEn: 'You see the design before printing',
    pGe: 'გამოგიგზავნით, როგორი იქნება შენი ბარათი. მხოლოდ შენი თანხმობის შემდეგ ვბეჭდავთ.',
    pEn: 'We send you what your card will look like. We print only after you say yes.' },
  { n: '03', tone: 'c', Icon: Stand, hGe: 'ბარათი გამართული მოგდის', hEn: 'The card arrives ready to use',
    pGe: 'დადგი დახლზე ან მაგიდაზე და მუშაობს. დატენვა, სადენი და აპლიკაცია არ სჭირდება.',
    pEn: 'Put it on the counter or the table and it works. No charging, no wires, no app.' },
]

/* a restaurant has no link to send yet: the menu is what it came for */
const MENU_FIRST = {
  ...STEPS[0], hGe: 'გვიგზავნი მენიუს ფოტოს და ლოგოს', hEn: 'You send a photo of your menu and a logo',
  pGe: 'შენი ახლანდელი მენიუს ფოტო საკმარისია. კერძები და ფასები ჩვენ შეგვაქვს და თარგმანსაც ჩვენ ვაკეთებთ.',
  pEn: 'A photo of your current menu is enough. We put in the dishes, the prices and the translation.',
}

export function Steps({ menu }: { menu?: boolean }) {
  const list = menu ? [MENU_FIRST, ...STEPS.slice(1)] : STEPS
  return (
    <section className="steps-sec" id="how">
      <div className="wrap">
        <h2 data-rise><T ge={<>როგორ შევუკვეთო: <mark>სამი ნაბიჯი.</mark></>} en={<>How to order: <mark>three steps.</mark></>} /></h2>
      </div>
      <ol className="steps" data-stagger>
        {list.map((s, i) => (
          <li key={s.n} className={`step step-${s.tone}`} style={{ '--i': i } as CSS}>
            <span className="step-ico"><s.Icon /></span>
            <span className="step-n">{s.n}</span>
            <h3><T ge={s.hGe} en={s.hEn} /></h3>
            <p><T ge={s.pGe} en={s.pEn} /></p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const Yes = () => (<><Check /><span className="sr-only"><T ge="კი" en="yes" /></span></>)

/** TBC and Bank of Georgia, side by side. Only what we have confirmed. */
export function BankTable() {
  return (
    <div className="banks" data-draw>
      <table>
        <thead>
          <tr><td /><th scope="col">TBC</th><th scope="col"><T ge="საქართველოს ბანკი" en="Bank of Georgia" /></th></tr>
        </thead>
        <tbody>
          <tr className="banks-fee">
            <th scope="row"><T ge="საკომისიო გადახდაზე" en="Fee per payment" /></th>
            <td><T ge="0₾" en={'0\u00a0GEL'} /></td>
            <td><T ge="1₾" en={'1\u00a0GEL'} /><small><T ge="კლიენტი იხდის" en="paid by the customer" /></small></td>
          </tr>
          <tr>
            <th scope="row"><T ge="პირადი ანგარიში" en="Personal account" /></th>
            <td><Yes /></td><td><Yes /></td>
          </tr>
          <tr>
            <th scope="row"><T ge="შპს-ის ანგარიში" en="Company (LLC) account" /></th>
            <td><Yes /></td><td className="no"><T ge="არა" en="No" /></td>
          </tr>
        </tbody>
      </table>
      <p>
        <T ge="TBC-ის გადახდის ბარათზე Apple Pay-ითაც იხდიან. თუ კლიენტი სხვა ბანკის, უცხოური ან Amex ბარათით იხდის, საკომისიო TBC ბანკთან დააზუსტე."
          en="With the TBC payment card customers can also use Apple Pay. If a customer pays with another bank's card, a foreign card or Amex, check the fee with TBC." />
      </p>
    </div>
  )
}

/** Two ways to have the same card. */
export function Options({ title, items }: { title: Bi; items: { id?: string; h: Bi; p: Bi; price: number; href: string }[] }) {
  return (
    <section className="opt-sec">
      <div className="wrap">
        <h2 data-rise><T {...title} /></h2>
        <ul className="opts" data-stagger>
          {items.map((o, i) => (
            <li key={i} id={o.id} style={{ '--i': i } as CSS}>
              <b className="opt-price"><T ge={`${o.price}₾`} en={`${o.price}\u00a0GEL`} /></b>
              <h3><T {...o.h} /></h3>
              <p><T {...o.p} /></p>
              <a className="item-order" href={o.href} target="_blank" rel="noopener"><WhatsAppIcon /><T ge="შეკვეთა" en="Order" /></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const FROM: Partial<Record<PageKey, [string, string]>> = {
  payment: [`${P.payment}₾`, `${P.payment}\u00a0GEL`],
  review: [`${P.reviewPlain}₾-დან`, `from ${P.reviewPlain}\u00a0GEL`],
  social: [`${P.social}₾`, `${P.social}\u00a0GEL`],
  menu: [`${P.menuSite}₾ + ${P.menuSiteMonthly}₾\u00a0თვეში`, `${P.menuSite}\u00a0GEL + ${P.menuSiteMonthly}\u00a0GEL a\u00a0month`],
}

/** Links to the other products, so no page is a dead end. */
export function OtherCards({ now, lang }: { now: PageKey; lang: Lang }) {
  return (
    <nav className="more-sec" aria-label={lang === 'en' ? 'Our other cards' : 'სხვა ბარათები'}>
      <div className="wrap">
        <h2><T ge="სხვა ბარათებიც გვაქვს" en="Our other cards" /></h2>
        <ul>
          {PAGES.filter((p) => p.key !== now && FROM[p.key]).map((p) => (
            <li key={p.key}>
              <a href={at(lang, p.path)}>
                <b><T ge={p.ge} en={p.en} /></b>
                <span><T ge={FROM[p.key]![0]} en={FROM[p.key]![1]} /></span>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

const GUIDES: { key: PageKey; ge: string; en: string; pGe: string; pEn: string }[] = [
  { key: 'qr', ge: 'QR კოდის დამზადება, უფასოდ', en: 'Free QR code maker', pGe: 'ჩასვი ბმული და ჩამოტვირთე', pEn: 'Paste a link and download it' },
  { key: 'maps', ge: 'ბიზნესის დამატება გუგლში', en: 'Add your business to Google Maps', pGe: 'ნაბიჯ-ნაბიჯ, უფასოა', pEn: 'Step by step, it is free' },
  { key: 'pos', ge: 'პოს ტერმინალი თუ გადახდის ბარათი?', en: 'POS terminal or payment card?', pGe: 'ბანკების ფასები და საკომისიო', pEn: 'What the banks charge' },
]

/** The pages that help before anyone buys. */
export function Guides({ now, lang }: { now?: PageKey; lang: Lang }) {
  return (
    <nav className="more-sec guides" aria-label={lang === 'en' ? 'Useful pages' : 'გამოსადეგი გვერდები'}>
      <div className="wrap">
        <h2><T ge="გამოგადგება" en="Useful for your business" /></h2>
        <ul>
          {GUIDES.filter((g) => g.key !== now).map((g) => (
            <li key={g.key}>
              <a href={at(lang, page(g.key).path)}>
                <b><T ge={g.ge} en={g.en} /></b><span><T ge={g.pGe} en={g.pEn} /></span><Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

const NEXT = [
  { ge: 'დაგირეკავთ სამუშაო საათებში.', en: 'We call you during working hours.' },
  { ge: 'ერთად ვირჩევთ ბარათს და გეტყვით ზუსტ თანხას მიტანის ჩათვლით.', en: 'We pick the card together and tell you the exact total with delivery.' },
  { ge: 'დიზაინს დაბეჭდვამდე გაჩვენებთ.', en: 'We show you the design before printing.' },
]

/** WhatsApp, phone, e-mail and the form: the end of every page. */
export function OrderSection({ lang, from, href, title }: { lang: Lang; from: PageKey; href?: string; title?: Bi }) {
  return (
    <section className="order-sec" id="order">
      <div className="wrap order-grid">
        <div className="order-info">
          <h2 data-rise>
            {title ? <T {...title} /> : <T ge="შეუკვეთე ან გვკითხე" en="Order or ask us" />}
          </h2>
          <p data-rise>
            <T ge="მოგვწერე WhatsApp-ზე, დაგვირეკე ან დატოვე ნომერი და სამუშაო საათებში თვითონ დაგირეკავთ."
              en="Message us on WhatsApp, call us, or leave your number and we will call you during working hours." />
          </p>
          <a className="btn btn-wa" href={href ?? hello(lang)} target="_blank" rel="noopener">
            <WhatsAppIcon /><T ge="მოგვწერე WhatsApp-ზე" en="Message us on WhatsApp" />
          </a>
          <div className="contacts" data-rise>
            <a href={`tel:${PHONE}`}><span>+995 592 10 54 19</span><span className="lab"><T ge="დარეკე" en="Call" /><Arrow /></span></a>
            <a href={`mailto:${EMAIL}`}><span>{EMAIL}</span><span className="lab"><T ge="მოგვწერე" en="Email" /><Arrow /></span></a>
          </div>
          <ol className="next-steps" data-stagger>
            {NEXT.map((n, i) => (
              <li key={n.en} style={{ '--i': i } as CSS}><b>{i + 1}</b><T ge={n.ge} en={n.en} /></li>
            ))}
          </ol>
        </div>
        <div className="order-form-col"><OrderForm from={from} /></div>
      </div>
    </section>
  )
}
