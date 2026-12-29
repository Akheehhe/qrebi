'use client'

import { useState } from 'react'
import { WhatsAppIcon } from './shared'
import { Check } from './icons'
import { T, useLang } from './T'
import { hello, wa } from '@/lib/contact'
import { at } from '@/lib/lang'
import { CARD_PRICES, DELIVERY, SERVICE_PRICES } from '@/lib/prices'

const ROWS = [...CARD_PRICES, ...SERVICE_PRICES]
const CARDS = CARD_PRICES.length
const MAX = 99
const PLACES = [
  { ge: 'თბილისში', en: 'in Tbilisi', labelGe: 'თბილისი', labelEn: 'Tbilisi', n: DELIVERY.tbilisi },
  { ge: 'რეგიონში', en: 'outside Tbilisi', labelGe: 'რეგიონი', labelEn: 'Elsewhere in Georgia', n: DELIVERY.regions },
]

/** The price list as an order sheet: set how many of each, the total adds up
 *  with delivery and WhatsApp opens with the order written out. Without JavaScript it is
 *  still a complete price list. */
export default function PriceSheet() {
  const lang = useLang()
  const en = lang === 'en'
  const [n, setN] = useState<number[]>(() => ROWS.map(() => 0))
  const [to, setTo] = useState(0)
  const set = (i: number, v: number) => setN((old) => old.map((x, k) => (k === i ? Math.max(0, Math.min(MAX, v)) : x)))

  const picked = ROWS.map((r, i) => ({ r, q: n[i] })).filter((x) => x.q > 0)
  const monthly = picked.reduce((s, x) => s + x.q * (x.r.monthly ?? 0), 0)
  const cards = n.slice(0, CARDS).reduce((a, b) => a + b, 0)
  // only cards travel: a menu website or a photo session has nothing to deliver
  const place = PLACES[to]
  const total = picked.reduce((s, x) => s + x.q * x.r.n, 0) + (cards ? place.n : 0)

  const sum = en ? `${total} GEL${monthly ? ` + ${monthly} GEL a month` : ''}` : `${total}₾${monthly ? ` + ${monthly}₾ თვეში` : ''}`
  // the customer is the one writing: "your logo" on the page is "my logo" in the message
  const mine = (s: string) => s.replace('შენი ლოგოთი', 'ჩემი ლოგოთი').replace('your logo', 'my logo')
  const lines = picked.map((x) => `${x.q} × ${mine(en ? x.r.en : x.r.ge)}, ${(en ? x.r.amtEn : x.r.amtGe).replaceAll('\u00a0', ' ')}`).join('\n')
  const href = !picked.length ? hello(lang)
    : wa(en ? `Hello! I want to order:\n${lines}\nTotal on the site: ${sum}${cards ? `, with delivery ${place.en} (${place.n} GEL)` : ''}.` : `გამარჯობა! მინდა შევუკვეთო:\n${lines}\nჯამი საიტზე: ${sum}${cards ? `, მიტანით ${place.ge} (${place.n}₾)` : ''}.`)

  const row = (i: number) => {
    const r = ROWS[i]
    const name = en ? r.en : r.ge
    return (
      <li key={r.en} className={`rate${n[i] ? ' on' : ''}`} style={{ '--i': i } as React.CSSProperties}>
        <span className="qty">
          {r.href ? <a href={at(lang, r.href)}><T ge={r.ge} en={r.en} /></a> : <T ge={r.ge} en={r.en} />}
        </span>
        <span className="dots" aria-hidden="true" />
        <span className="amt">
          <T ge={`${r.n}₾`} en={<>{r.n}<i>{'\u00a0'}GEL</i></>} />
          {r.monthly ? <em><T ge={`+ ${r.monthly}₾ თვეში`} en={`+ ${r.monthly} GEL a month`} /></em> : null}
        </span>
        {i < CARDS ? (
          <span className="qty-n" role="group" aria-label={en ? `Quantity: ${name}` : `რაოდენობა: ${name}`}>
            <button type="button" onClick={() => set(i, n[i] - 1)} disabled={!n[i]} aria-label={en ? 'One less' : 'ერთით ნაკლები'}>−</button>
            <output aria-live="polite">{n[i]}</output>
            <button type="button" onClick={() => set(i, n[i] + 1)} aria-label={en ? 'One more' : 'ერთით მეტი'}>+</button>
          </span>
        ) : (
          <button type="button" className="want" aria-pressed={!!n[i]} aria-label={`${n[i] ? (en ? 'Added' : 'არჩეულია') : (en ? 'I want it' : 'მინდა')}: ${name}`} onClick={() => set(i, n[i] ? 0 : 1)}>
            {n[i] ? <><Check /><T ge="არჩეულია" en="Added" /></> : <T ge="მინდა" en="I want it" />}
          </button>
        )}
      </li>
    )
  }

  return (
    <div className="sheet">
      <ul className="rates" data-draw>{CARD_PRICES.map((_, i) => row(i))}</ul>
      <h3 className="rates-h"><T ge="რესტორნისთვის" en="For restaurants" /></h3>
      <ul className="rates" data-draw>{SERVICE_PRICES.map((_, i) => row(CARDS + i))}</ul>
      <div className="ship" role="group" aria-labelledby="ship-h">
        <h3 id="ship-h"><T ge="სად მოგიტანოთ ბარათი?" en="Where should we deliver?" /></h3>
        <div>
          {PLACES.map((x, i) => (
            <button key={x.en} type="button" aria-pressed={i === to} onClick={() => setTo(i)}>
              {i === to && <Check />}<T ge={x.labelGe} en={x.labelEn} /><b><T ge={`${x.n}₾`} en={`${x.n}\u00a0GEL`} /></b>
            </button>
          ))}
        </div>
      </div>
      <div className={`sheet-sum${picked.length ? ' on' : ''}`}>
        <p aria-live="polite">
          {picked.length ? (
            <>
              <b key={sum}>{sum}</b>
              {cards > 0 && (
                <small>
                  <T ge={`${cards} ბარათი, მიტანა ${place.ge} ${place.n}₾ შედის`} en={`${cards} ${cards === 1 ? 'card' : 'cards'}, delivery ${place.en} included`} />
                </small>
              )}
            </>
          ) : (
            <small><T ge="აირჩიე რაოდენობა და ჯამი აქ გამოჩნდება" en="Set how many and the total appears here" /></small>
          )}
        </p>
        <a className="btn btn-ink-solid" href={href} target="_blank" rel="noopener">
          <WhatsAppIcon /><T ge="შეუკვეთე" en="Order" /><span className="sr-only">WhatsApp</span>
        </a>
      </div>
    </div>
  )
}
