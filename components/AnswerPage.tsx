import Image from 'next/image'
import JsonLd from './JsonLd'
import { Arrow } from './icons'
import { Guides, OrderSection, OtherCards, Steps } from './sections'
import { T, WhatsAppIcon } from './shared'
import type { Faq } from '@/lib/faq'
import { at, type Lang } from '@/lib/lang'
import { page, type PageKey } from '@/lib/pages'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

type Bi = { ge: React.ReactNode; en: React.ReactNode }

/* The skeleton shared by the pages that answer one subject in full: what it is,
   what it looks like and what it costs at the top, then every question with its
   whole answer, then how to order. It is written for a person first; an AI
   assistant reads exactly the same. */
export default function AnswerPage(p: {
  lang: Lang
  page: PageKey
  h1: Bi
  lede: Bi
  /** the figure stamped on the photo, and the words beside the order button */
  price?: { ge: string; en: string }
  priceNote?: Bi
  photo?: { src: string; ge: string; en: string; tagGe?: string; tagEn?: string; plain?: boolean }
  /** a working tool in place of the photo */
  aside?: React.ReactNode
  /** links in place of the order button, on pages that teach rather than sell */
  jump?: { ge: string; en: string; href: string }[]
  /** the WhatsApp chat this page's buttons open */
  order: string
  second?: { ge: string; en: string; href: string }
  who?: { ge: string; en: string }[]
  faqTitle: Bi
  faq: Faq[]
  /** sections between the top and the questions */
  children?: React.ReactNode
  /** further questions the page shows elsewhere, for the structured data */
  moreFaq?: Faq[]
  steps?: boolean
}) {
  const { lang } = p
  const me = page(p.page)
  const second = p.second ?? { ge: 'ყველა ფასი', en: 'All prices', href: at(lang, '/prices') }
  return (
    <>
      <JsonLd data={faqJsonLd([...p.faq, ...(p.moreFaq ?? [])], lang)} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'QRebi', path: '/' }, { name: lang === 'en' ? me.en : me.ge, path: me.path }], lang)} />

      <main className="qm">
        <section className="qm-hero">
          <div className="wrap qm-grid">
            <div>
              <nav className="crumbs" aria-label="breadcrumb">
                <a href={at(lang, '/')}>QRebi</a><span aria-hidden="true">/</span>
                <span aria-current="page"><T ge={me.ge} en={me.en} /></span>
              </nav>
              <h1><T {...p.h1} /></h1>
              <p className="lede"><T {...p.lede} /></p>
              {p.price && p.priceNote && !p.jump && (
                <>
                  <p className="page-price"><b><T {...p.price} /></b><span><T {...p.priceNote} /></span></p>
                  <div className="menu-cta">
                    <a className="btn btn-gold" href={p.order} target="_blank" rel="noopener">
                      <WhatsAppIcon /><T ge="შეუკვეთე WhatsApp-ზე" en="Order on WhatsApp" />
                    </a>
                    <a className="btn btn-line" href={second.href}
                      {...(second.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}><T ge={second.ge} en={second.en} /></a>
                  </div>
                </>
              )}
              {p.jump && (
                <ul className="jump">
                  {p.jump.map((j) => <li key={j.href}><a href={j.href}><T ge={j.ge} en={j.en} /><Arrow /></a></li>)}
                </ul>
              )}
              {p.who && (
                <p className="who-line">
                  <b><T ge="ვისთვის:" en="For:" /></b>{' '}
                  {p.who.map((w) => (lang === 'en' ? w.en : w.ge)).join(', ')}
                </p>
              )}
            </div>
            {p.aside}
            {p.photo && (
              <figure className="page-shot">
                <Image src={p.photo.src} alt={lang === 'en' ? p.photo.en : p.photo.ge} preload fetchPriority="high"
                  width={1400} height={1050} sizes="(max-width:900px) 94vw, 560px" />
                {p.price && !p.photo.plain && (
                  <figcaption className="show-tag">
                    <small><T ge={p.photo.tagGe ?? me.ge} en={p.photo.tagEn ?? me.en} /></small>
                    <b><T {...p.price} /></b>
                  </figcaption>
                )}
              </figure>
            )}
          </div>
        </section>

        {p.children}
        {p.steps !== false && <Steps menu={p.page === 'menu'} />}

        <section className="faq-sec">
          <div className="wrap">
            <h2 data-rise><T {...p.faqTitle} /></h2>
            <AnswerList items={p.faq} />
          </div>
        </section>

        <OtherCards now={p.page} lang={lang} />
        <Guides now={p.page} lang={lang} />
        <OrderSection lang={lang} from={p.page} href={p.order} />
      </main>
    </>
  )
}

export function AnswerList({ items }: { items: Faq[] }) {
  return (
    <ul className="faq" data-stagger>
      {items.map((f, i) => (
        <li key={f.qEn} style={{ '--i': i } as React.CSSProperties}>
          <h3><T ge={f.qGe} en={f.qEn} /></h3>
          <p><T ge={f.aGe} en={f.aEn} /></p>
        </li>
      ))}
    </ul>
  )
}
