'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Pay, Share, Star, Tap } from './icons'
import { T } from './shared'

/**
 * The hero's picture: one phone that shows, in turn, the screen each kind of
 * card opens. It is the same four jobs as the tiles beside it, so the picture
 * answers "what happens when I tap?" for whichever one the visitor came for.
 * Decorative and illustrative (numbers are placeholders), so it is hidden from
 * assistive tech; the tiles and the sections below carry the real content.
 */
const SCREENS = [
  { key: 'menu', ge: 'მენიუ', en: 'Menu' },
  { key: 'pay', ge: 'გადარიცხვა', en: 'Transfer' },
  { key: 'review', ge: 'შეფასება', en: 'Review' },
  { key: 'social', ge: 'სოცქსელები', en: 'Social' },
]
const HOLD = 3400

export default function HeroDemo() {
  const [i, setI] = useState(0)
  const [taken, setTaken] = useState(false)

  useEffect(() => {
    if (taken) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((v) => (v + 1) % SCREENS.length), HOLD)
    return () => clearInterval(t)
  }, [taken])

  return (
    <div className="demo" aria-hidden="true">
      <div className="demo-stage">
        <span className="demo-card"><Tap /><b>QRebi</b></span>
        <div className="demo-phone">
          <span className="demo-notch" />
          <div className="demo-screen">
            <div className={`ds ${i === 2 ? 'on' : ''}`}>
              <p className="mock-top"><Star /><T ge="Google შეფასება" en="Google review" /></p>
              <p className="mock-name"><T ge="შენი ობიექტის სახელი" en="Your business name" /></p>
              <p className="mock-stars">★★★★★</p>
              <p className="mock-sub"><T ge="როგორ მოგეწონათ ჩვენთან?" en="How was your visit?" /></p>
              <span className="mock-btn"><Star /><T ge="დაწერე შეფასება" en="Write a review" /></span>
            </div>
            <div className={`ds ${i === 1 ? 'on' : ''}`}>
              <p className="mock-top"><Pay /><T ge="გადარიცხვა" en="Transfer" /></p>
              <p className="mock-name"><T ge="გიორგი მ. · ტაქსი" en="Giorgi M. · Taxi" /></p>
              <p className="mock-sub"><T ge="აირჩიე შენი ბანკი" en="Pick your bank" /></p>
              <ul className="mock-banks">
                <li><b>TBC</b><span>GE00 TB 0000 0000 00</span><i>›</i></li>
                <li><b>BOG</b><span>GE00 BG 0000 0000 00</span><i>›</i></li>
                <li><b>Liberty</b><span>GE00 LB 0000 0000 00</span><i>›</i></li>
              </ul>
            </div>
            <div className={`ds ds-menu ${i === 0 ? 'on' : ''}`}>
              <Image src="/img/chito-menu-home.webp" alt="" width={760} height={1520} sizes="260px" />
            </div>
            <div className={`ds ${i === 3 ? 'on' : ''}`}>
              <p className="mock-top"><Share /><T ge="გამომიწერე" en="Follow me" /></p>
              <p className="mock-name"><T ge="შენი სახელი ან ბრენდი" en="Your name or brand" /></p>
              <ul className="mock-links">
                <li><b>Instagram</b><span>@yourname</span></li>
                <li><b>Facebook</b><span>/yourname</span></li>
                <li><b>TikTok</b><span>@yourname</span></li>
                <li><b><T ge="ვებგვერდი" en="Website" /></b><span>yourname.ge</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <ul className="demo-tabs">
        {SCREENS.map((s, n) => (
          <li key={s.key}>
            <button
              type="button"
              className={n === i ? 'on' : undefined}
              onClick={() => { setTaken(true); setI(n) }}
              tabIndex={-1}
            >
              <T ge={s.ge} en={s.en} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
