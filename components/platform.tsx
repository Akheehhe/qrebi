'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

/** What the card opens. The chip was always programmable; the site used to
 *  rotate three review platforms here, which told visitors the product was a
 *  review card. It is not: the review is one destination out of several, and
 *  the same rotation now says so in the headline.
 *
 *  Keep the words short. The slot's width is measured and transitioned, and a
 *  long phrase reflows the headline mid-animation. */
export const USES = [
  { ge: 'მენიუ', en: 'the menu', slug: 'menu' },
  { ge: 'მიმტანი', en: 'the waiter', slug: 'waiter' },
  { ge: 'Wi-Fi', en: 'Wi-Fi', slug: 'wifi' },
  { ge: 'კონტაქტი', en: 'your contact', slug: 'contact' },
]
const HOLD = 3200

type Ctx = { index: number; go: (dir: number) => void; goTo: (i: number) => void; taken: boolean }
const UseCtx = createContext<Ctx>({ index: 0, go: () => {}, goTo: () => {}, taken: false })

export const useUseIndex = () => useContext(UseCtx).index
export const useUseNav = () => useContext(UseCtx)

export function UseRotator({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0)
  // once the visitor steers it themselves, the rotation stops moving under
  // them — advancing on its own after a click is the thing people hate
  const [taken, setTaken] = useState(false)

  useEffect(() => {
    if (taken) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setIndex((v) => (v + 1) % USES.length), HOLD)
    return () => clearInterval(t)
  }, [taken])

  const goTo = useCallback((i: number) => {
    setTaken(true)
    setIndex(((i % USES.length) + USES.length) % USES.length)
  }, [])

  const go = useCallback((dir: number) => {
    setTaken(true)
    setIndex((v) => (v + dir + USES.length) % USES.length)
  }, [])

  return <UseCtx.Provider value={{ index, go, goTo, taken }}>{children}</UseCtx.Provider>
}
