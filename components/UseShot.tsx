'use client'

import { USES, useUseIndex } from './platform'

/**
 * The hero's picture, tied to the same rotation as the headline: when the
 * sentence says "the menu", the card in the artwork says TAP FOR OUR MENU.
 *
 * Two layers, on purpose. Generating four complete scenes gave four slightly
 * different sets — the giant letters, the bokeh and the light all shifted a
 * little between them, and a crossfade turned that drift into a swim. So the
 * purple stage is one still image behind (a CSS background on the figure), and
 * only the props cross over it: four transparent plates carrying the card, the
 * phone and the gold objects. The ground never moves.
 *
 * Decorative: the headline already says which one is up, so four near-identical
 * alt texts would only add noise for a screen reader.
 *
 * Every plate is lazy, including the first. The frame is display:none below
 * 900px, so an eager one would cost phones a download they can never see; on a
 * desktop it is inside the viewport at load and fetches immediately anyway.
 */
export default function UseShot() {
  const active = useUseIndex()

  return (
    <figure className="hero-shot" aria-hidden="true">
      {USES.map((u, i) => (
        <img
          key={u.slug}
          src={`/img/use-${u.slug}.webp`}
          alt=""
          width={1024}
          height={1024}
          className={i === active ? 'on' : undefined}
          loading="lazy"
          decoding="async"
        />
      ))}
    </figure>
  )
}
