import JsonLd from './JsonLd'
import { Arrow } from './icons'
import { T } from './shared'
import type { Faq } from '@/lib/faq'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

type Bi = { ge: React.ReactNode; en: React.ReactNode }

/* The skeleton shared by the pages that answer one subject in full: what it is
   and what it costs at the top, then every question with its whole answer.
   It is written for a person first; an AI assistant reads exactly the same. */
export default function AnswerPage(p: {
  path: string
  crumb: { ge: string; en: string }
  icon: React.ReactNode
  h1: Bi
  lede: Bi
  cta: { ge: string; en: string }
  second: { ge: string; en: string; href: string }
  who?: { ge: string; en: string }[]
  visual: React.ReactNode
  faqTitle: Bi
  faq: Faq[]
  /** sections between the top and the questions */
  children?: React.ReactNode
  /** further questions the page shows elsewhere, for the structured data */
  moreFaq?: Faq[]
}) {
  return (
    <>
      <JsonLd data={faqJsonLd([...p.faq, ...(p.moreFaq ?? [])])} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'QRebi', path: '/' }, { name: p.crumb.ge, path: p.path }])} />

      <main className="qm">
        <section className="qm-hero">
          <div className="wrap qm-grid">
            <div>
              <nav className="crumbs" aria-label="breadcrumb">
                <a href="/">QRebi</a><span aria-hidden="true">/</span>
                <span><T {...p.crumb} /></span>
              </nav>
              <p className="kicker">{p.icon}<T {...p.crumb} /></p>
              <h1><T {...p.h1} /></h1>
              <p className="lede"><T {...p.lede} /></p>
              {p.who && (
                <>
                  <p className="who-h"><T ge="ვისთვისაა" en="Who it is for" /></p>
                  <ul className="who">
                    {p.who.map((w) => (
                      <li key={w.en}><T ge={w.ge} en={w.en} /></li>
                    ))}
                  </ul>
                </>
              )}
              <div className="menu-cta">
                <a className="btn btn-gold" href="/#order"><T {...p.cta} /><Arrow /></a>
                <a className="btn btn-line" href={p.second.href}><T ge={p.second.ge} en={p.second.en} /></a>
              </div>
            </div>
            {p.visual}
          </div>
        </section>

        {p.children}

        <section className="faq-sec">
          <div className="wrap">
            <h2 data-rise><T {...p.faqTitle} /></h2>
            <AnswerList items={p.faq} />
            <div className="menu-cta">
              <a className="btn btn-gold" href="/#order"><T ge="დაგვიტოვე ნომერი" en="Leave your number" /><Arrow /></a>
            </div>
          </div>
        </section>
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
