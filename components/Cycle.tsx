'use client'

import { USES, useUseIndex } from './platform'
import { T } from './shared'

/**
 * The slot holds every word at once, stacked, and shows one. That makes it as
 * wide as the longest word from the first frame, so the headline never reflows
 * mid-rotation and never drops an extra line on a narrow phone.
 */
export default function Cycle() {
  const i = useUseIndex()

  return (
    <span className="cycle">
      {/* Every word is laid down, in flow, so the slot is as wide as the
          longest of them from the first paint. Only the active one is visible,
          which is also what a server-rendered or no-JS visitor gets. */}
      <span className="cycle-sizer" aria-hidden="true">
        {USES.map((u) => (
          <span key={u.slug}>
            <T ge={u.ge} en={u.en} />
          </span>
        ))}
      </span>
      <span key={i} className="cycle-word">
        <T ge={USES[i].ge} en={USES[i].en} />
      </span>
    </span>
  )
}
