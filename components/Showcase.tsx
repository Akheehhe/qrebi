'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Fork, Pay, Share, Spark, Star } from './icons'
import { T, useLang } from './T'
import { at } from '@/lib/lang'
import { PRODUCTS, priceEn, priceGe } from '@/lib/products'

const ICON = { pay: Pay, review: Star, social: Share, menu: Fork, all: Spark }
const HOLD = 3600
const FIRST = 1 // the review card: its price is the one the hero states

/** The hero's picture: every card photographed where it is used, with its
 *  price on it. Shows each one once on its own, then rests; one touch and the
 *  visitor is in charge. The wipe follows the slant printed on the cards. */
export default function Showcase() {
  const lang = useLang()
  const [now, setNow] = useState(FIRST)
  const [was, setWas] = useState(-1)
  const [rest, setRest] = useState(false)
  const [ready, setReady] = useState(false) // the other photos wait for the first one
  const hover = useRef(false)
  const box = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLDivElement>(null)

  function go(n: number) {
    if (n === now) return
    setWas(now)
    setNow(n)
  }

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1800)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (rest || !ready) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => {
      const r = box.current?.getBoundingClientRect()
      if (hover.current || document.hidden || !r || r.bottom < 0 || r.top > innerHeight) return
      const n = (now + 1) % PRODUCTS.length
      if (n === FIRST) setRest(true)
      go(n)
    }, HOLD)
    return () => clearInterval(t)
  })

  // on a phone the tabs are a row that scrolls: the chosen one stays in sight
  useEffect(() => {
    const row = tabs.current
    const b = row?.children[now]
    if (!row || !b) return
    const r = row.getBoundingClientRect()
    const q = b.getBoundingClientRect()
    if (q.left < r.left || q.right > r.right) row.scrollBy({ left: q.left - r.left - 20, behavior: 'smooth' })
  }, [now])

  const p = PRODUCTS[now]
  return (
    <div className={`show${was < 0 ? ' fresh' : ''}`} ref={box} onFocus={() => setRest(true)}
      onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}>
      <a className="show-stage" href={at(lang, p.href)}>
        {PRODUCTS.map((x, n) =>
          n === FIRST || ready ? (
            <span key={x.key} className={`show-shot${n === now ? ' on' : n === was ? ' was' : ''}`}
              aria-hidden={n !== now || undefined}>
              <Image src={x.img} alt={lang === 'en' ? x.altEn : x.altGe} width={1400} height={1050}
                sizes="(max-width:900px) 94vw, 580px" preload={n === FIRST} fetchPriority={n === FIRST ? 'high' : undefined} />
            </span>
          ) : null,
        )}
        <span className="show-tag" key={p.key}>
          <small><T ge={p.ge} en={p.en} /></small>
          <b><T ge={priceGe(p)} en={priceEn(p)} /></b>
        </span>
      </a>
      <div className="show-tabs" ref={tabs} onPointerDown={() => setRest(true)}>
        {PRODUCTS.map((x, n) => {
          const Icon = ICON[x.key]
          return (
            <button key={x.key} type="button" aria-pressed={n === now} className={n === now ? 'on' : undefined}
              onClick={() => { setReady(true); setRest(true); go(n) }}>
              <Icon /><T ge={x.tabGe} en={x.tabEn} />
            </button>
          )
        })}
      </div>
    </div>
  )
}
