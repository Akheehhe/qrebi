'use client'

import { useEffect } from 'react'

/**
 * Progressive enhancement only — every effect here decorates markup that is
 * already readable without JS:
 *   · header turns solid once the hero is behind it
 *   · the mobile order bar slides in after the hero
 *   · headings clip-reveal, real lists stagger, single blocks rise
 * The hero's own entrance is pure CSS (see globals.css) so it can never
 * ship blank if this never runs.
 */
export default function SiteRuntime() {
  useEffect(() => {
    document.documentElement.classList.add('js')

    const header = document.querySelector('header')
    const hero = document.querySelector('.hero')
    const bar = document.querySelector('.cta-bar')
    const observers: IntersectionObserver[] = []
    const cleanups: (() => void)[] = []

    if (hero && 'IntersectionObserver' in window) {
      if (header) {
        const io = new IntersectionObserver(
          ([e]) => header.classList.toggle('solid', !e.isIntersecting),
          { rootMargin: '-70px 0px 0px 0px', threshold: 0 },
        )
        io.observe(hero)
        observers.push(io)
      }
      if (bar) {
        let pastHero = false
        let atForm = false
        let reading = false
        const paintAll = () =>
          bar.classList.toggle('show', pastHero && !atForm && !reading)

        const io = new IntersectionObserver(
          ([e]) => { pastHero = !e.isIntersecting; paintAll() },
          { threshold: 0.15 },
        )
        io.observe(hero)
        observers.push(io)

        let lastY = window.scrollY
        let tick = false
        const onScroll = () => {
          if (tick) return
          tick = true
          requestAnimationFrame(() => {
            tick = false
            const y = window.scrollY
            if (Math.abs(y - lastY) > 8) {
              reading = y > lastY
              lastY = y
              paintAll()
            }
          })
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        cleanups.push(() => window.removeEventListener('scroll', onScroll))

        // once the contact section is on screen the bar is only in the way:
        // it points at a form the visitor is already looking at, and it sits
        // on top of the last field while they fill it in
        const order = document.getElementById('order')
        if (order) {
          const io2 = new IntersectionObserver(
            ([e]) => { atForm = e.isIntersecting; paintAll() },
            { threshold: 0 },
          )
          io2.observe(order)
          observers.push(io2)
        }
      }
    } else {
      // no hero on this page: the header has nothing to be transparent over
      header?.classList.add('solid')
      bar?.classList.add('show')
    }

    // scroll spy — the nav marks the section you are actually looking at
    const spies = Array.from(document.querySelectorAll<HTMLElement>('[data-spy]'))
    if (spies.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            const link = spies.find((s) => s.dataset.spy === en.target.id)
            link?.classList.toggle('active', en.isIntersecting)
          }),
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
      )
      spies.forEach((s) => {
        const section = document.getElementById(s.dataset.spy ?? '')
        if (section) io.observe(section)
      })
      observers.push(io)
    }

    const reveals = Array.from(
      document.querySelectorAll('[data-rise],[data-clip],[data-stagger]'),
    )
    let timer: ReturnType<typeof setTimeout> | undefined
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('seen')
              io.unobserve(en.target)
            }
          }),
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )
      reveals.forEach((el) => io.observe(el))
      observers.push(io)
      // belt and braces: whatever the observer missed is shown anyway
      timer = setTimeout(() => reveals.forEach((el) => el.classList.add('seen')), 2500)
    } else {
      reveals.forEach((el) => el.classList.add('seen'))
    }

    return () => {
      observers.forEach((io) => io.disconnect())
      cleanups.forEach((f) => f())
      if (timer) clearTimeout(timer)
      document.documentElement.classList.remove('js')
    }
  }, [])

  return null
}
