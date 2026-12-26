'use client'

import { useMemo, useState } from 'react'
import { cleanIban, groupIban, ibanOk } from '@/lib/iban'

/** Internal tool: type the owner's name and IBAN(s), get the link to write on the NFC card. */
export default function PayBuilder() {
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [raw, setRaw] = useState(['', ''])
  const [copied, setCopied] = useState(false)

  const ibans = raw.map(cleanIban).filter(Boolean)
  const bad = ibans.filter((i) => !ibanOk(i))
  const link = useMemo(() => {
    if (!ibans.length) return ''
    const p = new URLSearchParams()
    if (name.trim()) p.set('n', name.trim())
    if (note.trim()) p.set('m', note.trim())
    ibans.forEach((i) => p.append('a', i))
    return `https://qrebi.ge/pay?${p.toString()}`
  }, [name, note, ibans.join()])

  return (
    <main className="pay pay-build">
      <p className="pay-kick">QRebi · შიდა ხელსაწყო</p>
      <h1 className="pay-name">NFC გადარიცხვის ბმული</h1>
      <label>სახელი / ობიექტი<input value={name} onChange={(e) => setName(e.target.value)} placeholder="გიორგი მ. · ტაქსი" /></label>
      <label>შენიშვნა (არასავალდებულო)<input value={note} onChange={(e) => setNote(e.target.value)} placeholder="მადლობა!" /></label>
      {raw.map((v, i) => (
        <label key={i}>ანგარიშის ნომერი (IBAN) {i + 1}
          <input value={v} onChange={(e) => setRaw(raw.map((x, j) => (j === i ? e.target.value : x)))} placeholder="GE00 BG00 0000 0000 0000 00" />
          {v && <small className={ibanOk(v) ? 'ok' : 'no'}>{ibanOk(v) ? '✓ ' + groupIban(v) : 'IBAN არასწორია (22 სიმბოლო, GE-ით იწყება)'}</small>}
        </label>
      ))}
      {link && (
        <div className="pay-out">
          <p className="pay-bank">ჩაწერე ეს ბმული NFC ბარათზე:</p>
          <textarea readOnly value={link} rows={4} />
          <button type="button" className="pay-copy" disabled={!!bad.length}
            onClick={async () => { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000) }}>
            {copied ? 'დაკოპირდა ✓' : 'დააკოპირე ბმული'}
          </button>
          <a className="pay-open" href={link} target="_blank" rel="noopener">გახსენი და შეამოწმე</a>
        </div>
      )}
    </main>
  )
}
