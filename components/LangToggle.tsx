'use client'

import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useMode } from './T'
import { at } from '@/lib/lang'

/* the pages that exist in both languages; anything else goes to the home page */
const KNOWN = ['/', '/prices', '/payment-card', '/google-review-card', '/social-card', '/qr-menu', '/pos-terminal', '/qr-code', '/google-maps']

/** Goes to the same page in the other language. The /pay screens have one
 *  address for both languages, so there it switches the words in place. */
export default function LangToggle() {
  const mode = useMode()
  const path = usePathname() || '/'
  const [on, setOn] = useState(false)
  const inside = (
    <>
      <span className="seg seg-ge">ქარ</span>
      <span className="navrule" aria-hidden="true" />
      <span className="seg seg-en">ENG</span>
    </>
  )

  if (mode === 'both') {
    return (
      <button id="langToggle" type="button" aria-label="ქართული / English" aria-pressed={on}
        onClick={() => {
          setOn(!on)
          document.body.classList.toggle('lang-en', !on)
          document.documentElement.lang = on ? 'ka' : 'en'
        }}>
        {inside}
      </button>
    )
  }

  const bare = path.replace(/^\/en(?=\/|$)/, '') || '/'
  const other = mode === 'en' ? 'ka' : 'en'
  return (
    <a id="langToggle" href={at(other, KNOWN.includes(bare) ? bare : '/')} hrefLang={other} lang={other}>
      {inside}
      <span className="sr-only">{other === 'en' ? 'This page in English' : 'ეს გვერდი ქართულად'}</span>
    </a>
  )
}
