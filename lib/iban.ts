/** Georgian IBAN: GE + 2 check digits + 2-letter bank code + 16 digits = 22 chars. */
export function cleanIban(s: string) {
  return s.replace(/[^a-z0-9]/gi, '').toUpperCase()
}

/** ISO 13616 mod-97 check, done in chunks so it never needs BigInt. */
export function ibanOk(raw: string) {
  const s = cleanIban(raw)
  if (!/^GE\d{2}[A-Z]{2}\d{16}$/.test(s)) return false
  const r = s.slice(4) + s.slice(0, 4)
  let rem = 0
  for (const ch of r) {
    const v = /[A-Z]/.test(ch) ? String(ch.charCodeAt(0) - 55) : ch
    for (const d of v) rem = (rem * 10 + Number(d)) % 97
  }
  return rem === 1
}

export function groupIban(s: string) {
  return cleanIban(s).replace(/(.{4})/g, '$1 ').trim()
}

export const BANKS: Record<string, string> = {
  BG: 'საქართველოს ბანკი',
  TB: 'თიბისი ბანკი',
  LB: 'ლიბერთი ბანკი',
  CD: 'კრედო ბანკი',
  BS: 'ბაზისბანკი',
  HR: 'ჰალიკ ბანკი',
  TC: 'თიბისი ბანკი',
  PB: 'პაშა ბანკი',
  MI: 'ტერა ბანკი',
  SB: 'საქართველოს ბანკი',
}
