'use client'

import qrcode from 'qrcode-generator'
import { useEffect, useMemo, useRef, useState } from 'react'
import { T, useLang } from './T'
import { wa } from '@/lib/contact'
import { PRICES as P } from '@/lib/prices'

/* dark enough to scan on white, every one of them */
const INKS = [
  { v: '#0A071C', ge: 'შავი', en: 'black' },
  { v: '#3F1C92', ge: 'იისფერი', en: 'violet' },
  { v: '#14558E', ge: 'ლურჯი', en: 'blue' },
  { v: '#0F5A43', ge: 'მწვანე', en: 'green' },
  { v: '#8E1B2C', ge: 'წითელი', en: 'red' },
]
const QUIET = 4 // the empty border a scanner needs, in modules
const PNG = 1200

/** "qrebi.ge" becomes a link a phone will open; anything else stays as typed. */
function normal(s: string) {
  const t = s.trim()
  return /^[^\s/:@]+\.[a-zა-ჰ]{2,}([/?#]\S*)?$/i.test(t) ? `https://${t}` : t
}

function build(text: string) {
  try {
    const q = qrcode(0, 'M')
    // UTF-8, so a Georgian address or text survives
    const bytes = new TextEncoder().encode(text)
    q.addData(Array.from(bytes, (b) => String.fromCharCode(b)).join(''), 'Byte')
    q.make()
    const n = q.getModuleCount()
    let d = ''
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        if (!q.isDark(y, x)) continue
        let w = 1
        while (x + w < n && q.isDark(y, x + w)) w++
        d += `M${x + QUIET} ${y + QUIET}h${w}v1h-${w}z`
        x += w - 1
      }
    return { d, size: n + QUIET * 2 }
  } catch {
    return null // longer than a QR code can hold
  }
}

/** Free QR code maker. Everything happens in the visitor's browser: the link
 *  is not sent to us and the code has no middleman, so it never expires. */
export default function QrMaker() {
  const en = useLang() === 'en'
  const [raw, setRaw] = useState('')
  const [ink, setInk] = useState(0)
  // a link typed before the scripts were ready is still the visitor's link
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const url = box.current?.querySelector<HTMLInputElement>('.maker-in input')?.value
    if (url) setRaw(url)
    const i = Array.from(box.current?.querySelectorAll<HTMLInputElement>('[name=qr-ink]') ?? []).findIndex((x) => x.checked)
    if (i > 0) setInk(i)
  }, [])
  const text = normal(raw)
  const code = useMemo(() => build(text || 'https://qrebi.ge'), [text])
  const ready = !!text && !!code

  const svg = code
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${code.size} ${code.size}" width="${PNG}" height="${PNG}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path fill="${INKS[ink].v}" d="${code.d}"/></svg>`
    : ''

  function save(blob: Blob, name: string) {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
  }

  function png() {
    if (!code) return
    const px = Math.max(4, Math.round(PNG / code.size)) // whole pixels keep the edges sharp
    const c = document.createElement('canvas')
    c.width = c.height = px * code.size
    const g = c.getContext('2d')!
    g.fillStyle = '#fff'
    g.fillRect(0, 0, c.width, c.height)
    g.scale(px, px)
    g.fillStyle = INKS[ink].v
    g.fill(new Path2D(code.d))
    c.toBlob((b) => b && save(b, 'qr-code.png'), 'image/png')
  }

  return (
    <div className="maker" ref={box}>
      <div className="maker-code" data-ready={ready || undefined}>
        {code && (
          <svg viewBox={`0 0 ${code.size} ${code.size}`} shapeRendering="crispEdges" role="img"
            aria-label={ready ? (en ? 'Your QR code' : 'შენი QR კოდი') : (en ? 'Sample QR code' : 'QR კოდის ნიმუში')}>
            <rect width="100%" height="100%" fill="#fff" /><path d={code.d} fill={INKS[ink].v} />
          </svg>
        )}
        {!ready && <span>{code ? <T ge="ნიმუში" en="Sample" /> : <T ge="ტექსტი ძალიან გრძელია" en="The text is too long" />}</span>}
      </div>
      <div className="maker-form">
        <label className="maker-in">
          <span><T ge="ჩასვი ბმული ან ტექსტი" en="Paste a link or text" /></span>
          <input type="text" inputMode="url" autoComplete="off" autoCapitalize="off" spellCheck={false} value={raw}
            onChange={(e) => setRaw(e.target.value)} placeholder={en ? 'instagram.com/yourname' : 'instagram.com/shenisakheli'} />
        </label>
        <fieldset>
          <legend><T ge="ფერი" en="Colour" /></legend>
          <div className="maker-inks">
            {INKS.map((x, i) => (
              <label key={x.v} className={i === ink ? 'on' : undefined} style={{ background: x.v }}>
                <input type="radio" name="qr-ink" checked={i === ink} onChange={() => setInk(i)} />
                <span className="sr-only"><T ge={x.ge} en={x.en} /></span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="maker-get">
          <button type="button" className="btn btn-gold" disabled={!ready} onClick={png}><T ge="ჩამოტვირთე PNG" en="Download PNG" /></button>
          <button type="button" className="btn btn-line" disabled={!ready} onClick={() => save(new Blob([svg], { type: 'image/svg+xml' }), 'qr-code.svg')}>SVG</button>
        </div>
        <p className="maker-card">
          <T ge={<>გინდა დაბეჭდილი, NFC ჩიპით და შენი ლოგოთი? <a className="link" target="_blank" rel="noopener"
            href={wa(`გამარჯობა! მინდა ბარათი (${P.customDesign}₾) ამ ბმულით: ${text || '(ბმულს გამოგიგზავნით)'}`)}>შეუკვეთე ბარათი, {P.customDesign}₾</a></>}
            en={<>Want it printed, with an NFC chip and your logo? <a className="link" target="_blank" rel="noopener"
              href={wa(`Hello! I want a card (${P.customDesign} GEL) with this link: ${text || '(I will send the link)'}`)}>Order a card, {P.customDesign}&nbsp;GEL</a></>} />
        </p>
      </div>
    </div>
  )
}
