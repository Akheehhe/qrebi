'use client'

import { createContext, useContext } from 'react'

/* Bilingual text. A page is rendered in ONE language, set by its layout:
   Georgian at /, English at /en. Search engines then get a page that is all
   one language instead of two hidden inside each other.
   `both` keeps the older in-place switch, which the /pay screens still use:
   they are opened from printed cards and their address must not change. */
export type Lang = 'ka' | 'en'
type Mode = Lang | 'both'

const Ctx = createContext<Mode>('ka')

export function LangProvider({ lang, children }: { lang: Mode; children: React.ReactNode }) {
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>
}

export const useMode = () => useContext(Ctx)
export const useLang = (): Lang => (useContext(Ctx) === 'en' ? 'en' : 'ka')

/* Keeps together what a line break would tear: "Google-ზე", "Wi-Fi", "35 GEL",
   "2 000₾" and the phone number. Invisible characters, same words. */
const tidy = (x: React.ReactNode) => typeof x !== 'string' ? x : x
  .replace(/-(?=[ა-ჰ])/g, '-\u2060')
  .replace(/Wi-Fi/g, 'Wi-\u2060Fi')
  .replace(/(\d) (GEL|cm|სმ)/g, '$1\u00a0$2')
  .replace(/(\d) (?=\d{3}₾)/g, '$1\u00a0')
  .replace(/ს\/კ (?=\d)/g, 'ს/\u2060კ\u00a0')
  .replace(/\+995 592 10 54 19/g, (m) => m.replace(/ /g, '\u00a0'))

export function T({ ge, en }: { ge: React.ReactNode; en: React.ReactNode }) {
  const mode = useContext(Ctx)
  if (mode === 'en') return <>{tidy(en)}</>
  if (mode === 'ka') return <>{tidy(ge)}</>
  return (
    <>
      <span className="ge">{ge}</span>
      <span className="en">{en}</span>
    </>
  )
}
