import Image from 'next/image'
import AnswerPage from '@/components/AnswerPage'
import QrMaker from '@/components/QrMaker'
import { T, WhatsAppIcon } from '@/components/shared'
import { wa } from '@/lib/contact'
import { QR_FAQ, QR_STEPS } from '@/lib/guides'
import { at, type Lang } from '@/lib/lang'
import { PRICES as P } from '@/lib/prices'

export default function QrCode({ lang }: { lang: Lang }) {
  const en = lang === 'en'
  const order = wa(en ? `Hello! I want a card with a QR code and NFC (${P.customDesign} GEL).` : `გამარჯობა! მინდა ბარათი QR კოდით და NFC-ით (${P.customDesign}₾).`)
  return (
    <>
      <AnswerPage
        lang={lang}
        page="qr"
        h1={{ ge: <>QR კოდის დამზადება, <mark>უფასოდ.</mark></>, en: <>Make a QR code, <mark>free.</mark></> }}
        lede={{
          ge: 'ჩასვი ბმული, აირჩიე ფერი და ჩამოტვირთე. რეგისტრაცია არ არის და კოდს ვადა არ აქვს.',
          en: 'Paste a link, pick a colour and download it. There is no sign-up and the code never expires.',
        }}
        aside={<QrMaker />}
        order={order}
        faqTitle={{ ge: 'ხშირი კითხვები QR კოდზე', en: 'QR code questions' }}
        faq={QR_FAQ}
        steps={false}
      >
        <section className="guide-sec tint">
          <div className="wrap">
            <h2 data-rise><T ge="როგორ გავაკეთო QR კოდი" en="How to make a QR code" /></h2>
            <ol className="how3" data-stagger>
              {QR_STEPS.map((s, i) => (
                <li key={s.en} style={{ '--i': i } as React.CSSProperties}>
                  <b>{i + 1}</b><h3><T ge={s.ge} en={s.en} /></h3><p><T ge={s.pGe} en={s.pEn} /></p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="sell-sec">
          <div className="wrap sell">
            <Image src="/img/cards/your-logo-card.webp" width={1400} height={1050} sizes="(max-width:900px) 94vw, 560px"
              alt={en ? 'A QRebi card with a QR code and NFC, printed with a business logo, standing on a table' : 'QRebi ბარათი QR კოდით და NFC-ით, ბიზნესის ლოგოთი, მაგიდაზე დგას'} />
            <div>
              <h2 data-rise><T ge={<>იგივე კოდი, <mark>უკვე დაბეჭდილი.</mark></>} en={<>The same code, <mark>already printed.</mark></>} /></h2>
              <p className="sec-lede">
                <T ge="ბარათი შენი ლოგოთი და QR კოდით. შიგნით NFC ჩიპიცაა, ამიტომ კლიენტს კამერის გახსნა არ სჭირდება: ტელეფონს ადებს და შენი გვერდი იხსნება."
                  en="A card with your logo and QR code. There is an NFC chip inside too, so customers do not have to open the camera: they tap a phone and your page opens." />
              </p>
              <p className="page-price"><b><T ge={`${P.customDesign}₾`} en={`${P.customDesign}\u00a0GEL`} /></b><span><T ge="ერთხელ იხდი, თვიური გადასახადი არ არის" en="You pay once, there is no monthly fee" /></span></p>
              <div className="menu-cta">
                <a className="btn btn-gold" href={order} target="_blank" rel="noopener"><WhatsAppIcon /><T ge="შეუკვეთე WhatsApp-ზე" en="Order on WhatsApp" /></a>
                <a className="btn btn-line" href={at(lang, '/prices')}><T ge="ყველა ფასი" en="All prices" /></a>
              </div>
            </div>
          </div>
        </section>
      </AnswerPage>
    </>
  )
}
