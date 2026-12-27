import { WhatsAppIcon } from '@/components/shared'
import { hello } from '@/lib/contact'
import { PAGES } from '@/lib/pages'

export const metadata = { title: 'გვერდი ვერ მოიძებნა', robots: { index: false } }

export default function NotFound() {
  return (
    <main className="qm lost">
      <div className="wrap">
        <h1>ეს გვერდი ვერ მოიძებნა</h1>
        <p className="lede">აირჩიე, რა გჭირდება, ან მოგვწერე WhatsApp-ზე. <span lang="en">This page was not found. Our <a className="link" href="/en">English site is here</a>.</span></p>
        <ul className="jump">
          {PAGES.map((p) => <li key={p.key}><a href={p.path}>{p.ge}</a></li>)}
        </ul>
        <a className="btn btn-gold" href={hello('ka')} target="_blank" rel="noopener"><WhatsAppIcon />მოგვწერე WhatsApp-ზე</a>
      </div>
    </main>
  )
}
