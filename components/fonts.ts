import { Montserrat, Noto_Sans_Georgian } from 'next/font/google'

// Self-hosted by next/font: no request leaves the visitor's browser for Google.
// Both are variable fonts, so every weight comes from a single file. The Latin
// half of Noto is preloaded because Google, NFC and QRebi are set in it;
// Montserrat only draws a few digits, so it can arrive later.
const display = Montserrat({ subsets: ['latin'], variable: '--font-display', display: 'swap', preload: false })
const georgian = Noto_Sans_Georgian({ subsets: ['georgian', 'latin'], variable: '--font-georgian', display: 'swap' })

export const fonts = `${display.variable} ${georgian.variable}`
