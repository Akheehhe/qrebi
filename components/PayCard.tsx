'use client'

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { BANKS, cleanIban, groupIban, ibanOk } from '@/lib/iban'

/**
 * What the NFC card opens: the owner's name and account number(s), already
 * filled in, with one button that copies the IBAN. The data lives in the link
 * itself (?n=name&a=IBAN&a=IBAN), so the card needs no account and nothing is
 * stored on a server. We never touch money: the payer sends the transfer from
 * their own bank app.
 */
export default function PayCard() {
  const q = useSearchParams()
  const name = (q.get('n') ?? '').slice(0, 60)
  const note = (q.get('m') ?? '').slice(0, 80)
  const ibans = q.getAll('a').map(cleanIban).filter(Boolean).slice(0, 4)
  const [done, setDone] = useState<string | null>(null)

  async function copy(v: string) {
    try {
      await navigator.clipboard.writeText(v)
      setDone(v)
      setTimeout(() => setDone(null), 2200)
    } catch {
      setDone('err')
    }
  }

  if (!ibans.length) {
    return (
      <main className="pay">
        <p className="pay-h">ბარათი ცარიელია</p>
        <p className="pay-sub">ამ ბარათზე ანგარიშის ნომერი ჯერ არ ჩაწერილა. დაუკავშირდი ბარათის მფლობელს.</p>
      </main>
    )
  }

  return (
    <main className="pay">
      <p className="pay-kick">გადარიცხვა</p>
      <h1 className="pay-name">{name || 'მიმღები'}</h1>
      {note && <p className="pay-sub">{note}</p>}

      <ul className="pay-list">
        {ibans.map((iban) => {
          const code = iban.slice(4, 6)
          const ok = ibanOk(iban)
          return (
            <li key={iban}>
              <p className="pay-bank">{BANKS[code] ?? 'ბანკი'}{!ok && <em> · შეამოწმე ნომერი</em>}</p>
              <p className="pay-iban">{groupIban(iban)}</p>
              <button type="button" className="pay-copy" onClick={() => copy(iban)}>
                {done === iban ? 'დაკოპირდა ✓' : 'დააკოპირე ანგარიშის ნომერი'}
              </button>
            </li>
          )
        })}
      </ul>

      {done === 'err' && <p className="pay-sub">ვერ დაკოპირდა. ხანგრძლივად დააჭირე ნომერს და მონიშნე.</p>}

      <ol className="pay-how">
        <li>დააკოპირე ანგარიშის ნომერი</li>
        <li>გახსენი შენი ბანკის აპი, <b>გადარიცხვა სხვა ბანკში</b> (ან იმავე ბანკში)</li>
        <li>ჩასვი ნომერი, ჩაწერე თანხა და დაადასტურე</li>
      </ol>
      <p className="pay-fine">თანხა პირდაპირ მიმღების ანგარიშზე მიდის შენი ბანკიდან. QRebi გადახდაში არ მონაწილეობს.</p>
    </main>
  )
}
