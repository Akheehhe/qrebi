'use client'

import { useEffect, useRef, useState } from 'react'
import { EMAIL, T, WhatsAppIcon } from './shared'
import { useLang } from './T'
import { Check, NoFee } from './icons'
import { wa } from '@/lib/contact'
import type { PageKey } from '@/lib/pages'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

/**
 * Two delivery channels race and the first success is enough, so a slow one
 * cannot hold the visitor. If both fail the form keeps what was typed and
 * offers the same message on WhatsApp, so the lead is never lost.
 */
/* what the visitor most likely came for, from the page they are on */
const PICKS: { key: PageKey | 'other'; value: string; ge: string; en: string }[] = [
  { key: 'payment', value: 'გადახდის ბარათი / payment card', ge: 'გადახდის ბარათი', en: 'Payment card' },
  { key: 'review', value: 'შეფასების ბარათი / review card', ge: 'Google შეფასება', en: 'Google reviews' },
  { key: 'social', value: 'სოცქსელები / social card', ge: 'სოცქსელი', en: 'Social media' },
  { key: 'menu', value: 'მენიუ / menu', ge: 'ციფრული მენიუ', en: 'Digital menu' },
  { key: 'other', value: 'სხვა ან ერთზე მეტი / other or several', ge: 'სხვა, ან ერთზე მეტი', en: 'Something else, or several' },
]

export default function OrderForm({ from = 'home' }: { from?: PageKey }) {
  const en = useLang() === 'en'
  const want: PageKey = from === 'pos' ? 'payment' : from === 'maps' ? 'review' : from
  const first = PICKS.some((p) => p.key === want) ? want : 'other'
  const [status, setStatus] = useState<Status>('idle')
  const [retry, setRetry] = useState('')
  const done = useRef<HTMLDivElement>(null)
  useEffect(() => { if (status === 'sent') done.current?.focus() }, [status])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const phone = String(data.get('phone') ?? '')
    const business = String(data.get('business') ?? '')
    const website = String(data.get('website') ?? '') // honeypot
    // Which product they came for. Without it every lead starts with the same
    // guessing question on the phone.
    const picked = String(data.get('interest') ?? '')
    // and the page they wrote from, so it is clear which page brings clients
    const interest = `${picked} · ${window.location.pathname}`

    setStatus('sending')
    // not AbortSignal.timeout: iPhones before iOS 16 do not have it
    const slow = new AbortController()
    const timer = setTimeout(() => slow.abort(), 12000)

    const viaEmail = fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
      method: 'POST',
      signal: slow.signal,
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        _subject: `ახალი შეკვეთა: Qrebi.ge · ${name || phone}`,
        _template: 'table',
        _captcha: 'false',
        _honey: website,
        სახელი: name,
        ბიზნესი: business,
        ტელეფონი: phone,
        აინტერესებს: interest,
      }),
    })
      .then((r) => r.json())
      .then((j) => j?.success === 'true' || j?.success === true)
      .catch(() => false)

    const viaApi = fetch('/api/lead', {
      method: 'POST',
      signal: slow.signal,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name, phone, business, interest, website }),
    })
      .then(async (r) => r.ok && (await r.json())?.ok === true)
      .catch(() => false)

    const need = (p: Promise<boolean>) => p.then((x) => { if (!x) throw new Error('not delivered') })
    const ok = await Promise.any([need(viaEmail), need(viaApi)]).then(() => true, () => false)
    clearTimeout(timer)

    if (!ok) {
      setRetry(wa([en ? 'Hello! I want to order.' : 'გამარჯობა! შეკვეთა მინდა.', name, business, phone, picked].filter(Boolean).join('\n')))
      setStatus('failed')
      return
    }
    setStatus('sent')
  }

  if (status === 'sent') {
    return (
      <div className="success" role="status" tabIndex={-1} ref={done}>
        <span className="tick"><Check /></span>
        <h3 style={{ fontSize: 26 }}>
          <T ge="მიღებულია!" en="Got it!" />
        </h3>
        <p style={{ fontSize: 16, color: 'var(--text)' }}>
          <T
            ge="უახლოეს სამუშაო საათებში დაგირეკავთ."
            en="We will call you during working hours."
          />
        </p>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <form onSubmit={onSubmit} method="post" action="/api/lead">
      <label>
        <span>
          <T ge="სახელი" en="Your name" />
        </span>
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder={en ? 'e.g. Giorgi' : 'მაგ. გიორგი'}
        />
      </label>
      <label>
        <span>
          <T ge="ბიზნესის სახელი (არასავალდებულო)" en="Business name (optional)" />
        </span>
        <input
          type="text"
          name="business"
          autoComplete="organization"
          placeholder={en ? 'e.g. Cafe Vino' : 'მაგ. კაფე ვინო'}
        />
      </label>
      <label>
        <span>
          <T ge="ტელეფონი" en="Phone" />
        </span>
        <input
          type="tel"
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          pattern="(?:[^0-9]*[0-9]){9,15}[^0-9]*"
          onInvalid={(e) => e.currentTarget.setCustomValidity(en ? 'Enter your phone number, e.g. 592 10 54 19' : 'ჩაწერე ტელეფონის ნომერი, მაგ. 592 10 54 19')}
          onInput={(e) => e.currentTarget.setCustomValidity('')}
          placeholder={en ? 'e.g. 592 10 54 19' : 'მაგ. 592 10 54 19'}
        />
      </label>

      {/* radios rather than a select: on a phone a select is a modal, and the
          answer decides the whole first call */}
      <fieldset className="pick">
        <legend><T ge="რა გაინტერესებს?" en="What are you interested in?" /></legend>
        <div>
          {PICKS.map((p) => (
            <label key={p.key} className={p.key === 'other' ? 'pick-wide' : undefined}>
              <input type="radio" name="interest" value={p.value} defaultChecked={p.key === first} />
              <span><T ge={p.ge} en={p.en} /></span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* honeypot — bots fill it, api/lead silently accepts and drops them */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }}
      />

      <div className="form-fail" role="status" aria-live="polite">
        {status === 'failed' && (
          <>
            <p><T ge="ვერ გაიგზავნა. რაც ჩაწერე, ადგილზეა: გამოგვიგზავნე WhatsApp-ით." en="Couldn't send. Your details are still here: send them on WhatsApp." /></p>
            <a className="btn btn-gold" href={retry} target="_blank" rel="noopener">
              <WhatsAppIcon /><T ge="გაგზავნა WhatsApp-ით" en="Send on WhatsApp" />
            </a>
          </>
        )}
      </div>

      <button type="submit" className="btn btn-ink" disabled={sending}>
        {sending ? <T ge="იგზავნება…" en="Sending…" /> : <T ge="დამირეკეთ" en="Call me" />}
      </button>

      <p className="form-foot">
        <NoFee />
        <T
          ge="ფორმა არაფერს გავალდებულებს. ვბეჭდავთ მხოლოდ მას შემდეგ, რაც დიზაინს დაადასტურებ."
          en="Sending the form does not commit you to anything. We print only after you approve the design."
        />
      </p>
    </form>
  )
}
