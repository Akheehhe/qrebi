'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { T } from '@/components/shared'
import { Arrow, Bread, Cup, Flower, Fork, Scissors, Sparkle } from '@/components/icons'

const PLACES = [
  { src: '/img/places/cafe.jpg', ge: 'კაფე', en: 'Café', pos: '0% 50%', Icon: Cup },
  { src: '/img/places/restaurant.jpg', ge: 'რესტორანი', en: 'Restaurant', pos: '68% 50%', Icon: Fork },
  { src: '/img/places/barbershop.jpg', ge: 'ბარბერშოპი', en: 'Barbershop', pos: '0% 50%', Icon: Scissors },
  { src: '/img/places/salon.jpg', ge: 'სილამაზის სალონი', en: 'Beauty salon', pos: '54% 50%', Icon: Sparkle },
  { src: '/img/places/bakery.jpg', ge: 'საცხობი', en: 'Bakery', pos: '10% 50%', Icon: Bread },
  { src: '/img/places/flowershop.jpg', ge: 'ყვავილების მაღაზია', en: 'Flower shop', pos: '80% 50%', Icon: Flower },
]

const GAP = 10 // must match --gap in globals.css
const AUTOPLAY_MS = 3400
const RESUME_MS = 5000

/** The places shelf as an endless carousel: the six places are laid down
 *  twice, and once the scroll passes the end of the first set the position is
 *  moved back by exactly one set. The card under the cursor does not move, so
 *  the seam is invisible and the shelf never hits a wall or snaps to 0.
 *
 *  Drifts card by card on its own, and hands over to the visitor the moment
 *  they touch, scroll, or use the arrows. */
export default function Gallery() {
  const track = useRef<HTMLDivElement>(null)
  const hovering = useRef(false)
  const restUntil = useRef(0)
  const hold = useRef(0)

  /** width of one full set of places, i.e. half the duplicated track */
  function setWidth() {
    const el = track.current
    return el ? el.scrollWidth / 2 : 0
  }

  /** Pull the position back into the first set. Assigning scrollLeft is
   *  instant, and because the shift is exactly one set long the pixels under
   *  the viewport are identical before and after.
   *
   *  Stepping backwards from the start deliberately parks on the threshold
   *  for a moment, so it holds this off until that animation has landed. */
  function normalise() {
    const el = track.current
    if (!el || Date.now() < hold.current) return
    const set = setWidth()
    if (set && el.scrollLeft >= set) el.scrollLeft -= set
  }

  function step(dir: 1 | -1) {
    const el = track.current
    if (!el) return
    const card = el.querySelector('figure')
    if (!card) return
    const w = (card as HTMLElement).offsetWidth + GAP
    // going back from the very start: jump forward one whole set first, so
    // there is track behind us to scroll into
    if (dir === -1 && el.scrollLeft < w) {
      hold.current = Date.now() + 900
      el.scrollLeft += setWidth()
    }
    el.scrollTo({ left: el.scrollLeft + dir * w, behavior: 'smooth' })
  }

  /** any manual interaction parks the autoplay for a while */
  function rest() {
    restUntil.current = Date.now() + RESUME_MS
  }

  useEffect(() => {
    const el = track.current
    if (!el) return
    // Wrapping happens on every scroll, not only on the arrows, so a swipe
    // that carries past the seam wraps too. Reduced motion still gets this.
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        normalise()
      })
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = track.current
    if (!el) return
    let inView = false
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    const timer = setInterval(() => {
      if (inView && !hovering.current && Date.now() > restUntil.current && !document.hidden) {
        step(1)
      }
    }, AUTOPLAY_MS)
    return () => {
      io.disconnect()
      clearInterval(timer)
    }
  }, [])

  return (
    <div className="gallery-shell">
      <div
        className="gallery"
        ref={track}
        onPointerDown={rest}
        onWheel={rest}
        onTouchStart={rest}
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
      >
        <div className="gallery-track">
          {[...PLACES, ...PLACES].map((p, i) => (
            <figure key={p.src + i} aria-hidden={i >= PLACES.length || undefined}>
              <Image
                src={p.src}
                alt={`QRebi ბარათი, ${p.ge}`}
                width={900}
                height={672}
                sizes="(max-width:900px) 62vw, 400px"
                style={{ objectPosition: p.pos }}
              />
              <figcaption>
                <p.Icon />
                <T ge={p.ge} en={p.en} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="gal-btn gal-prev"
        aria-label="წინა ფოტო"
        onClick={() => {
          rest()
          step(-1)
        }}
      >
        <Arrow />
      </button>
      <button
        type="button"
        className="gal-btn gal-next"
        aria-label="შემდეგი ფოტო"
        onClick={() => {
          rest()
          step(1)
        }}
      >
        <Arrow />
      </button>
    </div>
  )
}
