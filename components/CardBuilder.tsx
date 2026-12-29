'use client'

import { useEffect, useRef, useState } from 'react'
import { WhatsAppIcon } from './shared'
import { Fork, GoogleG, Pay, Share, Spark, Star, Wifi } from './icons'
import { T, useLang } from './T'
import { wa } from '@/lib/contact'
import { DELIVERY, PRICES } from '@/lib/prices'
import { QR_PATH, QR_SIZE } from '@/lib/qr'

type Kind = 'review' | 'pay' | 'social' | 'menu' | 'all'

const KINDS: { key: Kind; ge: string; en: string; price: number; Icon: (p: { className?: string }) => React.ReactNode }[] = [
  { key: 'review', ge: 'Google შეფასება', en: 'Google review', price: PRICES.customDesign, Icon: Star },
  { key: 'pay', ge: 'გადახდა', en: 'Payment', price: PRICES.payment, Icon: Pay },
  { key: 'social', ge: 'სოცქსელი', en: 'Social', price: PRICES.social, Icon: Share },
  { key: 'menu', ge: 'მენიუ', en: 'Menu', price: PRICES.menuCard, Icon: Fork },
  { key: 'all', ge: 'ყველაფერი ერთად', en: 'All in one', price: PRICES.allInOne, Icon: Spark },
]

/* top, its text, bottom (light, dark), its text, line, NFC disc, NFC sign */
const COLOURS = [
  { key: 'violet', ge: 'იისფერი', en: 'violet', v: ['#F7F0FF', '#0A071C', '#5730BD', '#3F1C92', '#fff', '#F5B301', '#0A071C', '#fff'] },
  { key: 'gold', ge: 'შავი და ოქროსფერი', en: 'black and gold', v: ['#0A071C', '#fff', '#FFC629', '#F0A800', '#0A071C', '#fff', '#0A071C', '#F5B301'] },
  { key: 'green', ge: 'მწვანე', en: 'green', v: ['#F4EFE6', '#12463B', '#1B6656', '#0F3F35', '#fff', '#D9A441', '#F4EFE6', '#12463B'] },
  { key: 'red', ge: 'შავი და წითელი', en: 'black and red', v: ['#1B1716', '#fff', '#CF3B27', '#9A2118', '#fff', '#FF9C7E', '#1B1716', '#fff'] },
  { key: 'blue', ge: 'ლურჯი', en: 'blue', v: ['#0B2C52', '#fff', '#2379BE', '#14558E', '#fff', '#8CD0FF', '#0B2C52', '#fff'] },
  { key: 'rose', ge: 'ვარდისფერი', en: 'pink', v: ['#FBE7EC', '#5B1030', '#C93A70', '#9C1F50', '#fff', '#5B1030', '#fff', '#9C1F50'] },
]
const VARS = ['--ct', '--ctc', '--cb1', '--cb2', '--cbc', '--cl', '--cn', '--cnc']
const MAX = 50

/** Large enough to shout, small enough that the longest word still fits. */
function nameSize(name: string) {
  const longest = Math.max(...name.split(/\s+/).map((w) => w.length))
  return Math.min(14, 116 / Math.max(longest, 1), name.length > 13 ? 11 : 14)
}

/** Build your card: what it opens, whose name, which colours, how many. The
 *  card changes as you type and WhatsApp opens with the order written out.
 *  Nothing is sent or stored until the visitor presses send there. */
export default function CardBuilder() {
  const lang = useLang()
  const [kind, setKind] = useState<Kind>('review')
  const [name, setName] = useState('')
  const [colour, setColour] = useState(0)
  const [n, setN] = useState(1)
  const stage = useRef<HTMLDivElement>(null)

  // The browser may fill the fields before this runs (the Back button, a slow
  // phone): the card and the price then follow what is already chosen.
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const on = (name: string) => Array.from(box.current?.querySelectorAll<HTMLInputElement>(`[name=${name}]`) ?? []).findIndex((x) => x.checked)
    const typed = box.current?.querySelector<HTMLInputElement>('.build-name input')?.value
    if (typed) setName(typed)
    if (on('card-kind') > 0) setKind(KINDS[on('card-kind')].key)
    if (on('card-colour') > 0) setColour(on('card-colour'))
  }, [])

  const k = KINDS.find((x) => x.key === kind)!
  const c = COLOURS[colour]
  const total = n * k.price
  const shown = name.trim() || (lang === 'en' ? 'Your logo' : 'შენი ლოგო')
  const en = lang === 'en'

  const text = en
    ? `Hello! I want this card.\nType: ${k.en}\nName: ${name.trim() || 'I will send my logo'}\nColour: ${c.en}\nQuantity: ${n}\nTotal on the site: ${total} GEL, delivery not included.`
    : `გამარჯობა! ეს ბარათი მინდა.\nბარათი: ${k.ge}\nსახელი: ${name.trim() || 'ლოგოს გამოგიგზავნით'}\nფერი: ${c.ge}\nრაოდენობა: ${n}\nჯამი საიტზე: ${total}₾, მიტანის გარეშე.`

  function tilt(e: React.PointerEvent) {
    const el = stage.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`)
    el.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -9}deg`)
  }

  return (
    <div className="build" ref={box}>
      <div className="build-form">
        <label className="build-name">
          <span><T ge="ბიზნესის სახელი" en="Business name" /></span>
          <input type="text" maxLength={24} value={name} autoComplete="organization"
            onChange={(e) => setName(e.target.value)} placeholder={en ? 'Type it and look at the card' : 'ჩაწერე და შეხედე ბარათს'} />
        </label>

        <fieldset>
          <legend><T ge="რა უნდა გახსნას ბარათმა?" en="What should the card open?" /></legend>
          <div className="build-kinds">
            {KINDS.map((x) => (
              <label key={x.key} className={x.key === kind ? 'on' : undefined}>
                <input type="radio" name="card-kind" checked={x.key === kind} onChange={() => setKind(x.key)} />
                <x.Icon /><span><T ge={x.ge} en={x.en} /></span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend><T ge="ფერი" en="Colour" /></legend>
          <div className="build-colours">
            {COLOURS.map((x, i) => (
              <label key={x.key} className={i === colour ? 'on' : undefined}
                style={{ '--a': x.v[0], '--b': x.v[3], '--l': x.v[5] } as React.CSSProperties}>
                <input type="radio" name="card-colour" checked={i === colour} onChange={() => setColour(i)} />
                <span className="sr-only"><T ge={x.ge} en={x.en} /></span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="build-sum">
          <div className="build-qty" role="group" aria-label={en ? 'Quantity' : 'რაოდენობა'}>
            <button type="button" onClick={() => setN(Math.max(1, n - 1))} disabled={n === 1} aria-label={en ? 'One less' : 'ერთით ნაკლები'}>−</button>
            <output aria-live="polite">{n}</output>
            <button type="button" onClick={() => setN(Math.min(MAX, n + 1))} disabled={n === MAX} aria-label={en ? 'One more' : 'ერთით მეტი'}>+</button>
          </div>
          <p>
            <b key={total}><T ge={`${total}₾`} en={`${total}\u00a0GEL`} /></b>
            <small><T ge={`ერთხელ იხდი. მიტანა ${DELIVERY.tbilisi}₾-დან`} en={`You pay once. Delivery from ${DELIVERY.tbilisi} GEL`} /></small>
          </p>
        </div>

        <a className="btn btn-gold build-go" href={wa(text)} target="_blank" rel="noopener">
          <WhatsAppIcon /><T ge="გამოგვიგზავნე WhatsApp-ზე" en="Send it to us on WhatsApp" />
        </a>
        <p className="build-note">
          <T ge="ეს ნიმუშია. დიზაინს შენი ლოგოთი ჩვენ ვამზადებთ და დაბეჭდვამდე გაჩვენებთ."
            en="This is a sample. We make the design with your logo and show it to you before printing." />
        </p>
      </div>

      <div className="build-stage" ref={stage} onPointerMove={tilt}
        onPointerLeave={() => { stage.current?.style.removeProperty('--ry'); stage.current?.style.removeProperty('--rx') }}>
        <div className="cf-hold" aria-hidden="true">
          <div className="cf-box">
            <div className="cf" key={`${kind}${colour}`}
              style={Object.fromEntries(VARS.map((v, i) => [v, c.v[i]])) as React.CSSProperties}>
              <div className="cf-top">
                <b className={name.trim() ? undefined : 'cf-empty'} style={{ fontSize: `${nameSize(shown)}cqw` }}>{shown}</b>
                {kind === 'review' && <p className="cf-sub"><GoogleG />Google <i>★★★★★</i></p>}
                {kind === 'pay' && <p className="cf-sub"><T ge="გადაიხადე ტელეფონით" en="Pay with your phone" /></p>}
                {kind === 'social' && <p className="cf-sub">Instagram · Facebook · TikTok</p>}
                {kind === 'menu' && <p className="cf-sub"><Fork /><T ge="მენიუ" en="Menu" /></p>}
                {kind === 'all' && <p className="cf-sub cf-four"><Fork /><Wifi /><Share /><GoogleG /></p>}
              </div>
              <span className="cf-line" />
              <div className="cf-bot">
                <div className="cf-row">
                  <span className="cf-qr">
                    <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} shapeRendering="crispEdges"><path d={QR_PATH} fill="#0A071C" /></svg>
                  </span>
                  <span className="cf-nfc">
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round">
                      <circle cx="12.5" cy="24" r="3" fill="currentColor" stroke="none" />
                      <path d="M19.5 17.5a11 11 0 0 1 0 13M26 13a19 19 0 0 1 0 22M32.5 8.5a27 27 0 0 1 0 31" />
                    </svg>
                  </span>
                </div>
                <p className="cf-do"><T ge="მიადე ან დაასკანერე" en="Tap or scan" /></p>
                <p className="cf-by">Powered by <b>Qrebi.ge</b></p>
              </div>
            </div>
          </div>
          <span className="cf-stand" />
        </div>
        <p className="build-live" aria-hidden="true">
          <small><T ge={k.ge} en={k.en} />{n > 1 ? ` × ${n}` : ''}</small>
          <b><T ge={`${total}₾`} en={`${total}\u00a0GEL`} /></b>
        </p>
      </div>
    </div>
  )
}
