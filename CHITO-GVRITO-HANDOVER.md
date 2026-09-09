# ჩიტო გვრიტო · Chito Gvrito — საიტის სრული კოდი და აწყობის ინსტრუქცია

> ეს ერთი ფაილი საკმარისია, რომ საიტი ნულიდან ააწყო ნებისმიერ ჰოსტინგზე —
> Vercel-ის გარეშე. შიგნითაა: მთელი კოდი, სურათების ჩამოტვირთვის გზები და
> გაშვება/დეპლოის ინსტრუქციები.
>
> ცოცხალი ვერსია შედარებისთვის: **https://chitogvrito.vercel.app**

---

## 1. რა არის ეს საიტი

რესტორნის (სიონის 8, ძველი თბილისი) სავიზიტო გვერდი QR-ბარათისთვის:

- **მთავარი გვერდი** (`/chito-gvrito`, საიტის root-იც აქ გადმოდის) — ლოგო, მისამართი და 3 ღილაკი:
  1. **მენიუ** → გარე ლინკი: https://chito-gvrito-menu.vercel.app/
  2. **შეფასება Google-ზე** → Google-ის writereview-ლინკი
  3. **Wi-Fi-ზე დაკავშირება** — iPhone-ზე Apple-ის კონფიგ-პროფილით (ავტომატური), Android-ზე პაროლის კოპირება + Wi-Fi პარამეტრების გახსნა
- **სამარქაფო მენიუ** (`/chito-gvrito/menu`) — სრული 240-კერძიანი მენიუ 12 კატეგორიით, ფოტო-ბანერებით. ღილაკი მასზე არ მიდის, მაგრამ მზადაა — თუ გარე მენიუ-საიტი ოდესმე გაითიშა, `config.ts`-ში ერთი ხაზით გადაირთვება.
- **სამი ენა** — ქართული / ინგლისური / რუსული, გვერდის გადატვირთვის გარეშე.

ტექნოლოგია: **Next.js 16 (App Router) + React 19 + TypeScript**. ბაზა ან გარე სერვისი არ სჭირდება — მთლიანად თვითკმარი აპია.

---

## 2. რა გჭირდება

- **Node.js 20.9+ (რეკომენდებულია 22 LTS)** — https://nodejs.org
- npm (Node-ს მოჰყვება)
- ინტერნეტი პირველი `npm install`-ისა და სურათების ჩამოტვირთვისთვის

---

## 3. სწრაფი სტარტი (5 წუთი)

```bash
mkdir chito-gvrito && cd chito-gvrito
# 1) შექმენი ყველა ფაილი მე-5 სექციიდან (ზუსტი გზებით)
# 2) ჩამოტვირთე სურათები (მე-4 სექცია) — ან უბრალოდ:
node scripts/fetch-assets.mjs
# 3) დააყენე პაკეტები და გაუშვი
npm install
npm run dev
```

გახსენი http://localhost:3000 — root ავტომატურად `/chito-gvrito`-ზე გადავა.

---

## 4. სურათები (ბინარული ფაილები)

Markdown-ში სურათებს ვერ ჩავსვამდი, ამიტომ ორი გზაა — ორივე ერთსა და იმავე ბაიტ-ბაიტ იდენტურ ფაილებს იძლევა:

**გზა ა (რეკომენდებული):** კოდში უკვე დევს `scripts/fetch-assets.mjs` — ერთხელ გაუშვი და ყველაფერს თავად ჩამოიტვირთავს სწორ ადგილებზე (build-ის დროსაც ავტომატურად ეშვება და მხოლოდ ნაკლულ ფაილებს იტვირთავს):

```bash
node scripts/fetch-assets.mjs
```

**გზა ბ (ხელით):** ჩამოტვირთე თითო ფაილი და ჩადე ზუსტად ამ გზაზე:

| ფაილი | ზომა | ლინკი |
|---|---|---|
| `public/chito-gvrito-logo.webp` | 39,350 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito-logo.webp) |
| `public/chito-gvrito-og.png` | 80,741 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito-og.png) |
| `public/chito-gvrito/img/breakfast.webp` | 13,558 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/breakfast.webp) |
| `public/chito-gvrito/img/start.webp` | 16,840 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/start.webp) |
| `public/chito-gvrito/img/georgian.webp` | 13,234 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/georgian.webp) |
| `public/chito-gvrito/img/grill.webp` | 15,074 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/grill.webp) |
| `public/chito-gvrito/img/sea.webp` | 17,284 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/sea.webp) |
| `public/chito-gvrito/img/bakery.webp` | 11,794 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/bakery.webp) |
| `public/chito-gvrito/img/sides.webp` | 11,306 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/sides.webp) |
| `public/chito-gvrito/img/sweet.webp` | 14,086 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/sweet.webp) |
| `public/chito-gvrito/img/wine.webp` | 9,994 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/wine.webp) |
| `public/chito-gvrito/img/bar.webp` | 10,070 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/bar.webp) |
| `public/chito-gvrito/img/spirits.webp` | 8,784 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/spirits.webp) |
| `public/chito-gvrito/img/soft.webp` | 7,868 B | [ჩამოტვირთვა](https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972/public/chito-gvrito/img/soft.webp) |

---

## 5. ფაილების სტრუქტურა

```text
app/(client)/chito-gvrito/LangSwitch.tsx
app/(client)/chito-gvrito/WifiCard.tsx
app/(client)/chito-gvrito/chito.css
app/(client)/chito-gvrito/config.ts
app/(client)/chito-gvrito/layout.tsx
app/(client)/chito-gvrito/menu/menu-data.json
app/(client)/chito-gvrito/menu/page.tsx
app/(client)/chito-gvrito/page.tsx
app/(client)/chito-gvrito/t3.tsx
app/(client)/chito-gvrito/wifi.mobileconfig/route.ts
app/fonts.ts
app/globals.css
next.config.mjs
package.json
public/chito-gvrito-logo.webp
public/chito-gvrito-og.png
public/chito-gvrito/img/bakery.webp
public/chito-gvrito/img/bar.webp
public/chito-gvrito/img/breakfast.webp
public/chito-gvrito/img/georgian.webp
public/chito-gvrito/img/grill.webp
public/chito-gvrito/img/sea.webp
public/chito-gvrito/img/sides.webp
public/chito-gvrito/img/soft.webp
public/chito-gvrito/img/spirits.webp
public/chito-gvrito/img/start.webp
public/chito-gvrito/img/sweet.webp
public/chito-gvrito/img/wine.webp
scripts/fetch-assets.mjs
tsconfig.json
public/chito-gvrito-logo.webp        ← სურათები მე-4 სექციიდან
public/chito-gvrito-og.png
public/chito-gvrito/img/*.webp (12 ფაილი)
```

(`node_modules/` და `.next/` თავად ჩნდება — ხელით არ იქმნება. `package-lock.json` პირველი `npm install`-ისას დაგენერირდება.)

სასურველია `.gitignore`-იც:

```text
node_modules/
.next/
next-env.d.ts
```

---

## 6. სრული კოდი

ქვემოთ ყველა ფაილია სათითაოდ. შექმენი ზუსტად ამ სახელებით და გზებით (ფრჩხილებიანი საქაღალდე `app/(client)/` ასეც უნდა ერქვას — ეს Next.js-ის route group-ია).

### `package.json`

```json
{
  "name": "chito-gvrito",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "node scripts/fetch-assets.mjs && next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.112.3",
    "next": "^16.3.1",
    "react": "^19.2.8",
    "react-dom": "^19.2.8"
  },
  "devDependencies": {
    "@types/node": "26.2.0",
    "@types/react": "19.2.18",
    "typescript": "7.0.2"
  }
}
```

---

### `next.config.mjs`

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // this deployment is the restaurant's own site — the link page IS the homepage
  async redirects() {
    return [{ source: '/', destination: '/chito-gvrito', permanent: false }]
  },
}

export default nextConfig
```

---

### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": [
      "dom",
      "dom.iterable",
      "esnext"
    ],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": [
        "./*"
      ]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": [
    "node_modules",
    "legacy"
  ]
}
```

---

### `scripts/fetch-assets.mjs`

```js
// Pulls everything that is identical to the qrebi repo at a pinned commit —
// sources, styles, menu data, and binary assets — so this deployment's
// payload carries only the files that differ. Skips anything already on
// disk; fails the build loudly if a download comes back wrong.
import { mkdir, writeFile, access } from 'node:fs/promises'
import { dirname } from 'node:path'

const BASE =
  'https://raw.githubusercontent.com/Akheehhe/qrebi/4c8914426761686c0210e8b32c1fb0f06142d972'

const FILES = [
  'tsconfig.json',
  'app/fonts.ts',
  'app/globals.css',
  'app/(client)/chito-gvrito/page.tsx',
  'app/(client)/chito-gvrito/config.ts',
  'app/(client)/chito-gvrito/t3.tsx',
  'app/(client)/chito-gvrito/LangSwitch.tsx',
  'app/(client)/chito-gvrito/WifiCard.tsx',
  'app/(client)/chito-gvrito/chito.css',
  'app/(client)/chito-gvrito/wifi.mobileconfig/route.ts',
  'app/(client)/chito-gvrito/menu/page.tsx',
  'app/(client)/chito-gvrito/menu/menu-data.json',
  'public/chito-gvrito-logo.webp',
  'public/chito-gvrito-og.png',
  ...['breakfast', 'start', 'georgian', 'grill', 'sea', 'bakery',
      'sides', 'sweet', 'wine', 'bar', 'spirits', 'soft']
    .map((id) => `public/chito-gvrito/img/${id}.webp`),
]

for (const file of FILES) {
  try {
    await access(file)
    continue // already present (local checkout)
  } catch {}
  const res = await fetch(`${BASE}/${encodeURI(file)}`)
  if (!res.ok) throw new Error(`fetch failed ${res.status}: ${file}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 100) throw new Error(`suspiciously small: ${file}`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, buf)
  console.log(`fetched ${file} (${buf.length} bytes)`)
}
console.log('assets ready')
```

---

### `app/fonts.ts`

```ts
import { Montserrat, Noto_Sans_Georgian } from 'next/font/google'

// Self-hosted by next/font — no request leaves the user's browser for Google.
// One loader call per family, shared by both root layouts, so the two halves
// of the site never ship the same font twice.
export const display = Montserrat({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
})

export const georgian = Noto_Sans_Georgian({
  subsets: ['georgian'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-georgian',
  display: 'swap',
})
```

---

### `app/globals.css`

```css
/* ═══════════════════════════════════════════════════════════════════════
   QRebi — design system.

   The brief is a printed object: a card that sits on a counter in a Georgian
   café. So the page is built like the poster that ships with it, not like a
   SaaS site — 90° corners everywhere, one drenched brand colour, gold used as
   a struck label rather than a tint, and shadows that are hard offsets with no
   blur. Identity (Cosmic Blue / Ink Violet / Soft Lilac + Montserrat) comes
   from the brandbook and is not up for negotiation; everything here is that
   identity pushed harder.
   ═══════════════════════════════════════════════════════════════════════ */

:root{
  /* brandbook */
  --purple:#3F1C92;        /* Cosmic Blue  */
  --ink:#0A071C;           /* Ink Violet   */
  --lilac:#F7F0FF;         /* Soft Lilac   */
  --paper:#fff;
  /* site extensions, all derived from the three above */
  --purple-deep:#2A115E;
  --purple-lift:#4E26AD;
  --gold:#F5B301;
  --gold-lift:#FFC629;
  --text:#3E3757;          /* body on light   — 9.7:1 on paper */
  --muted:#615478;         /* support on light — 6.4:1 on paper */
  --on-dark:#DCCFF6;       /* body on purple/ink — 8:1+ */
  --on-dark-dim:#B9A6E4;   /* support on purple/ink — 5.6:1+ */
  --line:#E4D8F7;

  /* rhythm — one scale, used everywhere so sections can't drift apart */
  --gut:clamp(20px,4vw,32px);
  --sec:clamp(64px,9vw,124px);   /* section padding, top and bottom */
  --shadow-hard:14px 14px 0 var(--ink);
  --shadow-hard-sm:8px 8px 0 var(--ink);

  --z-bar:60; --z-fab:50; --z-head:70;
  --head:66px;   /* locked on .nav, so the 100svh hero is exact */

  --ease-quart:cubic-bezier(.25,1,.5,1);
  --ease-quint:cubic-bezier(.22,1,.36,1);
  --ease-expo:cubic-bezier(.16,1,.3,1);
}

*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{background:var(--paper);color:var(--ink);-webkit-font-smoothing:antialiased;
  font-family:var(--font-georgian),var(--font-display),system-ui,sans-serif;
  font-size:17px;line-height:1.55;overflow-x:hidden}
img{max-width:100%;height:auto;display:block}
a{color:inherit;text-decoration:none}
ul,ol{list-style:none}
section{scroll-margin-top:calc(var(--head) + 10px)}
.wrap{max-width:1160px;margin-inline:auto;padding-inline:var(--gut)}

/* the ring has to survive every ground it can land on: gold buttons and the
   gold ticker get an ink ring, everything else the gold one. */
:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.btn:focus-visible,.ticker :focus-visible,mark :focus-visible,
.rate.best :focus-visible{outline-color:var(--ink)}
.btn-ink:focus-visible,.btn-ghost:focus-visible{outline-color:var(--gold)}

/* language visibility */
.en{display:none}
body.lang-en .ge{display:none}
body.lang-en .en{display:inline}

/* ── type ──────────────────────────────────────────────────────────────
   One family, four weights, a 1.3 ratio. The contrast is in weight and
   size, never in a second typeface — the brandbook only has one.        */
h1{font-size:clamp(34px,5.6vw,62px);line-height:1.14;font-weight:900;
   letter-spacing:-.034em;text-wrap:balance}
h2{font-size:clamp(29px,4.2vw,52px);line-height:1.2;font-weight:900;
   letter-spacing:-.03em;text-wrap:balance}
h3{font-size:clamp(18px,1.5vw,21px);font-weight:800;letter-spacing:-.012em;line-height:1.3}
p{text-wrap:pretty}

/* THE signature: a struck gold label, printed straight over the words.
   `clone` keeps the block intact when the phrase wraps to a second line. */
/* Painted as a band rather than an inline background: an inline background
   fills the font's reported box (1.36em here), which put a third of an em of
   empty gold above every marked word. The band is sized to the ink instead,
   so it sits on the letters and consecutive marked lines stay tight. */
mark{color:var(--ink);padding-block:0;padding-inline:.18em;
  background:linear-gradient(var(--gold),var(--gold)) no-repeat;
  background-size:100% 1.12em;background-position:0 .24em;
  -webkit-box-decoration-break:clone;box-decoration-break:clone}

/* the rotating platform name in the headline. The slot keeps the line's own
   metrics (height:1lh, aligned to the top of the line box) so swapping words
   never nudges the baseline; only its width moves. */
.cycle{position:relative;display:inline-block;vertical-align:top;height:1lh;
  transition:width .42s var(--ease-quint)}
.cycle-sizer{visibility:hidden}
.cycle-word{position:absolute;inset:0 auto auto 0;white-space:nowrap;
  animation:cycle-in .55s var(--ease-expo) both}
@keyframes cycle-in{
  from{opacity:0;transform:translateY(.24em) rotate(-1.2deg)}
  to{opacity:1;transform:none}
}

.lede{font-size:clamp(16.5px,1.35vw,19.5px);line-height:1.55;font-weight:500;max-width:46ch}
.sec-lede{margin-top:18px;max-width:52ch;font-size:clamp(16px,1.3vw,18.5px);
  line-height:1.55;font-weight:500;color:var(--text)}

/* the one kicker on the page — a mark, not a tracked-caps eyebrow */
.kicker{display:inline-flex;align-items:center;gap:10px;margin-bottom:clamp(16px,2.2vw,24px);
  padding:10px 15px 12px 12px;background:var(--ink);
  font-size:13.5px;font-weight:800;color:#fff;letter-spacing:.005em;line-height:1.1}
.kicker svg{width:13px;height:13px;color:var(--gold);flex:none}

/* ── buttons ─────────────────────────────────────────────────────────── */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;
  padding:17px 26px 19px;font-family:inherit;font-weight:900;font-size:16px;line-height:1.1;
  border:none;cursor:pointer;background:var(--gold);color:var(--ink);
  transition:transform .2s var(--ease-quint),background .2s,box-shadow .2s var(--ease-quint)}
.btn svg{width:18px;height:18px;flex:none;transition:transform .25s var(--ease-quint)}
.btn:hover{background:var(--gold-lift);transform:translateY(-3px)}
.btn:hover svg:last-child{transform:translateX(4px)}
.btn:active{transform:translateY(0) scale(.98);transition-duration:.1s}
.btn-ghost{background:transparent;color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.42)}
.btn-ghost:hover{background:rgba(255,255,255,.14);color:#fff;box-shadow:inset 0 0 0 2px #fff}
.btn-ghost svg:first-child{fill:#25D366;stroke:none}
.btn-gold{background:var(--gold);color:var(--ink)}
.btn-ink{background:var(--purple);color:#fff}
.btn-ink:hover{background:var(--purple-lift)}
.btn-ink:disabled{background:var(--muted);cursor:progress;transform:none}
.btn-ghost:hover svg:last-child{transform:none}

/* ── header ───────────────────────────────────────────────────────────
   Sits in flow over the hero, so at rest it is the hero's own purple;
   once the hero is behind it, it goes to Ink Violet.                    */
/* Transparent while the hero is behind it — the hero is pulled up under the
   header for exactly this — because the banner's colour changes underneath.
   Goes solid Ink Violet once the hero is gone, and on any page without one. */
header{position:sticky;top:0;z-index:var(--z-head);background:transparent;
  transition:background .3s var(--ease-quart)}
header.solid{background:var(--ink);box-shadow:0 1px 0 rgba(255,255,255,.16)}
.nav{display:flex;align-items:center;justify-content:space-between;gap:18px;height:var(--head);
  max-width:1160px;margin-inline:auto;padding:0 var(--gut)}
.logo{display:flex;align-items:center;gap:9px;color:#fff;
  font-family:var(--font-display),sans-serif;font-weight:900;font-size:22px;line-height:1.24}
.logo svg{width:28px;height:28px;flex:none}
.logo .tld{opacity:.5;font-weight:700}
.navlinks{display:flex;align-items:center;gap:22px;font-size:15px;font-weight:700;color:#EDE4FC}

.navlink{position:relative;padding:5px 0;transition:color .2s}
.navlink::after{content:"";position:absolute;inset:auto 0 -2px;height:2px;background:var(--gold);
  transform:scaleX(0);transform-origin:left;transition:transform .3s var(--ease-quart)}
.navlink:hover{color:#fff}
.navlink:hover::after,.navlink.active::after{transform:scaleX(1)}
.navlink.active{color:#fff}

.navphone{display:inline-flex;align-items:center;gap:7px;font-family:var(--font-display),sans-serif;
  font-weight:900;color:#fff;white-space:nowrap;transition:color .2s}
.navphone svg{width:15px;height:15px;fill:var(--gold);flex:none}
.navphone:hover{color:var(--gold)}
.navrule{width:1px;height:20px;background:rgba(255,255,255,.24)}
.navlinks .btn{padding:9px 19px;font-size:14.5px}

#langToggle{display:flex;align-items:center;gap:8px;padding:0;background:none;border:none;
  cursor:pointer;font-family:inherit;font-size:13.5px;font-weight:800;line-height:1.1}
.seg{transition:color .2s}
body:not(.lang-en) .seg-ge,body.lang-en .seg-en{color:#fff}
body:not(.lang-en) .seg-en,body.lang-en .seg-ge{color:var(--on-dark-dim)}
#langToggle:hover .seg{color:#fff}

/* ── hero ─────────────────────────────────────────────────────────────
   Drenched. Type on the left, the product drawn at full size on the
   right, tapped, with the review it produces landing on top of it.     */
.hero{position:relative;display:flex;flex-direction:column;justify-content:center;
  min-height:calc(100svh - var(--head));
  margin-top:calc(var(--head) * -1);padding-top:var(--head);
  background:var(--purple);color:#fff;overflow:hidden;isolation:isolate}
.price-sec::before{content:"";position:absolute;inset:0;z-index:-1;
  pointer-events:none;opacity:.045;
  background-repeat:repeat;background-size:420px 420px;
  background-image:
    radial-gradient(circle at 68px 60px,#fff 0 35px,transparent 36px),
    radial-gradient(circle at 250px 38px,#fff 0 16px,transparent 17px),
    radial-gradient(circle at 360px 146px,#fff 0 44px,transparent 45px),
    radial-gradient(circle at 146px 196px,#fff 0 22px,transparent 23px),
    radial-gradient(circle at 46px 304px,#fff 0 29px,transparent 30px),
    radial-gradient(circle at 244px 334px,#fff 0 50px,transparent 51px),
    radial-gradient(circle at 368px 372px,#fff 0 21px,transparent 22px)}
/* The right column runs to the viewport edge rather than stopping at the
   container, so the card reads as an object laid on the page instead of an
   asset parked in a box. The left column keeps the container's own margin. */
.hero-grid{order:1;flex:1;display:flex;flex-direction:column;justify-content:center;
  padding:clamp(48px,6vw,80px) var(--gut);
  max-width:1160px;margin-inline:auto;width:100%}
.hero-copy{min-width:0;max-width:none}
.hero h1{max-width:9.8em}
.hero .lede,.hero-facts{color:rgba(255,255,255,.92)}
.hero .lede{margin-top:clamp(20px,2.4vw,30px);max-width:44ch}
.hero-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:clamp(28px,3.4vw,38px)}

.hero-facts{order:3;position:relative;display:flex;flex-wrap:wrap;
  padding-inline:max(var(--gut),calc((100vw - 1160px) / 2));
  background:rgba(10,7,28,.55);border-top:1px solid rgba(255,255,255,.24);
  font-size:15px;font-weight:600}
.hero-facts li{display:flex;align-items:center;gap:11px;
  padding:clamp(15px,1.8vw,20px) clamp(20px,2.6vw,34px) clamp(15px,1.8vw,20px) 0}
.hero-facts li+li{padding-left:clamp(20px,2.6vw,34px);
  border-left:1px solid rgba(255,255,255,.2)}
.hero-facts svg{width:17px;height:17px;color:var(--gold);flex:none}
.hero-facts b{font-weight:900;color:#fff}

/* hero entrance — the single orchestrated moment on the page */
.hero-copy>*,.hero-facts{animation:rise .85s var(--ease-expo) both}
.hero-facts{animation-name:fade}
.hero-copy>*:nth-child(1){animation-delay:.02s}
.hero-copy>*:nth-child(2){animation-delay:.09s}
.hero-copy>*:nth-child(3){animation-delay:.17s}
.hero-copy>*:nth-child(4){animation-delay:.25s}
.hero-facts{animation-delay:.36s}
@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes fade{from{opacity:0}to{opacity:1}}

/* ── ticker ───────────────────────────────────────────────────────────
   The offer at speed, in the second brand colour. Gold on ink is the
   loudest pairing the brand owns, so it gets one strip and no more.    */
.ticker{background:var(--gold);color:var(--ink);overflow:hidden;
  border-block:3px solid var(--ink)}
.ticker-track{display:flex;width:max-content;animation:roll 34s linear infinite}
.ticker ul{display:flex;align-items:center}
.ticker li{display:flex;align-items:center;gap:13px;padding:15px 0;font-size:15px;
  font-weight:900;letter-spacing:-.005em;white-space:nowrap}
.ticker li svg{width:11px;height:11px;margin-inline:26px;flex:none;opacity:.55}
@keyframes roll{to{transform:translateX(-50%)}}
.ticker:hover .ticker-track{animation-play-state:paused}

/* ── steps ────────────────────────────────────────────────────────────
   Three solid blocks butted together into one bar, running Soft Lilac →
   Cosmic Blue → gold. The colour progression carries the sequence, so the
   numbers are a label rather than the whole idea, and nothing here needs
   an illustration to explain it.                                        */
.steps-sec{padding-block:var(--sec)}
.steps{margin-top:clamp(34px,4.4vw,52px);display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));gap:0}
.step{display:flex;flex-direction:column;align-items:flex-start;
  min-height:clamp(300px,30vw,400px);
  padding:clamp(26px,3.2vw,42px) clamp(22px,2.6vw,36px) clamp(30px,3.6vw,46px)}
/* the bar runs edge to edge, but its text still lines up with the container */
.step:first-child{padding-left:max(var(--gut),calc((100vw - 1160px) / 2))}
.step:last-child{padding-right:max(var(--gut),calc((100vw - 1160px) / 2))}
.step-ico{display:grid;place-items:center;width:44px;height:44px}
.step-ico svg{width:100%;height:100%}
.step-n{margin-top:clamp(30px,3.6vw,52px);font-family:var(--font-display),sans-serif;
  font-size:clamp(46px,5.2vw,74px);font-weight:900;line-height:1;letter-spacing:-.045em}
.step h3{margin:clamp(14px,1.6vw,20px) 0 9px}
.step p{font-size:16px;line-height:1.55;max-width:34ch}

.step-a{background:var(--lilac);color:var(--ink)}
.step-a .step-ico,.step-a .step-n{color:var(--purple)}
.step-a p{color:var(--text)}

.step-b{background:var(--purple);color:#fff}
.step-b .step-ico,.step-b .step-n{color:var(--gold)}
.step-b p{color:var(--on-dark)}

.step-c{background:var(--gold);color:var(--ink)}
.step-c .step-ico,.step-c .step-n{color:var(--ink)}
.step-c p{color:#3B2E05}

/* ── proof ────────────────────────────────────────────────────────────
   The dark band that breaks up two white sections, and where the brand's
   core line finally gets to be the biggest thing on screen.            */
.proof{display:grid;grid-template-columns:minmax(0,44%) minmax(0,56%);
  background:var(--ink);color:#fff;align-items:stretch}
.proof-shot{position:relative;min-height:clamp(420px,52vw,660px);overflow:hidden;background:var(--purple-deep)}
.proof-shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  object-position:50% 68%;filter:saturate(.95) contrast(1.04)}
.proof-copy{padding:var(--sec) var(--gut) var(--sec) clamp(28px,4.5vw,64px);
  max-width:44rem}
.proof-copy>.btn{margin-top:clamp(28px,3.4vw,38px)}

.included{margin-top:clamp(30px,4vw,44px);display:flex;flex-direction:column}
.included li{display:flex;gap:clamp(14px,1.8vw,20px);padding:clamp(18px,2.4vw,24px) 0;
  border-top:1px solid rgba(255,255,255,.18)}
.included li:last-child{border-bottom:1px solid rgba(255,255,255,.18)}
.inc-icon{flex:none;display:grid;place-items:center;width:46px;height:46px;
  color:var(--gold);box-shadow:inset 0 0 0 2px rgba(245,179,1,.45)}
.inc-icon svg{width:23px;height:23px}
.included h3{color:#fff}
.included p{margin-top:7px;font-size:15.5px;line-height:1.55;color:var(--on-dark-dim);max-width:44ch}

/* ── places ───────────────────────────────────────────────────────────
   A carousel that advances card by card on its own; the visitor can take
   over at any moment — swipe, wheel, or the two hard-edged arrows.     */
.places{padding-block:var(--sec);--card:clamp(244px,30vw,392px);--gap:10px}
.gallery-shell{position:relative;margin-top:clamp(34px,4vw,48px)}
.gallery{overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;
  scrollbar-width:none;
  padding-inline:max(var(--gut),calc((100vw - 1160px) / 2))}
.gallery::-webkit-scrollbar{display:none}
.gallery-track{display:flex;gap:var(--gap);width:max-content}
.gallery figure{position:relative;flex:0 0 var(--card);overflow:hidden;
  scroll-snap-align:start;background:var(--ink);isolation:isolate}
.gal-btn{position:absolute;top:calc(50% - 27px);z-index:2;width:54px;height:54px;
  display:grid;place-items:center;border:none;cursor:pointer;
  background:var(--ink);color:var(--gold);box-shadow:var(--shadow-hard-sm);
  transition:background .2s,transform .2s var(--ease-quint)}
.gal-btn:hover{background:var(--purple);transform:translateY(-2px)}
.gal-btn svg{width:20px;height:20px}
.gal-prev{left:14px}
.gal-prev svg{transform:rotate(180deg)}
.gal-next{right:14px}
.gallery img{width:100%;aspect-ratio:4/3;object-fit:cover;
  transition:transform .8s var(--ease-quart)}
.gallery figure:hover img{transform:scale(1.05)}
.gallery figcaption{position:absolute;inset:auto 0 0;display:flex;align-items:center;gap:11px;
  padding:14px 18px 17px;background:var(--ink);color:#fff;
  font-size:15.5px;font-weight:800;letter-spacing:-.005em}
.gallery figcaption svg{width:19px;height:19px;color:var(--gold);flex:none}
.note{max-width:58ch;margin-top:clamp(32px,4vw,48px);font-size:clamp(16px,1.4vw,18.5px);
  line-height:1.5;font-weight:700;color:var(--purple)}

/* ── pricing ──────────────────────────────────────────────────────────
   A price list, set like one: quantity, leader dots, figure. The tier we
   want you on is a solid gold bar rather than a badged card.           */
.price-sec{position:relative;background:var(--purple);color:#fff;padding-block:var(--sec);
  overflow:hidden;isolation:isolate}
.price-head .sec-lede{color:var(--on-dark)}
.rates{margin-top:clamp(34px,4.4vw,52px);border-top:1px solid rgba(255,255,255,.24)}
.rate{display:flex;align-items:baseline;gap:clamp(12px,2vw,20px);padding:clamp(17px,2vw,23px) 0;
  border-bottom:1px solid rgba(255,255,255,.24)}
.rate .qty{font-size:clamp(17.5px,1.9vw,23px);font-weight:800}
.rate .dots{flex:1;min-width:24px;height:1px;transform:translateY(-6px);
  background:repeating-linear-gradient(90deg,rgba(255,255,255,.42) 0 4px,transparent 4px 11px)}
.rate .amt{display:inline-flex;align-items:baseline;
  font-family:var(--font-display),sans-serif;font-size:clamp(32px,4.4vw,54px);font-weight:900;
  line-height:1.18;letter-spacing:-.035em;white-space:nowrap}
.rate .amt i{font-style:normal;font-size:.52em;margin-left:.06em}
.rate .amt em{font-style:normal;font-family:var(--font-georgian),sans-serif;
  font-size:13.5px;font-weight:700;color:var(--on-dark-dim);margin-left:10px}

.rate.best{background:var(--gold);color:var(--ink);border-bottom-color:transparent;
  margin-inline:calc(var(--gut) * -.6);padding-inline:calc(var(--gut) * .6);
  padding-block:clamp(22px,2.8vw,32px)}
.rate.best .qty{font-size:clamp(19px,2.2vw,27px);font-weight:900}
.rate.best .amt{font-size:clamp(38px,5.4vw,66px)}
.rate.best .amt em{color:rgba(10,7,28,.62)}
.rate.best .dots{background:repeating-linear-gradient(90deg,rgba(10,7,28,.34) 0 4px,transparent 4px 11px)}
.rate-tag{align-self:center;padding:7px 11px 9px;background:var(--ink);color:var(--gold);
  font-size:12px;font-weight:900;line-height:1.1;white-space:nowrap}
/* Two badges, deliberately unequal: 36+ already owns a full gold bar, so the
   popular tier gets a gold chip on the purple — louder than the rows around
   it, quieter than the bar below it. */
.rate-tag-pop{background:var(--gold);color:var(--ink)}

.price-foot{margin-top:clamp(30px,3.6vw,42px);display:flex;align-items:center;
  gap:clamp(18px,2.4vw,30px);flex-wrap:wrap}
.price-note{display:flex;align-items:center;gap:10px;max-width:46ch;
  font-size:15px;font-weight:700;color:var(--on-dark)}
.price-note svg{width:16px;height:16px;color:var(--gold);flex:none}

/* ── order ────────────────────────────────────────────────────────────── */
.order-sec{padding-block:var(--sec);background:var(--lilac)}
.order-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  gap:clamp(36px,5vw,72px);align-items:start}
.order-info p{margin-top:18px;font-size:17.5px;line-height:1.55;color:var(--text);max-width:40ch}
.contacts{margin-top:clamp(28px,3.4vw,38px);display:flex;flex-direction:column}
.contacts a{display:flex;align-items:baseline;justify-content:space-between;gap:16px;
  padding:17px 0;border-top:1px solid var(--line);font-weight:800;font-size:17px;
  transition:color .18s}
.contacts a:last-child{border-bottom:1px solid var(--line)}
.contacts a:hover{color:var(--purple)}
.contacts .lab{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;
  font-weight:700;color:var(--muted)}
.contacts .lab svg{width:13px;height:13px;transition:transform .25s var(--ease-quint)}
.contacts a:hover .lab svg{transform:translateX(4px)}
.contacts .wa{color:#12703A}

form{background:var(--paper);padding:clamp(26px,3.4vw,38px) clamp(22px,3vw,34px);
  display:flex;flex-direction:column;gap:16px;box-shadow:var(--shadow-hard)}
label{display:flex;flex-direction:column;gap:7px;font-size:13.5px;font-weight:800;color:var(--text)}
input[type=text],input[type=tel]{padding:15px 16px;border:2px solid var(--line);
  font-size:16px;font-family:inherit;color:var(--ink);outline:none;
  transition:border-color .15s,box-shadow .15s}
input::placeholder{color:var(--muted);opacity:1}
input:focus{border-color:var(--purple);outline:none;box-shadow:0 0 0 3px rgba(63,28,146,.16)}
form .btn{margin-top:4px}
.reg-note{padding:13px 15px;font-size:13.5px;line-height:1.5;font-weight:700}
.form-foot{display:flex;align-items:center;justify-content:center;gap:8px;
  font-size:13px;color:var(--muted);font-weight:600;text-align:center}
.form-foot svg{width:13px;height:13px;color:var(--purple);flex:none}
.success{background:var(--paper);padding:clamp(44px,6vw,64px) 32px;display:flex;
  flex-direction:column;align-items:center;gap:14px;text-align:center;box-shadow:var(--shadow-hard)}
.success .tick{display:grid;place-items:center;width:64px;height:64px;
  background:var(--purple);color:#fff}
.success .tick svg{width:30px;height:30px}

/* ── footer ───────────────────────────────────────────────────────────── */
footer{background:var(--ink);color:var(--on-dark-dim);padding-block:clamp(34px,4vw,52px);
  font-size:14.5px}
.foot{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
.foot-contacts{display:flex;gap:22px;flex-wrap:wrap;font-weight:700}
.foot-contacts a{color:#EDE4FC;transition:color .18s}
.foot-contacts a:hover{color:var(--gold)}

/* ── sticky mobile bar + whatsapp ─────────────────────────────────────── */
.cta-bar{display:none;position:fixed;inset:auto 0 0;z-index:var(--z-bar);gap:8px;
  padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:var(--ink);
  transform:translateY(115%);transition:transform .35s var(--ease-quint)}
.cta-bar.show{transform:none}
.cta-bar .btn{flex:1;padding:14px 12px;font-size:15.5px}
.cta-bar .wa-sq{flex:none;display:grid;place-items:center;width:54px;background:#25D366}
.cta-bar .wa-sq svg{width:26px;height:26px;fill:#fff}
.wa-fab{position:fixed;right:22px;bottom:22px;z-index:var(--z-fab);width:58px;height:58px;
  background:#25D366;display:grid;place-items:center;box-shadow:var(--shadow-hard-sm);
  transition:transform .22s var(--ease-quint)}
.wa-fab:hover{transform:translateY(-3px)}
.wa-fab svg{width:29px;height:29px;fill:#fff}

/* ── scroll reveals ───────────────────────────────────────────────────
   Content is visible by default; JS only opts elements into the reveal,
   so a headless render or a background tab can never ship a blank page. */
html.js [data-rise]{opacity:0;transform:translateY(18px)}
html.js [data-rise].seen{opacity:1;transform:none;
  transition:opacity .7s var(--ease-expo),transform .7s var(--ease-expo)}
html.js [data-stagger]>*{opacity:0;transform:translateY(16px)}
html.js [data-stagger].seen>*{animation:rise .65s var(--ease-quint) both;
  animation-delay:calc(var(--i,0) * 75ms)}

@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  html.js [data-rise],html.js [data-stagger]>*{opacity:1;transform:none;animation:none}
  .hero-copy>*,.hero-facts,.cycle-word{animation:none}
  .cycle{transition:none}
  .ticker-track{animation:none}
  /* the carousel is already a plain scroller; JS skips the autoplay */
  .gallery figure:hover img{transform:none}
  .btn:hover,.wa-fab:hover{transform:none}
  *{animation-duration:.01ms!important;transition-duration:.01ms!important}
}

/* ═══ responsive ═══════════════════════════════════════════════════════
   Four stops, ascending, each with one job:
     1080  the hero's two columns stop fitting side by side comfortably
      900  every two-column band becomes one column
      680  phone layout: sticky order bar takes over the primary CTA
      420  smallest phones — tighten the chrome, never the tap targets
   ═════════════════════════════════════════════════════════════════════ */
@media (max-width:1080px){
  .proof{grid-template-columns:minmax(0,40%) minmax(0,60%)}
}

@media (max-width:900px){
  .hero{min-height:0}
  .hero{min-height:0}
  .hero-grid{order:1;justify-content:flex-start;
    padding:clamp(30px,5vw,46px) var(--gut) clamp(30px,5vw,44px)}
  .hero-copy{max-width:none}
  .hero-facts{order:4;background:none}

  /* one column: the three tones now stack into a single vertical bar */
  .steps{grid-template-columns:1fr}
  .step{min-height:0;padding:clamp(24px,4vw,34px) var(--gut) clamp(28px,4.4vw,38px)}
  .step:first-child,.step:last-child{padding-inline:var(--gut)}
  .step-n{margin-top:clamp(16px,2.6vw,24px)}
  .step p{max-width:46ch}

  .proof{grid-template-columns:1fr}
  .proof-shot{min-height:clamp(300px,62vw,460px)}
  .proof-copy{padding:var(--sec) var(--gut);max-width:none}

  .order-grid{grid-template-columns:1fr}
  /* the form is the point of the section — put it above the phone numbers */
  .order-form-col{order:-1}
}

/* the nav runs out of room before the phone breakpoint does */
@media (max-width:768px){
  .navlink,.navrule{display:none}
  .navlinks{gap:16px}
}

@media (max-width:680px){
  .cta-bar{display:flex}
  .wa-fab{display:none}
  .gal-btn{display:none}   /* on phones the swipe is the control */
  body{padding-bottom:78px}
  /* the phone number is the point on mobile — the section links are not */
  .navhide{display:none}
  .navlinks{gap:14px}
  .navphone{font-size:15.5px}

  .hero-cta{flex-direction:column;align-items:stretch}
  .hero-cta .btn{width:100%}
  /* a divided row cannot hold three Georgian facts at phone width */
  .hero-facts{flex-direction:column}
  .hero-facts li{padding:13px 0}
  .hero-facts li+li{padding-left:0;border-left:none;
    border-top:1px solid rgba(255,255,255,.16)}


  .rate{flex-wrap:wrap;gap:8px 14px}
  .rate .dots{display:none}
  .rate .qty{flex:1 0 auto}
  .rate .amt{margin-left:auto}
  .rate-tag{order:3;flex:0 0 auto}
  .rate.best{margin-inline:calc(var(--gut) * -1);padding-inline:var(--gut)}

  .contacts a{flex-direction:column;align-items:flex-start;gap:5px}
  .foot{flex-direction:column;align-items:flex-start;gap:18px}
}

@media (max-width:420px){
  .nav{gap:10px;padding-inline:16px}
  .navlinks .btn{padding:8px 15px}
  .logo{font-size:18px;gap:6px}
  .logo svg{width:24px;height:24px}
  .navlinks{gap:11px}
  .navphone{font-size:14px}
  #langToggle{font-size:12.5px;gap:6px}
  .ticker li{font-size:14px}
  .ticker li svg{margin-inline:18px}
}

/* form error state — the only red on the page, so it needs no other signal */
.reg-note{background:#FDECEC;color:#9F1F19}

/* 320px-class phones: the header is the one row with no slack left in it. */
@media (max-width:365px){
  .nav{gap:8px;padding-inline:13px}
  .logo{font-size:16px;gap:5px}
  .logo svg{width:22px;height:22px}
  .navlinks{gap:9px}
  .navphone{font-size:13px;gap:5px}
  .navphone svg{width:13px;height:13px}
  #langToggle{font-size:12px;gap:5px}
  .cta-bar .btn{min-width:0;font-size:14.5px;padding-inline:8px}
}

/* On the narrowest phones an animated slot width still rewraps mid-flight and
   settles back, so snap the width there instead. */
@media (max-width:400px){
  .cycle{transition:none}
}



/* ── hero background ──────────────────────────────────────────────────
   The three brand banners, stacked and crossfading with the headline.
   Each is art-directed: the wide crop on desktop, the square one on
   phones, so the card and the phone never shrink to nothing.

   object-position differs per breakpoint because the artwork is composed
   subject-right on the wide crop and subject-bottom on the square one;
   the copy sits opposite the subject in both cases.                     */
/* Each banner sits on its own field colour, sampled from the artwork, so the
   hero can carry that colour beyond the image: on phones the artwork only
   occupies the lower band and this fills the rest, and on any width it keeps
   the crop's edges from reading as a cut. */
.hero-tint{position:absolute;inset:0;z-index:-2;pointer-events:none;
  transition:background-color .9s var(--ease-quart)}
.hero-tint-google{background:#462C7D}
.hero-tint-tripadvisor{background:#1F754F}
.hero-tint-booking{background:#1A4378}
.hero-bg{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.hero-bg picture{position:absolute;inset:0;display:block;opacity:0;
  transition:opacity .9s var(--ease-quart)}
.hero-bg picture.on{opacity:1}
.hero-bg img{width:100%;height:100%;object-fit:cover;object-position:50% 100%}
@media (min-width:760px){
  /* the banner is wider than the frame, so cover crops the sides: showing the
     left of the image is what carries the card to the right, clear of the copy */
  .hero-bg img{object-position:40% 50%}
  /* wide enough for the longest platform name to sit beside "მეტი", still
     well short of the card */
  .hero-copy{max-width:min(100%,44rem)}
}
/* Phones: the square crop is composed subject-centre, so laying type over it
   muddles both. The artwork takes the lower band instead and the type sits on
   the field colour above it, with the two blended rather than butted. */
@media (max-width:759px){
  /* The square crop is composed subject-centre, so type laid over it muddles
     both. On phones the artwork leaves the background entirely and becomes a
     block under the copy; the tint carries its colour up behind the type. */
  .hero-bg{position:relative;order:2;inset:auto;aspect-ratio:1/1;width:100%;z-index:0}
  .hero-scrim{display:none}
}

@media (prefers-reduced-motion:reduce){
  .hero-bg picture,.hero-bg{transition:none}
}

/* Legibility over artwork that is busy on one side and open on the other.
   Ink rather than a brand tint, because the field beneath it is purple,
   green or blue depending on which banner is up. */
.hero-scrim{position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(10,7,28,.62) 0%,rgba(10,7,28,.52) 40%,
    rgba(10,7,28,.3) 68%,rgba(10,7,28,.12) 100%)}
@media (min-width:760px){
  .hero-scrim{background:linear-gradient(96deg,rgba(10,7,28,.9) 0%,rgba(10,7,28,.74) 34%,
    rgba(10,7,28,.34) 62%,rgba(10,7,28,.06) 88%,transparent 100%)}
}

/* ── campaign ─────────────────────────────────────────────────────────
   One deadline, stated the same way everywhere: a percentage, what it
   applies to, and how long is left. The clock is the only moving part,
   and it stops for good when the date passes.                          */
.sr-only{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;
  clip-path:inset(50%);white-space:nowrap;border:0}

.promo-bar{background:var(--gold);color:var(--ink);border-bottom:3px solid var(--ink)}
.promo-bar a{display:flex;align-items:center;justify-content:center;gap:clamp(9px,1.4vw,16px);
  flex-wrap:wrap;max-width:1160px;margin-inline:auto;padding:9px var(--gut) 11px;
  font-size:clamp(13px,1.15vw,15px);font-weight:800;line-height:1.25;text-align:center}
.promo-pct{font-family:var(--font-display),sans-serif;font-size:1.5em;font-weight:900;
  letter-spacing:-.03em;line-height:1}
.promo-copy{opacity:.85}

.cdown{display:flex;align-items:stretch;gap:6px}
.cdown-cell{display:flex;flex-direction:column;align-items:center;gap:2px;
  min-width:2.6em;padding:5px 6px 6px;background:var(--ink);color:var(--gold)}
.cdown-cell b{font-family:var(--font-display),sans-serif;font-size:1.05em;font-weight:900;
  line-height:1;font-variant-numeric:tabular-nums}
.cdown-cell i{font-style:normal;font-size:.62em;font-weight:700;opacity:.7;line-height:1}
.cdown-inline .cdown-cell{padding:4px 5px 5px;min-width:2.4em}
.price-sec .cdown-cell{background:var(--ink);color:var(--gold)}

/* the deadline, restated where the prices actually are */
.price-promo{display:flex;align-items:center;justify-content:space-between;gap:clamp(16px,2.4vw,32px);
  flex-wrap:wrap;margin-top:clamp(26px,3.2vw,38px);padding:clamp(16px,2vw,22px) clamp(18px,2.2vw,26px);
  background:var(--gold);color:var(--ink)}
.price-promo-l{display:flex;align-items:center;gap:clamp(12px,1.6vw,18px)}
.price-pct{font-family:var(--font-display),sans-serif;font-size:clamp(34px,4.4vw,54px);
  font-weight:900;letter-spacing:-.04em;line-height:1}
.price-promo-l>span{display:flex;flex-direction:column;gap:3px;font-size:clamp(15px,1.4vw,18px);
  font-weight:900;line-height:1.2}
.price-promo-l i{font-style:normal;font-size:.78em;font-weight:700;color:rgba(10,7,28,.66)}
.price-promo-r{display:flex;flex-direction:column;gap:7px;align-items:flex-start}
.price-promo-lab{font-size:12.5px;font-weight:900;color:rgba(10,7,28,.7);line-height:1}

/* the regular price, struck, beside the one being charged */
.rate .amt s{font-family:var(--font-georgian),sans-serif;font-size:.36em;font-weight:700;
  color:var(--on-dark-dim);text-decoration-thickness:2px;margin-right:.4em;white-space:nowrap}
.rate.best .amt s{color:rgba(10,7,28,.55)}

/* ── the email offer ──────────────────────────────────────────────── */
.price-offer{margin-top:clamp(26px,3.2vw,38px)}
.offer-form,.offer-done{background:rgba(10,7,28,.42);
  box-shadow:inset 0 0 0 2px rgba(255,255,255,.16);
  padding:clamp(20px,2.6vw,30px) clamp(18px,2.4vw,28px)}
.offer-head{display:flex;align-items:baseline;justify-content:space-between;
  gap:clamp(12px,2vw,26px);flex-wrap:wrap}
.offer-title{font-size:clamp(17px,1.7vw,21px);font-weight:900;line-height:1.35;max-width:26ch}
.offer-perks{display:flex;gap:clamp(12px,1.8vw,22px);flex-wrap:wrap;
  font-size:14px;font-weight:700;color:var(--on-dark)}
.offer-perks li{display:flex;align-items:center;gap:7px}
.offer-perks svg{width:15px;height:15px;color:var(--gold);flex:none}
.offer-row{display:flex;gap:10px;margin-top:clamp(16px,2vw,22px);flex-wrap:wrap}
.offer-row input{flex:1 1 15rem;min-width:0;padding:15px 16px;border:2px solid rgba(255,255,255,.28);
  background:rgba(255,255,255,.06);font-size:16px;font-family:inherit;color:#fff;outline:none;
  transition:border-color .15s,background .15s}
.offer-row input::placeholder{color:rgba(255,255,255,.55)}
.offer-row input:focus{border-color:var(--gold);background:rgba(255,255,255,.1)}
.offer-row .btn{flex:0 0 auto}
.offer-err{margin-top:12px;font-size:14px;font-weight:700;color:#FFD4D0}

.offer-done{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center}
.offer-tick{display:grid;place-items:center;width:52px;height:52px;background:var(--gold);color:var(--ink)}
.offer-tick svg{width:24px;height:24px}
.offer-lead{font-size:15px;font-weight:800;color:var(--on-dark)}
.offer-code{font-family:var(--font-display),sans-serif;font-size:clamp(28px,3.4vw,40px);
  font-weight:900;letter-spacing:.04em;line-height:1;color:var(--gold);
  font-variant-numeric:tabular-nums}
.offer-note{font-size:15px;line-height:1.5;font-weight:600;color:var(--on-dark);max-width:44ch}

@media (max-width:680px){
  .promo-bar a{gap:8px;padding-inline:14px;font-size:12.5px}
  .promo-copy{flex:1 1 100%;order:3;opacity:.8}
  .price-promo{flex-direction:column;align-items:flex-start}
  .offer-row .btn{width:100%}
}

/* ── hero banner controls ─────────────────────────────────────────────
   In flow rather than floated over the artwork, so nothing is covered and
   the buttons cannot land on the copy at any width. Same hard-edged
   language as the gallery arrows. The dots are a position readout as much
   as a control — arrows alone never say how many there are.            */
.hero-nav{order:2;position:relative;z-index:1;display:flex;align-items:center;
  gap:clamp(12px,1.8vw,20px);align-self:center;
  margin-bottom:clamp(16px,2.2vw,26px)}
.hero-arw{display:grid;place-items:center;width:46px;height:46px;padding:0;
  border:none;cursor:pointer;background:var(--ink);color:var(--gold);
  box-shadow:var(--shadow-hard-sm);
  transition:background .2s,transform .2s var(--ease-quint)}
.hero-arw:hover{background:var(--purple);transform:translateY(-2px)}
.hero-arw:active{transform:translateY(0) scale(.96)}
.hero-arw svg{width:18px;height:18px}
.hero-prev svg{transform:rotate(180deg)}
.hero-dots{display:flex;align-items:center;gap:7px}
.hero-dot{width:10px;height:10px;padding:0;border:none;cursor:pointer;
  background:rgba(255,255,255,.45);
  transition:background .25s,width .3s var(--ease-quint)}
.hero-dot:hover{background:rgba(255,255,255,.75)}
.hero-dot.on{width:26px;background:var(--gold)}

@media (max-width:759px){
  .hero-nav{order:3;margin-top:clamp(14px,3vw,20px);margin-bottom:clamp(18px,3vw,26px)}
}
@media (prefers-reduced-motion:reduce){
  .hero-arw:hover{transform:none}
  .hero-dot{transition:background .25s}
}
```

---

### `app/(client)/chito-gvrito/layout.tsx`

```tsx
import type { Metadata, Viewport } from 'next'
import '../../globals.css'
import './chito.css'
import { display, georgian } from '@/app/fonts'

/* Hosted client pages live in their own root layout: the qrebi.ge chrome
   (PromoBar, Header, Footer, StickyBar) is sales-site furniture and must
   never appear on a card that sits on a restaurant's table. */

export const metadata: Metadata = {
  metadataBase: new URL('https://chito-gvrito.vercel.app'),
  title: 'ჩიტო გვრიტო · Chito Gvrito — სიონის 8, თბილისი',
  description:
    'ქართული სამზარეულო, ღვინო და კერძები ძველ თბილისში. მენიუ, შეფასება Google-ზე და Wi-Fi — ერთ გვერდზე. Georgian cuisine, wine & food at 8 Sioni St, Old Tbilisi.',
  openGraph: {
    type: 'website',
    url: 'https://chito-gvrito.vercel.app/chito-gvrito',
    siteName: 'QRebi',
    title: 'ჩიტო გვრიტო · Chito Gvrito',
    description:
      'მენიუ, შეფასება Google-ზე და Wi-Fi — ერთ გვერდზე. Menu, Google review & Wi-Fi in one tap.',
    locale: 'ka_GE',
    alternateLocale: 'en_US',
    images: [{ url: '/chito-gvrito-og.png', width: 1200, height: 630 }],
  },
  icons: {
    // the real round logo in the tab; the drawn bird stays as SVG fallback
    icon: [{ url: '/chito-gvrito-logo.webp', type: 'image/webp' }],
    shortcut:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Ccircle cx='60' cy='60' r='60' fill='%23fff'/%3E%3Cpath d='M84 74q16 2 20-8q-2 12-14 14z' fill='%23F5A11C'/%3E%3Cpath d='M84 70q18-2 20-14q2 14-12 20z' fill='%23111'/%3E%3Cpath d='M38 56q-2-26 24-26q26 0 26 26q0 22-24 26q-26 4-26-26z' fill='%23111'/%3E%3Cpath d='M46 78q2-18 18-16q16 2 20 14q-6 12-20 12q-14 0-18-10z' fill='%23fff'/%3E%3Cg stroke='%23111' stroke-width='3' stroke-linecap='round' fill='none'%3E%3Cpath d='M52 32l-6-10'/%3E%3Cpath d='M60 30l-1-11'/%3E%3Cpath d='M68 32l6-9'/%3E%3C/g%3E%3Cpath d='M38 48l-13 4l13 5z' fill='%23E85D26'/%3E%3Ccircle cx='52' cy='48' r='9.5' fill='%23F5B301'/%3E%3Ccircle cx='52' cy='48' r='5.4' fill='%23111'/%3E%3Ccircle cx='54' cy='45.6' r='2' fill='%23fff'/%3E%3C/svg%3E",
  },
}

export const viewport: Viewport = {
  themeColor: '#F7F3EC',
  width: 'device-width',
  initialScale: 1,
}

export default function ChitoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka" className={`${display.variable} ${georgian.variable}`}>
      <body className="cg">{children}</body>
    </html>
  )
}
```

---

### `app/(client)/chito-gvrito/page.tsx`

```tsx
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import Image from 'next/image'
import { LINKS } from './config'
import { T3 } from './t3'
import LangSwitch from './LangSwitch'
import WifiCard from './WifiCard'

/* The real logo, pulled from the restaurant's Facebook profile at full
   quality. If the file is ever removed the page falls back to the redrawn
   brand bird instead of a broken image. */
const LOGO = '/chito-gvrito-logo.webp'

export default function Page() {
  const hasLogo = existsSync(join(process.cwd(), 'public', LOGO))

  return (
    <main className="cg-main">
      <LangSwitch />

      <header className="cg-head">
        {hasLogo ? (
          <div className="cg-badge cg-badge-photo">
            <Image src={LOGO} alt="ჩიტო გვრიტო · Chito Gvrito" fill sizes="188px" priority />
          </div>
        ) : (
          <div className="cg-badge">
            <BirdOnNest />
          </div>
        )}
        <h1 className="cg-name" lang="ka">ჩიტო გვრიტო</h1>
        <p className="cg-latin" lang="en">Chito Gvrito</p>
        <p className="cg-tags" lang="en">
          <span className="cg-tag-teal">Restaurant</span>
          <span className="cg-tag-mag"><i aria-hidden="true">•</i>Georgian Kitchen</span>
          <span className="cg-tag-org"><i aria-hidden="true">•</i>Wine&nbsp;&amp;&nbsp;Food</span>
        </p>
        <a className="cg-addr" href={LINKS.maps} target="_blank" rel="noopener">
          <Pin />
          <T3 ka="სიონის 8, ძველი თბილისი" en="8 Sioni St, Old Tbilisi" ru="Сиони 8, Старый Тбилиси" />
        </a>
      </header>

      <nav className="cg-links">
        <a className="cg-link" href={LINKS.menu} target="_blank" rel="noopener">
          <span className="cg-ico cg-ico-teal"><MenuIcon /></span>
          <span className="cg-txt">
            <b><T3 ka="მენიუ" en="Menu" ru="Меню" /></b>
            <small><T3 ka="კერძები, ღვინო და ფასები" en="Dishes, wine & prices" ru="Блюда, вино и цены" /></small>
          </span>
          <Chev />
        </a>

        <a className="cg-link" href={LINKS.review} target="_blank" rel="noopener">
          <span className="cg-ico cg-ico-mag"><StarIcon /></span>
          <span className="cg-txt">
            <b><T3 ka="შეგვაფასე Google-ზე" en="Review us on Google" ru="Оцените нас в Google" /></b>
            <small><T3 ka="★★★★★ — სულ 30 წამია" en="★★★★★ — takes 30 seconds" ru="★★★★★ — всего 30 секунд" /></small>
          </span>
          <Chev />
        </a>

        {LINKS.wifi && <WifiCard ssid={LINKS.wifi.ssid} password={LINKS.wifi.password} />}
      </nav>

      <footer className="cg-foot">
        <a href="https://qrebi.ge" target="_blank" rel="noopener">
          <T3 ka="გვერდი მუშაობს QRebi-ზე" en="Powered by QRebi" ru="Работает на QRebi" />
        </a>
      </footer>
    </main>
  )
}

/* ─── artwork ─── the brand bird redrawn as vectors, on its nest ───────── */

function BirdOnNest() {
  return (
    <svg className="cg-bird" viewBox="0 0 120 120" aria-hidden="true">
      <circle
        cx="60" cy="60" r="57" fill="#fff" stroke="#C9C9C9" strokeWidth="2.6"
        strokeLinecap="round" strokeDasharray="0.1 11"
      />
      <g fill="none" stroke="#D6D2CA" strokeWidth="3.4" strokeLinecap="round">
        <path d="M22 84 Q 60 72 98 83" />
        <path d="M27 92 Q 62 81 94 92" />
        <path d="M24 100 Q 58 91 96 99" />
      </g>
      <path d="M82 72 q 15 2 19 -7 q -2 11 -13 13 z" fill="#F5A11C" />
      <path d="M82 68 q 17 -2 19 -13 q 2 13 -11 19 z" fill="#111" />
      <g stroke="#111" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M56 84 v 11 m -5 0 h 10" />
        <path d="M68 84 v 11 m -5 0 h 10" />
      </g>
      <path d="M40 56 q -2 -24 22 -24 q 24 0 24 24 q 0 20 -22 24 q -24 4 -24 -24 z" fill="#111" />
      <path d="M47 76 q 2 -16 16 -14 q 15 2 18 12 q -5 11 -18 11 q -13 0 -16 -9 z" fill="#fff" />
      <g stroke="#111" strokeWidth="2.8" strokeLinecap="round" fill="none">
        <path d="M53 34 l -5 -9" />
        <path d="M60 32 l -1 -10" />
        <path d="M67 34 l 5 -8" />
      </g>
      <path d="M41 49 l -12 4 l 12 5 z" fill="#E85D26" />
      <circle cx="53" cy="49" r="8.6" fill="#F5B301" />
      <circle cx="53" cy="49" r="4.9" fill="#111" />
      <circle cx="54.8" cy="46.8" r="1.8" fill="#fff" />
      <g>
        <rect x="69" y="47" width="11" height="5.4" rx="2.7" fill="#2FA7DF" transform="rotate(24 74.5 49.7)" />
        <rect x="70.5" y="54" width="12" height="5.4" rx="2.7" fill="#8CC63F" transform="rotate(24 76.5 56.7)" />
        <rect x="71.5" y="61" width="11" height="5.4" rx="2.7" fill="#F5A11C" transform="rotate(24 77 63.7)" />
      </g>
      {/* the logo's confetti dots, scattered around the nest */}
      <circle cx="20" cy="66" r="2.6" fill="#8CC63F" />
      <circle cx="100" cy="62" r="2.6" fill="#9B59B6" />
      <circle cx="32" cy="108" r="2.6" fill="#2FA7DF" />
      <circle cx="90" cy="104" r="2.6" fill="#F5A11C" />
      <circle cx="60" cy="112" r="2.6" fill="#C4147D" />
    </svg>
  )
}

function Pin() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2a7.3 7.3 0 0 0-7.3 7.3c0 5.2 6.4 11.9 6.7 12.2a.9.9 0 0 0 1.3 0c.3-.3 6.6-7 6.6-12.2A7.3 7.3 0 0 0 12 2Zm0 10a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z"
        fill="#E31E24"
      />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 3v7a2.5 2.5 0 0 0 2.5 2.5h0A2.5 2.5 0 0 0 9 10V3" />
      <path d="M6.5 3v18" />
      <path d="M15 12.5V21" />
      <path d="M19.5 3c-2.8 1-4.5 3.6-4.5 6.7v2.8h4.5V3Z" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 16.9 6.3 20l1.2-6.3L2.8 9.3l6.4-.8L12 2.6Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Chev() {
  return (
    <svg className="cg-chev" viewBox="0 0 24 24" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5l7 7-7 7" />
    </svg>
  )
}
```

---

### `app/(client)/chito-gvrito/config.ts`

```ts
/* ─── everything a link swap ever touches ────────────────────────────────
   Shared by the page and the iOS Wi-Fi profile route, so the credentials
   live in exactly one place. */

export const LINKS = {
  // the restaurant's own menu site (a copy also lives at /chito-gvrito/menu)
  menu: 'https://chito-gvrito-menu.vercel.app/',
  // the restaurant's own Google Business review link
  review:
    'https://search.google.com/local/writereview?placeid=ChIJHaT7HgANREAR7AeA4wujrMM',
  maps:
    'https://www.google.com/maps/search/?api=1&query=Chito%20Gvrito%2C%20Sioni%20Street%208%2C%20Tbilisi&query_place_id=ChIJHaT7HgANREAR7AeA4wujrMM',
  wifi: { ssid: 'konka', password: 'konka2025' } as
    | { ssid: string; password: string }
    | null,
}
```

---

### `app/(client)/chito-gvrito/t3.tsx`

```tsx
/* Trilingual text, page-scoped. Same idea as the main site's T — every
   language ships in the HTML and CSS shows exactly one, driven by a class
   on <body> (none = ka, cg-en, cg-ru) — extended to the third language the
   restaurant's guests actually speak. Rules live in chito.css. */
export function T3({
  ka,
  en,
  ru,
}: {
  ka: React.ReactNode
  en: React.ReactNode
  ru: React.ReactNode
}) {
  return (
    <>
      <span className="cg-t-ka" lang="ka">{ka}</span>
      <span className="cg-t-en" lang="en">{en}</span>
      <span className="cg-t-ru" lang="ru">{ru}</span>
    </>
  )
}
```

---

### `app/(client)/chito-gvrito/LangSwitch.tsx`

```tsx
'use client'

import { useEffect, useState } from 'react'

const LANGS = [
  { code: 'ka', label: 'ქარ', name: 'ქართული' },
  { code: 'en', label: 'ENG', name: 'English' },
  { code: 'ru', label: 'РУС', name: 'Русский' },
] as const

type Lang = (typeof LANGS)[number]['code']

/* Three-way version of the site's language mechanism: the buttons swap a
   class on <body> (none = ka, cg-en, cg-ru) and the .cg-t-* rules in
   chito.css show exactly one language. */
export default function LangSwitch() {
  const [lang, setLang] = useState<Lang>('ka')

  // the choice lives on <body> and survives page-to-page navigation —
  // a freshly mounted pill has to pick it up rather than reset it
  useEffect(() => {
    const cl = document.body.classList
    setLang(cl.contains('cg-en') ? 'en' : cl.contains('cg-ru') ? 'ru' : 'ka')
  }, [])

  function pick(next: Lang) {
    if (next === lang) return
    setLang(next)
    document.body.classList.toggle('cg-en', next === 'en')
    document.body.classList.toggle('cg-ru', next === 'ru')
    document.documentElement.lang = next
  }

  return (
    <div className="cg-lang" role="group" aria-label="ენა · Language · Язык">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          className={lang === l.code ? 'on' : ''}
          aria-pressed={lang === l.code}
          aria-label={l.name}
          onClick={() => pick(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
```

---

### `app/(client)/chito-gvrito/WifiCard.tsx`

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { T3 } from './t3'

/* The third link on the card. No phone joins a network from a plain web
   link, so "connect" is built per platform: iPhones get a one-tap Wi-Fi
   profile (installed once, the phone joins and rejoins on its own) and
   Androids get the password put on the clipboard and the Wi-Fi settings
   panel opened on top of it. The credential rows stay for everyone else —
   and for in-app browsers where neither trick is allowed. */
export default function WifiCard({ ssid, password }: { ssid: string; password: string }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<'ssid' | 'pass' | null>(null)
  const [failed, setFailed] = useState(false)
  // resolved after mount so the server render stays platform-neutral
  const [platform, setPlatform] = useState<'ios' | 'android' | 'other'>('other')
  const [connectHint, setConnectHint] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const ua = navigator.userAgent
    const isIos =
      /iPhone|iPad|iPod/.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    // only real Safari hands a downloaded profile to the installer — Chrome,
    // Firefox and in-app browsers on iOS dead-end, so they get the copy rows
    const iosSafari =
      isIos &&
      !/CriOS|FxiOS|EdgiOS|OPT\/|GSA|DuckDuckGo|Instagram|FBAN|FBAV|Line\/|Snapchat|musical_ly|TikTok/i.test(ua)
    if (iosSafari) {
      setPlatform('ios')
    } else if (/Android/i.test(ua)) {
      setPlatform('android')
    }
    return () => { if (timer.current) clearTimeout(timer.current) }
  }, [])

  async function copy(which: 'ssid' | 'pass', text: string) {
    if (timer.current) clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(text)
      setFailed(false)
      setCopied(which)
      timer.current = setTimeout(() => setCopied(null), 1800)
      return true
    } catch {
      /* clipboard blocked — the values stay selectable, the hint says so */
      setFailed(true)
      setCopied(null)
      return false
    }
  }

  /* Android: password onto the clipboard, then the system Wi-Fi panel on
     top of it — the guest picks the network and pastes. The intent URL is
     a no-op outside Chrome-likes; the copied password still stands. */
  async function connectAndroid() {
    const ok = await copy('pass', password)
    setConnectHint(ok)
    try {
      window.location.href = 'intent:#Intent;action=android.settings.WIFI_SETTINGS;end'
    } catch {
      /* some browsers refuse the intent — the hint + copied password carry it */
    }
  }

  return (
    <div className={`cg-link cg-wifi${open ? ' open' : ''}`}>
      <button
        type="button"
        className="cg-wifi-head"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="cg-ico cg-ico-org"><WifiIcon /></span>
        <span className="cg-txt">
          <b>Wi-Fi</b>
          <small>
            <T3 ka="დაუკავშირდი ინტერნეტს" en="Connect to the internet" ru="Подключитесь к интернету" />
          </small>
        </span>
        <ChevDown />
      </button>

      {open && (
        <div className="cg-wifi-body">
          {platform === 'ios' && (
            <>
              <a className="cg-wifi-connect" href="/chito-gvrito/wifi.mobileconfig">
                <WifiIcon />
                <T3 ka="დაკავშირება" en="Connect" ru="Подключиться" />
              </a>
              <p className="cg-wifi-hint">
                <T3
                  ka="ჩამოიტვირთება Wi-Fi პროფილი — დააჭირე „Allow“-ს, შემდეგ Settings → Profile Downloaded → Install, და ტელეფონი თავად დაუკავშირდება."
                  en="A Wi-Fi profile will download — tap Allow, then Settings → Profile Downloaded → Install, and your phone joins on its own."
                  ru="Загрузится профиль Wi-Fi — нажмите «Разрешить», затем Настройки → Профиль загружен → Установить, и телефон подключится сам."
                />
              </p>
            </>
          )}
          {platform === 'android' && (
            <>
              <button type="button" className="cg-wifi-connect" onClick={connectAndroid}>
                <WifiIcon />
                <T3 ka="დაკავშირება" en="Connect" ru="Подключиться" />
              </button>
              {connectHint && (
                <p className="cg-wifi-hint">
                  <T3
                    ka="პაროლი დაკოპირდა — აირჩიე ქსელი Wi-Fi პარამეტრებში და ჩასვი."
                    en="Password copied — pick the network in Wi-Fi settings and paste."
                    ru="Пароль скопирован — выберите сеть в настройках Wi-Fi и вставьте его."
                  />
                </p>
              )}
            </>
          )}

          <div className="cg-wifi-row">
            <span className="cg-wifi-lab"><T3 ka="ქსელი" en="Network" ru="Сеть" /></span>
            <code>{ssid}</code>
            <button type="button" onClick={() => copy('ssid', ssid)}>
              {copied === 'ssid'
                ? <T3 ka="მზადაა ✓" en="Copied ✓" ru="Готово ✓" />
                : <T3 ka="კოპირება" en="Copy" ru="Копировать" />}
            </button>
          </div>
          <div className="cg-wifi-row">
            <span className="cg-wifi-lab"><T3 ka="პაროლი" en="Password" ru="Пароль" /></span>
            <code>{password}</code>
            <button type="button" onClick={() => copy('pass', password)}>
              {copied === 'pass'
                ? <T3 ka="მზადაა ✓" en="Copied ✓" ru="Готово ✓" />
                : <T3 ka="კოპირება" en="Copy" ru="Копировать" />}
            </button>
          </div>
          <p className="cg-wifi-hint">
            {failed ? (
              <T3
                ka="ვერ დაკოპირდა — ხანგრძლივად დააჭირე პაროლს და მონიშნე."
                en="Couldn't copy — long-press the password to select it."
                ru="Не удалось скопировать — удерживайте пароль, чтобы выделить его."
              />
            ) : (
              <T3
                ka="ან დააკოპირე პაროლი, გახსენი პარამეტრებში Wi-Fi და აირჩიე ქსელი."
                en="Or copy the password, open Wi-Fi in Settings and pick the network."
                ru="Или скопируйте пароль, откройте Wi-Fi в настройках и выберите сеть."
              />
            )}
          </p>
          {/* what just happened, for ears instead of eyes */}
          <p className="sr-only" role="status">
            {copied === 'ssid' && <T3 ka="ქსელის სახელი დაკოპირდა" en="Network name copied" ru="Имя сети скопировано" />}
            {copied === 'pass' && <T3 ka="პაროლი დაკოპირდა" en="Password copied" ru="Пароль скопирован" />}
            {failed && <T3 ka="კოპირება ვერ მოხერხდა" en="Copy failed" ru="Не удалось скопировать" />}
          </p>
        </div>
      )}
    </div>
  )
}

function WifiIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round">
      <path d="M2.5 9a14.5 14.5 0 0 1 19 0" />
      <path d="M5.8 12.5a10 10 0 0 1 12.4 0" />
      <path d="M9 16a5.3 5.3 0 0 1 6 0" />
      <circle cx="12" cy="19.4" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

function ChevDown() {
  return (
    <svg className="cg-chev" viewBox="0 0 24 24" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 9l7 7 7-7" />
    </svg>
  )
}
```

---

### `app/(client)/chito-gvrito/chito.css`

```css
/* ═══════════════════════════════════════════════════════════════════════
   Chito Gvrito — the page behind the card on the table.

   The brand is round where qrebi.ge is square: a white circle badge, a
   dotted ring, confetti dots, and the three logo colours (teal / magenta /
   orange) each owning exactly one of the three links. One column, sized
   for the phone that just scanned the QR; every class is cg- so nothing
   leaks into the qrebi design system sharing globals.css.
   ═══════════════════════════════════════════════════════════════════════ */

.cg{
  --cg-teal:#12919C;
  --cg-mag:#C4147D;
  --cg-org:#F0871A;
  --cg-ink:#111;
  --cg-cream:#F7F3EC;
  --cg-line:#E8E2D6;
  --cg-muted:#6E675C;

  background:var(--cg-cream);color:var(--cg-ink);
  /* globals.css pads phone bodies 78px to clear the qrebi sticky bar — not here */
  padding-bottom:0;
  /* the logo's confetti, faint, as the tablecloth */
  background-image:
    radial-gradient(circle at 12% 18%,rgba(140,198,63,.16) 0 5px,transparent 6px),
    radial-gradient(circle at 84% 12%,rgba(47,167,223,.16) 0 4px,transparent 5px),
    radial-gradient(circle at 92% 58%,rgba(196,20,125,.13) 0 5px,transparent 6px),
    radial-gradient(circle at 8% 78%,rgba(240,135,26,.16) 0 4px,transparent 5px),
    radial-gradient(circle at 70% 90%,rgba(155,89,182,.13) 0 5px,transparent 6px);
  background-attachment:fixed;
}

.cg-main{min-height:100svh;display:flex;flex-direction:column;align-items:center;
  gap:clamp(22px,4.5vw,30px);max-width:520px;margin-inline:auto;
  padding:clamp(28px,7vw,52px) clamp(18px,5vw,28px) clamp(26px,6vw,40px)}

/* ── three languages, one visible ─────────────────────────────────────
   Same trick as the main site's .ge/.en pair, page-scoped and widened to
   Russian: T3 ships all three spans, <body> (bare = ka, .cg-en, .cg-ru)
   picks the one that shows. */
.cg-t-en,.cg-t-ru{display:none}
body.cg-en .cg-t-ka{display:none}
body.cg-en .cg-t-en{display:inline}
body.cg-ru .cg-t-ka{display:none}
body.cg-ru .cg-t-ru{display:inline}

/* ── header: the round logo, restaged ─────────────────────────────────── */
/* globals.css dresses bare <header> and <footer> as qrebi chrome (sticky,
   z-index 70, ink band) — take that off before styling our own. */
header.cg-head{position:static;z-index:auto;background:none;transition:none}
footer.cg-foot{background:none;padding-block:0}

.cg-head{display:flex;flex-direction:column;align-items:center;text-align:center;
  animation:cg-rise .7s cubic-bezier(.22,1,.36,1) both}
.cg-badge{width:clamp(148px,38vw,188px);filter:drop-shadow(0 10px 22px rgba(17,17,17,.12))}
.cg-bird{display:block;width:100%;height:auto}
/* the real logo artwork sits in a grey square — crop it to the brand circle */
.cg-badge-photo{position:relative;aspect-ratio:1;border-radius:50%;overflow:hidden;
  background:#fff}
.cg-badge-photo img{object-fit:cover;transform:scale(1.17)}

.cg-name{margin-top:clamp(14px,3vw,20px);
  font-family:var(--font-georgian),sans-serif;font-weight:900;
  font-size:clamp(30px,8vw,40px);line-height:1.1;letter-spacing:-.02em}
.cg-latin{margin-top:2px;font-family:var(--font-display),sans-serif;
  font-weight:700;font-size:clamp(15px,3.6vw,17px);letter-spacing:.16em;
  text-transform:uppercase;color:var(--cg-muted)}

.cg-tags{display:flex;align-items:center;gap:9px;flex-wrap:wrap;justify-content:center;
  margin-top:clamp(12px,2.6vw,16px);font-family:var(--font-display),sans-serif;
  font-weight:800;font-size:clamp(11px,2.7vw,12.5px);letter-spacing:.12em;
  text-transform:uppercase;line-height:1.3}
/* the dot travels with the word after it, so a wrapped line never ends on one */
.cg-tags span{display:inline-flex;align-items:center;gap:9px;white-space:nowrap}
.cg-tags i{font-style:normal;color:#C9C2B4;font-size:.9em}
/* the logo colours, pulled darker for 12px type — AA on the cream ground */
.cg-tag-teal{color:#0E7680}
.cg-tag-mag{color:var(--cg-mag)}
.cg-tag-org{color:#A85800}

.cg-addr{display:inline-flex;align-items:center;gap:7px;margin-top:clamp(14px,3vw,18px);
  padding:9px 16px 10px;background:#fff;border:1.5px solid var(--cg-line);border-radius:999px;
  font-size:14.5px;font-weight:700;transition:border-color .2s,transform .2s}
.cg-addr svg{width:16px;height:16px;flex:none}
.cg-addr:hover{border-color:var(--cg-ink);transform:translateY(-1px)}

/* ── the three links ──────────────────────────────────────────────────── */
.cg-links{width:100%;display:flex;flex-direction:column;gap:14px}
.cg-links>*{animation:cg-rise .7s cubic-bezier(.22,1,.36,1) both}
.cg-links>*:nth-child(1){animation-delay:.08s}
.cg-links>*:nth-child(2){animation-delay:.16s}
.cg-links>*:nth-child(3){animation-delay:.24s}

.cg-link{display:flex;align-items:center;gap:15px;width:100%;
  padding:16px 18px;background:#fff;border:2px solid var(--cg-ink);border-radius:20px;
  box-shadow:0 4px 0 rgba(17,17,17,.9);
  transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s}
a.cg-link:hover{transform:translateY(-3px);box-shadow:0 7px 0 rgba(17,17,17,.9)}
a.cg-link:active{transform:translateY(1px);box-shadow:0 2px 0 rgba(17,17,17,.9)}

.cg-ico{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;color:#fff}
.cg-ico svg{width:24px;height:24px}
.cg-ico-teal{background:var(--cg-teal)}
.cg-ico-mag{background:var(--cg-mag)}
.cg-ico-org{background:var(--cg-org)}

.cg-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;text-align:left}
.cg-txt b{font-size:17px;font-weight:800;line-height:1.25}
.cg-txt small{font-size:13.5px;font-weight:500;color:var(--cg-muted);line-height:1.35}

.cg-chev{flex:none;width:20px;height:20px;color:#B9B2A4;
  transition:transform .25s cubic-bezier(.22,1,.36,1)}
a.cg-link:hover .cg-chev{transform:translateX(3px);color:var(--cg-ink)}

/* ── wi-fi: the link that unfolds instead of leaving ──────────────────── */
.cg-wifi{flex-direction:column;gap:0;padding:0;overflow:hidden}
.cg-wifi-head{display:flex;align-items:center;gap:15px;width:100%;padding:16px 18px;
  background:none;border:none;cursor:pointer;font-family:inherit;color:inherit}
/* the card's overflow:hidden clips an outset ring, so this one sits inside */
.cg-wifi-head:focus-visible{outline-offset:-6px;border-radius:14px}
.cg-wifi.open{transform:none}
.cg-wifi.open .cg-chev{transform:rotate(180deg);color:var(--cg-ink)}

.cg-wifi-body{width:100%;padding:4px 18px 16px;display:flex;flex-direction:column;gap:9px}

/* the one-tap connect action, sized like the link cards around it */
.cg-wifi-connect{display:flex;align-items:center;justify-content:center;gap:10px;
  width:100%;min-height:48px;padding:12px 16px;border:none;border-radius:14px;
  background:var(--cg-org);color:var(--cg-ink);font-family:inherit;
  font-size:15.5px;font-weight:800;cursor:pointer;
  transition:background .2s,transform .15s}
.cg-wifi-connect svg{width:20px;height:20px;flex:none}
.cg-wifi-connect:hover{background:#FF9B36}
.cg-wifi-connect:active{transform:scale(.98)}
.cg-wifi-row{display:flex;align-items:center;gap:10px;
  padding:11px 13px;background:var(--cg-cream);border-radius:12px}
.cg-wifi-lab{flex:none;width:5.4em;font-size:12.5px;font-weight:800;
  letter-spacing:.04em;text-transform:uppercase;color:var(--cg-muted)}
.cg-wifi-row code{flex:1;min-width:0;overflow-wrap:anywhere;
  font-family:inherit;font-size:15.5px;font-weight:700}
.cg-wifi-row button{position:relative;flex:none;padding:7px 13px 8px;border:none;
  border-radius:999px;background:var(--cg-org);color:var(--cg-ink);font-family:inherit;
  font-size:12.5px;font-weight:800;cursor:pointer;transition:background .2s,transform .15s}
/* the visual pill stays small; the finger gets the full 44px */
.cg-wifi-row button::after{content:"";position:absolute;inset:-7px;border-radius:inherit}
.cg-wifi-row button:hover{background:#FF9B36}
.cg-wifi-row button:active{transform:scale(.95)}
.cg-wifi-hint{font-size:13px;line-height:1.5;font-weight:500;color:var(--cg-muted)}

/* ── footer + language pill ───────────────────────────────────────────── */
.cg-foot{margin-top:auto;padding-top:6px;font-size:12.5px;font-weight:600;color:var(--cg-muted)}
.cg-foot a{transition:color .2s}
.cg-foot a:hover{color:var(--cg-ink)}

.cg-lang{position:absolute;z-index:2;top:clamp(14px,3vw,22px);right:clamp(14px,3vw,22px);
  display:flex;align-items:center;gap:2px;min-height:44px;padding:4px;
  background:#fff;border:1.5px solid var(--cg-line);border-radius:999px}
.cg-lang button{position:relative;padding:6px 10px 7px;border:none;border-radius:999px;
  background:none;cursor:pointer;font-family:inherit;font-size:12px;font-weight:800;
  color:var(--cg-muted);transition:background .2s,color .2s}
/* the pills stay small; each finger target stretches to the pill's 44px */
.cg-lang button::after{content:"";position:absolute;inset:-8px -1px;border-radius:inherit}
.cg-lang button:hover{color:var(--cg-ink)}
.cg-lang button.on{background:var(--cg-ink);color:#fff}

/* the pill anchors to the page, not the viewport */
.cg-main{position:relative}

/* ── the menu page ────────────────────────────────────────────────────
   A price list set like one: name, leader dots, figure. The two sticky
   rows — brand bar and category chips — keep wayfinding on a 240-item
   scroll without stealing screen from the dishes. */
.cg-menu{max-width:680px;margin-inline:auto;min-height:100svh}

.cg-menu-bar{position:sticky;top:0;z-index:6;display:flex;align-items:center;
  justify-content:space-between;gap:12px;min-height:58px;
  padding:8px clamp(16px,4vw,24px);background:var(--cg-cream);
  border-bottom:1.5px solid var(--cg-line)}
.cg-menu-back{display:inline-flex;align-items:center;gap:8px;
  font-weight:800;font-size:15.5px}
.cg-menu-back svg{width:18px;height:18px;flex:none}
/* the pill rides in the bar here, not the page corner */
.cg-menu-bar .cg-lang{position:static;min-height:40px}

.cg-menu-cats{position:sticky;top:58px;z-index:5;display:flex;gap:8px;
  overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;
  padding:10px clamp(16px,4vw,24px);background:var(--cg-cream);
  border-bottom:1.5px solid var(--cg-line)}
.cg-menu-cats::-webkit-scrollbar{display:none}
.cg-menu-cats a{flex:none;padding:8px 14px 9px;background:#fff;
  border:1.5px solid var(--cg-line);border-radius:999px;
  font-size:13px;font-weight:800;white-space:nowrap;text-transform:capitalize;
  transition:border-color .2s,background .2s}
.cg-menu-cats a:hover{border-color:var(--cg-ink)}

.cg-menu-body{padding:clamp(20px,4vw,30px) clamp(16px,4vw,24px) clamp(30px,6vw,44px)}
.cg-menu-title{font-family:var(--font-georgian),sans-serif;font-weight:900;
  font-size:clamp(26px,6vw,32px);letter-spacing:-.02em}
.cg-menu-tagline{margin-top:4px;font-size:14.5px;font-weight:700;color:var(--cg-muted)}

.cg-menu-sec{margin-top:clamp(26px,5vw,36px);scroll-margin-top:118px}

/* photo banner, hotlinked from the restaurant's menu site; the ink panel
   underneath is the whole design if the photo ever fails to load */
.cg-menu-banner{display:flex;align-items:flex-end;min-height:clamp(110px,26vw,150px);
  border-radius:16px;overflow:hidden;background-color:var(--cg-ink);
  background-size:cover;background-position:center}
.cg-menu-banner h2{padding:12px 16px 13px;color:#fff;
  font-size:clamp(18px,4.4vw,22px);font-weight:800;letter-spacing:.01em;
  text-shadow:0 1px 8px rgba(0,0,0,.45)}

.cg-menu-legend{margin-top:10px;font-size:13px;font-weight:700;color:var(--cg-muted)}

/* the printed menu's sub-sections: Salads, Soups, a winery… */
.cg-mg{display:flex;align-items:center;gap:12px;margin-top:clamp(18px,4vw,24px);
  font-size:13.5px;font-weight:900;letter-spacing:.05em;text-transform:uppercase}
.cg-mg::after{content:"";flex:1;height:1.5px;background:var(--cg-line)}
.cg-mg-note{margin-top:4px;font-size:12.5px;font-weight:600;color:var(--cg-muted)}

.cg-mi{padding:13px 0;border-bottom:1px dashed var(--cg-line)}
.cg-mi-main{display:flex;align-items:baseline;gap:10px}
.cg-mi-name{font-weight:700;font-size:15.5px;line-height:1.35}
.cg-mi-dots{flex:1;min-width:16px;height:1px;transform:translateY(-4px);
  background:repeating-linear-gradient(90deg,#CFC8BA 0 3px,transparent 3px 8px)}
.cg-mi-price{font-weight:800;font-size:15.5px;white-space:nowrap;
  font-variant-numeric:tabular-nums}
.cg-mi-was{margin-right:7px;font-weight:600;color:var(--cg-muted)}
.cg-mi-desc{margin-top:4px;font-size:13.5px;line-height:1.45;font-weight:500;
  color:var(--cg-muted);max-width:52ch}

/* globals paints bare <footer> as the site's dark band — not here */
footer.cg-menu-end{background:none;color:inherit;padding-block:0}
.cg-menu-end{margin-top:clamp(28px,5vw,38px);text-align:center}
.cg-menu-note{font-size:13.5px;font-weight:600;color:var(--cg-muted)}
.cg-menu-allergy{margin-top:12px;margin-inline:auto;max-width:56ch;
  font-size:12.5px;line-height:1.5;font-weight:500;color:var(--cg-muted)}
.cg-menu-phone{margin-top:14px}
.cg-menu-phone a{display:inline-flex;align-items:center;gap:8px;min-height:44px;
  padding:0 16px;border:1.5px solid var(--cg-line);border-radius:999px;
  background:#fff;font-weight:800;font-size:14.5px;
  font-variant-numeric:tabular-nums;transition:border-color .2s}
.cg-menu-phone a:hover{border-color:var(--cg-ink)}
.cg-menu-phone svg{width:16px;height:16px;flex:none}

/* focus: one visible ring, ink on cream, everywhere */
.cg :focus-visible{outline:3px solid var(--cg-teal);outline-offset:3px}

@keyframes cg-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}

@media (prefers-reduced-motion:reduce){
  .cg-head,.cg-links>*{animation:none}
  a.cg-link:hover,.cg-addr:hover{transform:none}
}

/* phones: the three-segment pill needs its own row above the badge */
@media (max-width:520px){
  .cg-head{margin-top:34px}
}

@media (max-width:360px){
  .cg-txt b{font-size:15.5px}
  .cg-txt small{font-size:12.5px}
  .cg-ico{width:42px;height:42px}
  .cg-wifi-lab{width:4.8em}
  /* Копировать is the longest word on the card — keep the rows on one line */
  .cg-wifi-row{gap:8px;padding:11px 10px}
  .cg-wifi-row button{padding:7px 10px 8px;font-size:12px}
}
```

---

### `app/(client)/chito-gvrito/wifi.mobileconfig/route.ts`

```ts
import { LINKS } from '../config'

/* iOS can't join a network from a web page, but it can install a Wi-Fi
   configuration profile: Safari downloads this file, the guest taps
   Install once, and the phone joins (and rejoins) the network on its own.
   Android never hits this route — the page sends it to Wi-Fi settings
   with the password already on the clipboard. */

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function GET() {
  if (!LINKS.wifi) return new Response('Not found', { status: 404 })

  const ssid = escapeXml(LINKS.wifi.ssid)
  const password = escapeXml(LINKS.wifi.password)

  // fixed UUIDs on purpose: reinstalling replaces the profile instead of stacking
  const profile = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadContent</key>
  <array>
    <dict>
      <key>AutoJoin</key>
      <true/>
      <key>EncryptionType</key>
      <string>WPA</string>
      <key>HIDDEN_NETWORK</key>
      <false/>
      <key>SSID_STR</key>
      <string>${ssid}</string>
      <key>Password</key>
      <string>${password}</string>
      <key>PayloadDescription</key>
      <string>Wi-Fi (${ssid})</string>
      <key>PayloadDisplayName</key>
      <string>Chito Gvrito Wi-Fi</string>
      <key>PayloadIdentifier</key>
      <string>ge.qrebi.chito-gvrito.wifi</string>
      <key>PayloadType</key>
      <string>com.apple.wifi.managed</string>
      <key>PayloadUUID</key>
      <string>7B1A4E62-9C3D-4F5A-8E21-C0FFEE000001</string>
      <key>PayloadVersion</key>
      <integer>1</integer>
    </dict>
  </array>
  <key>PayloadDescription</key>
  <string>ჩიტო გვრიტოს Wi-Fi · Chito Gvrito Wi-Fi</string>
  <key>PayloadDisplayName</key>
  <string>Chito Gvrito Wi-Fi</string>
  <key>PayloadIdentifier</key>
  <string>ge.qrebi.chito-gvrito</string>
  <key>PayloadRemovalDisallowed</key>
  <false/>
  <key>PayloadType</key>
  <string>Configuration</string>
  <key>PayloadUUID</key>
  <string>3F8D2C17-65AB-4D90-B4E7-C0FFEE000002</string>
  <key>PayloadVersion</key>
  <integer>1</integer>
</dict>
</plist>
`

  // no Content-Disposition on purpose: `attachment` makes some iOS versions
  // save the profile to Files instead of opening the installer prompt
  return new Response(profile, {
    headers: {
      'Content-Type': 'application/x-apple-aspen-config; charset=utf-8',
    },
  })
}
```

---

### `app/(client)/chito-gvrito/menu/page.tsx`

```tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { T3 } from '../t3'
import LangSwitch from '../LangSwitch'
import menuData from './menu-data.json'

/* The full menu — 12 categories, 240 dishes — transcribed from the
   restaurant's own printed menu (the two PDFs behind chito-gvrito-menu
   .vercel.app; the category photos in public/chito-gvrito/img/ come from
   there too, recut to the banner strip).
   menu-data.json is the only thing to touch when a dish or price changes.
   Russian: hand-written for categories and notes; dishes fall back to
   English unless a verified translation exists in the data. */

export const metadata: Metadata = {
  title: 'მენიუ · Chito Gvrito Menu',
  description:
    'ჩიტო გვრიტოს სრული მენიუ — კერძები, ღვინო და ფასები. The full Chito Gvrito menu. Полное меню.',
}

type MenuItem = {
  ka: string
  en: string
  ru?: string
  dka?: string
  den?: string
  dru?: string
  price: string
  was?: string
  group?: string
  gnote_ka?: string
  gnote_en?: string
}

type MenuCat = {
  id: string
  ka: string
  en: string
  ru: string
  group: 'food' | 'drinks'
  note_ka?: string
  note_en?: string
  note_ru?: string
  blurb_ka?: string
  blurb_en?: string
  blurb_ru?: string
  items: MenuItem[]
}

type MenuData = {
  restaurant: Record<string, string>
  categories: MenuCat[]
}

const { restaurant: R, categories: MENU } = menuData as MenuData

/* Category photos are served from this repo; if one ever goes missing
   the banner degrades to the plain ink panel underneath. */
const PHOTO_BASE = '/chito-gvrito/img'

/* Sub-group labels arrive as one "ქართული / English" string; Russian for
   them lives here so the data file stays a faithful transcription. */
const GROUP_RU: Record<string, string> = {
  'Vodka': 'Водка', 'Brandy': 'Бренди', 'Sides': 'Гарниры', 'Platters': 'Доски',
  'Desserts': 'Десерты', 'Vermouth': 'Вермут', 'Whiskey': 'Виски', 'Fish': 'Рыба',
  'Cocktails': 'Коктейли', 'Liquor': 'Ликёры', 'Beer': 'Пиво',
  'Beer Snacks': 'Закуски к пиву', 'Skewers & Grill': 'Шашлыки и гриль',
  'Pasta': 'Паста', 'Pizza': 'Пицца', 'Salads': 'Салаты',
  'Royal Dish': 'Фирменные блюда', 'Sauces': 'Соусы', 'Steaks': 'Стейки',
  'Sushi': 'Суши', 'Tequila': 'Текила', 'Coffee': 'Кофе',
  'Tea & Hot Drinks': 'Чай и горячие напитки', 'Draft': 'Разливное',
  'Draft Wine': 'Разливное вино', 'Hookah': 'Кальян',
  'Sparkling Wine': 'Игристое вино', 'Hot Dishes': 'Горячие блюда',
  'Soups': 'Супы', 'Chacha': 'Чача', 'Khachapuri & Bread': 'Хачапури и выпечка',
  'Khinkali & Appetizers': 'Хинкали и закуски',
  // wineries, transliterated
  'Georgian Sun': 'Джорджиан Сан', "Gio's Marani": 'Гиос Марани',
  "Gurashvili's Family Vineyards": 'Виноградники семьи Гурашвили',
  'Vazisubani Estate': 'Вазисубани Эстейт', 'Vardzia Terassa': 'Вардзиа Терраса',
  'Winiveria': 'Виниверия', 'Royal Khvanchkara': 'Роял Хванчкара',
  "Friends' Wine": 'Френдс Вайн', 'Kindzmarauli Marani': 'Киндзмараули Марани',
  'Shumi': 'Шуми',
}

const GNOTE_RU: Record<string, string> = {
  'All cocktails 25 GEL': 'Все коктейли — 25 лари',
  '0.5 L bottle': 'Бутылка 0,5 л',
  'Minimum 5 khinkali of the same variety': 'Минимум 5 хинкали одного вида',
}

type SubGroup = { key: string; ka: string; en: string; ru: string; gnote?: MenuItem; items: MenuItem[] }

/* Fold a category's flat item list into its printed sub-sections
   (Salads, Soups, a winery…), keeping the menu's own order. */
function subGroups(items: MenuItem[]): SubGroup[] {
  const out: SubGroup[] = []
  for (const it of items) {
    const key = it.group ?? ''
    let g = out[out.length - 1]
    if (!g || g.key !== key) {
      const [ka, en = ''] = key.split(' / ')
      g = { key, ka, en: en || ka, ru: GROUP_RU[en] ?? en ?? ka, items: [] }
      out.push(g)
    }
    if (!g.gnote && it.gnote_en) g.gnote = it
    g.items.push(it)
  }
  return out
}

export default function MenuPage() {
  return (
    <main className="cg-menu">
      <header className="cg-menu-bar">
        <Link className="cg-menu-back" href="/chito-gvrito">
          <BackIcon />
          <span lang="ka">ჩიტო გვრიტო</span>
        </Link>
        <LangSwitch />
      </header>

      <nav className="cg-menu-cats" aria-label="მენიუს კატეგორიები">
        {MENU.map((c) => (
          <a key={c.id} href={`#cat-${c.id}`}>
            <T3 ka={c.ka} en={c.en} ru={c.ru} />
          </a>
        ))}
      </nav>

      <div className="cg-menu-body">
        <h1 className="cg-menu-title"><T3 ka="მენიუ" en="Menu" ru="Меню" /></h1>
        <p className="cg-menu-tagline">
          <T3 ka={R.tagline_ka} en={R.tagline_en} ru={R.tagline_ru} />
        </p>

        {MENU.map((c) => (
          <section key={c.id} id={`cat-${c.id}`} className="cg-menu-sec">
            <div
              className="cg-menu-banner"
              style={{
                backgroundImage:
                  `linear-gradient(180deg,rgba(20,18,14,0) 32%,rgba(20,18,14,.78)),url(${PHOTO_BASE}/${c.id}.webp)`,
              }}
            >
              <h2><T3 ka={c.ka} en={c.en} ru={c.ru} /></h2>
            </div>

            {c.note_ka && (
              <p className="cg-menu-legend">
                <T3 ka={c.note_ka} en={c.note_en || c.note_ka} ru={c.note_ru || c.note_en || c.note_ka} />
              </p>
            )}

            {subGroups(c.items).map((g) => (
              <div key={c.id + g.key}>
                {g.ka && (
                  <h3 className="cg-mg">
                    <T3 ka={g.ka} en={g.en} ru={g.ru} />
                  </h3>
                )}
                {g.gnote && (
                  <p className="cg-mg-note">
                    <T3
                      ka={g.gnote.gnote_ka!}
                      en={g.gnote.gnote_en!}
                      ru={GNOTE_RU[g.gnote.gnote_en!] ?? g.gnote.gnote_en!}
                    />
                  </p>
                )}
                <ul>
                  {g.items.map((it, j) => (
                    <li key={it.ka + j} className="cg-mi">
                      <div className="cg-mi-main">
                        <span className="cg-mi-name"><T3 ka={it.ka} en={it.en} ru={it.ru || it.en} /></span>
                        <span className="cg-mi-dots" aria-hidden="true" />
                        <span className="cg-mi-price">
                          {it.was && <s className="cg-mi-was">{it.was}</s>}
                          {it.price} ₾
                        </span>
                      </div>
                      {it.dka && (
                        <p className="cg-mi-desc">
                          <T3 ka={it.dka} en={it.den || it.dka} ru={it.dru || it.den || it.dka} />
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}

        <footer className="cg-menu-end">
          <p className="cg-menu-note">
            <T3 ka={R.vat_note_ka} en={R.vat_note_en} ru={R.vat_note_ru} />
            {' · '}
            <T3
              ka="ფასები მითითებულია ლარში (₾)"
              en="Prices are in Georgian lari (₾)"
              ru="Цены указаны в лари (₾)"
            />
          </p>
          <p className="cg-menu-allergy">
            <T3 ka={R.allergy_ka} en={R.allergy_en} ru={R.allergy_ru} />
          </p>
          <p className="cg-menu-phone">
            <a href={`tel:+995${R.phone}`}>
              <PhoneIcon />
              <span>{R.phone_display}</span>
            </a>
          </p>
        </footer>
      </div>
    </main>
  )
}

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
      strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
    </svg>
  )
}
```

---

### `app/(client)/chito-gvrito/menu/menu-data.json`

```json
{
 "restaurant": {
  "name_ka": "ჩიტო გვრიტო",
  "name_en": "Chito Gvrito",
  "tagline_ka": "ქართული ღვინის რესტორანი",
  "tagline_en": "Georgian Wine Restaurant",
  "address_ka": "თბილისი, სიონის ქ. 8",
  "address_en": "Tbilisi, Sioni St. 8",
  "phone": "557574114",
  "phone_display": "557 574 114",
  "facebook": "ჩიტო გვრიტო • Chito Gvrito",
  "vat_note_ka": "ფასები მოიცავს დღგ-ს",
  "vat_note_en": "Price includes VAT",
  "allergy_ka": "ძვირფასო მომხმარებელო! თუ გაქვთ ალერგიის გამომწვევ და მომატებული მგრძნობელობის მქონე პროდუქტზე რეაქცია, გთხოვთ აცნობოთ მომსახურე პერსონალს.",
  "allergy_en": "Dear customer! Please communicate to our staff member if you are allergic or sensitive to any food products.",
  "tagline_ru": "Грузинский винный ресторан",
  "address_ru": "Тбилиси, ул. Сиони 8",
  "vat_note_ru": "Цены включают НДС",
  "allergy_ru": "Дорогой гость! Если у вас есть аллергия или повышенная чувствительность к каким-либо продуктам, пожалуйста, сообщите об этом персоналу."
 },
 "categories": [
  {
   "id": "breakfast",
   "ka": "საუზმე",
   "en": "Breakfast",
   "group": "food",
   "items": [
    {
     "ka": "კონტინენტალი",
     "en": "Continental",
     "dka": "კვერცხი, საქონლის სოსისი, ყველი, პომიდორი, კიტრი, კარაქი, თაფლი",
     "den": "Egg, beef sausage, cheese, tomato, cucumber, butter, honey",
     "price": "28.00",
     "ru": "Континентальный"
    },
    {
     "ka": "ბენედიქტი",
     "en": "Benedict",
     "dka": "კვერცხი, ფრანგული სოუსი, ბეკონი",
     "den": "Egg, French sauce, bacon",
     "price": "19.00",
     "ru": "Бенедикт",
     "dru": "Яйцо, французский соус, бекон"
    },
    {
     "ka": "ომლეტი",
     "en": "Omelette",
     "dka": "კვერცხი, ბეკონი და ყველი",
     "den": "Egg, bacon and cheese",
     "price": "19.00",
     "ru": "Омлет",
     "dru": "Яйцо, бекон и сыр"
    },
    {
     "ka": "შემწვარი სულგუნი კეცზე",
     "en": "Fried Sulguni (Cheese)",
     "dka": "",
     "den": "",
     "price": "26.00"
    },
    {
     "ka": "ქართული საუზმე",
     "en": "Georgian Breakfast",
     "dka": "პომიდორი, ხახვი, ნიორი, ყველი, კვერცხი, მწვანილი",
     "den": "Tomato, onion, garlic, cheese, egg, herbs",
     "price": "21.00"
    }
   ],
   "ru": "Завтрак"
  },
  {
   "id": "start",
   "ka": "დასაწყისი",
   "en": "To Start",
   "group": "food",
   "items": [
    {
     "ka": "საფირმო ყველის დაფა",
     "en": "Cheese Platter",
     "dka": "იმერული ყველი, სულგუნი, შებოლილი სულგუნი, გაუდა, პარმეზანი, თაფლი",
     "den": "Imeretian cheese, sulguni cheese, smoked sulguni, gauda, parmesan, honey",
     "price": "37.00",
     "group": "დაფები / Platters"
    },
    {
     "ka": "ქართული ყველის დაფა",
     "en": "Georgian Cheese Platter",
     "dka": "იმერული ყველი, სულგუნი, შებოლილი სულგუნი",
     "den": "Imeretian cheese, sulguni cheese, smoked sulguni",
     "price": "27.00",
     "group": "დაფები / Platters"
    },
    {
     "ka": "რაჭული ლორი მოხარშული კარტოფილით",
     "en": "Traditional Racha Ham With Boiled Potatoes",
     "dka": "",
     "den": "",
     "price": "29.00",
     "group": "დაფები / Platters"
    },
    {
     "ka": "ფხალის ასორტი",
     "en": "Trio Assort Of Pkhali",
     "dka": "ისპანახის ფხალი, სუნელები, ნიგვზის შიგთავსი, ბროწეულის მარცვლები",
     "den": "Three kinds of traditional vegetable appetizers: bell pepper, eggplant, spinach, herbs, seasoned with spices and walnuts, topped with pomegranate",
     "price": "30.00",
     "group": "დაფები / Platters",
     "ru": "Ассорти пхали"
    },
    {
     "ka": "კიტრის და პომიდვრის სალათი კახური ზეთით ან ნიგვზით",
     "en": "Georgian Salad With Kakhetian Oil Or With Walnut",
     "dka": "კიტრი, პომიდორი, ოხრახუში, ნიახური ხახვი, კახური ზეთით ან ნიგვზით",
     "den": "Cucumber, tomato, parsley, red onion, kakhetian oil or with walnut",
     "price": "16.00 / 18.00",
     "group": "სალათები / Salads"
    },
    {
     "ka": "ბერძნული სალათი",
     "en": "Greek Salad",
     "dka": "კიტრი, პომიდორი, სალათის ფურცელი, ზეთისხილი, ფეტა",
     "den": "Cucumber, tomato, lettuce, olive, feta",
     "price": "24.00",
     "group": "სალათები / Salads",
     "ru": "Греческий салат"
    },
    {
     "ka": "ცეზარი ქათმით / კრევეტით / ორაგულით",
     "en": "Caesar With Chicken / Shrimps / Salmon",
     "dka": "ქათმის ხორცი / კრევეტი / ორაგული, სალათის ფოთოლი, ცეზარ დრესინგი, პარმეზანი",
     "den": "Chicken / shrimp / salmon, lettuce, caesar dressing, parmesan",
     "price": "28.00 / 31.00 / 33.00",
     "group": "სალათები / Salads"
    },
    {
     "ka": "გოგრის ტკბილი სალათი",
     "en": "Sweet Pumpkin Salad",
     "dka": "გოგრა, თაფლი, ნიგოზი, სალათის ფოთოლი, გარგარის ჩირი, მწვანე ვაშლი",
     "den": "Pumpkin, honey, walnuts, lettuce, dried apricot, green apple",
     "price": "24.00",
     "group": "სალათები / Salads"
    },
    {
     "ka": "მწნილის ასორტი",
     "en": "Assorted Pickles",
     "dka": "კიტრი, წიწაკა, წითელი და თეთრი კომბოსტო",
     "den": "Cucumber, pepper, red and white cabbage",
     "price": "15.00",
     "group": "სალათები / Salads"
    },
    {
     "ka": "ხინკალი",
     "en": "Khinkali",
     "dka": "კალაქური / სოკო / ყველი",
     "den": "Classical / mushroom / cheese",
     "price": "2.50",
     "group": "ხინკალი და აპეტაიზერი / Khinkali & Appetizers",
     "gnote_ka": "მინიმუმ 5 ცალი ხინკალი ერთი სახეობის",
     "gnote_en": "Minimum 5 khinkali of the same variety"
    },
    {
     "ka": "ხინკალი საქონლის / ხინკალი ბატკნის",
     "en": "Khinkali Beef / Lamb",
     "dka": "",
     "den": "",
     "price": "3.00",
     "group": "ხინკალი და აპეტაიზერი / Khinkali & Appetizers",
     "gnote_ka": "მინიმუმ 5 ცალი ხინკალი ერთი სახეობის",
     "gnote_en": "Minimum 5 khinkali of the same variety"
    },
    {
     "ka": "შემწვარი ხინკალი (6 ცალი)",
     "en": "Fried Khinkali (6 Ones)",
     "dka": "კალაქური / სოკო",
     "den": "Classical / mushroom",
     "price": "20.00",
     "group": "ხინკალი და აპეტაიზერი / Khinkali & Appetizers",
     "gnote_ka": "მინიმუმ 5 ცალი ხინკალი ერთი სახეობის",
     "gnote_en": "Minimum 5 khinkali of the same variety"
    },
    {
     "ka": "სოკო კეცზე",
     "en": "Mushroom In The Clay Pot",
     "dka": "ქამა სოკო, სულგუნი",
     "den": "Mushroom, sulguni cheese",
     "price": "22.00",
     "group": "ხინკალი და აპეტაიზერი / Khinkali & Appetizers",
     "gnote_ka": "მინიმუმ 5 ცალი ხინკალი ერთი სახეობის",
     "gnote_en": "Minimum 5 khinkali of the same variety",
     "ru": "гриб на Кетси"
    },
    {
     "ka": "ქათამი ბაჟეში",
     "en": "Chicken With Walnut Sauce",
     "dka": "შემწვარი ქათმის ხორცი, ნიგოზი",
     "den": "Fried chicken meat, walnuts",
     "price": "20.00",
     "group": "ხინკალი და აპეტაიზერი / Khinkali & Appetizers",
     "gnote_ka": "მინიმუმ 5 ცალი ხინკალი ერთი სახეობის",
     "gnote_en": "Minimum 5 khinkali of the same variety",
     "ru": "Курица в мешке"
    },
    {
     "ka": "საფირმო ხაში „სარკე\"",
     "en": "Khashi",
     "dka": "საქონლის ფაშვი, რძოქი, ნიორი, გახეხილი შოთის პური",
     "den": "Beef tripe soup, roasted bread",
     "price": "20.00",
     "group": "წვნიანი / Soups"
    },
    {
     "ka": "ჩიხირთმა",
     "en": "Chikhirtma",
     "dka": "ქათმის ხორცი, ქათმის ბულიონი, ხორბლის ფქვილი, კვერცხი, კარაქი, ძმარი",
     "den": "Chicken, chicken broth, wheat flour, eggs, butter, vinegar",
     "price": "19.00",
     "group": "წვნიანი / Soups",
     "ru": "Чихиртма"
    },
    {
     "ka": "სუპხარჩო",
     "en": "Kharcho Soup",
     "dka": "საქონლის ხორცი, ბრინჯი, პომიდორი, ქინძი, ოხრახუში, ხახვი",
     "den": "Beef, rice, tomato, coriander, parsley, onion",
     "price": "23.00",
     "group": "წვნიანი / Soups",
     "ru": "Суп харчо"
    },
    {
     "ka": "პელმენი ქოთანში",
     "en": "Dumplings In A Pot",
     "dka": "ცომი, არაჟანი, შერეული ფარში",
     "den": "Little dumplings with meat in sour cream",
     "price": "21.00",
     "group": "წვნიანი / Soups"
    },
    {
     "ka": "უკრაინული ბორში",
     "en": "Ukrainian Borsch",
     "dka": "კომბოსტო, საქონლის ხორცი, ქინძი, ოხრახუში, ძმარი",
     "den": "Cabbage, beef, coriander, parsley, vinegar",
     "price": "19.00",
     "group": "წვნიანი / Soups",
     "ru": "Украинский борщ"
    },
    {
     "ka": "სოკოს კრემსუპი",
     "en": "Mushroom Cream-Soup",
     "dka": "სოკო, ნაღები",
     "den": "Mushroom, cream",
     "price": "18.00",
     "group": "წვნიანი / Soups"
    },
    {
     "ka": "ბოსტნეულის სუპი",
     "en": "Vegetable Soup",
     "dka": "ბროკოლი, ბულგარული, კაბაჩი, სტაფილო, ხახვი, სოკო",
     "den": "Broccoli, bell pepper, zucchini, carrot, onion, mushroom",
     "price": "18.00",
     "group": "წვნიანი / Soups",
     "ru": "овощной суп"
    },
    {
     "ka": "ისპანახის კრემსუპი",
     "en": "Spinach Cream-Soup",
     "dka": "ისპანახი, ნაღები",
     "den": "Spinach, cream",
     "price": "19.00",
     "group": "წვნიანი / Soups"
    }
   ],
   "ru": "Закуски"
  },
  {
   "id": "georgian",
   "ka": "ქართული კერძები",
   "en": "Georgian Kitchen",
   "group": "food",
   "items": [
    {
     "ka": "ლობიო ქოთანში",
     "en": "Beans (Lobio) In A Pot",
     "dka": "მჭადი, მწნილის მიქსი",
     "den": "Corn bread, pickled mix",
     "price": "22.00",
     "group": "ცხელი კერძები / Hot Dishes"
    },
    {
     "ka": "ლობიო ქოთანში ლორით",
     "en": "Beans With Ham In The Pot",
     "dka": "მჭადი, მწნილის მიქსი, რაჭული ლორი",
     "den": "Corn bread, pickled mix, Rachuli Ham",
     "price": "24.00",
     "group": "ცხელი კერძები / Hot Dishes"
    },
    {
     "ka": "ხბოს ჩაშუშული",
     "en": "Chashushuli With Veal",
     "dka": "ხბოს ხორცი, პომიდორი, ქინძი, ოხრახუში, ხახვი",
     "den": "Veal, tomato, coriander and parsley, onion",
     "price": "31.00",
     "group": "ცხელი კერძები / Hot Dishes",
     "ru": "Телятина тушеная",
     "dru": "Телятина, помидоры, кориандр, петрушка, лук"
    },
    {
     "ka": "იმერული კუპატი კეცზე",
     "en": "Imeretian Kupati On The Clay Pot",
     "dka": "ღორის ხორცი",
     "den": "Pork sausage",
     "price": "24.00",
     "group": "ცხელი კერძები / Hot Dishes",
     "ru": "Купати на кеци"
    },
    {
     "ka": "მეგრული ხარჩო ნიგვზით და ელარჯის ბურთულებით",
     "en": "Megrelian Kharcho With Walnuts And Elarji Balls",
     "dka": "ღერღილი, სულგუნი, ხბოს ხორცი, ნიგოზი",
     "den": "Corn, sulguni, veal, walnut",
     "price": "30.00",
     "group": "ცხელი კერძები / Hot Dishes"
    },
    {
     "ka": "ოჯახური ღორის / ბატკანი / ხბო",
     "en": "Ojakhuri Pork / Lamb / Veal",
     "dka": "კარტოფილი, ბულგარული, ნიორი, ღორის ხორცი, ხახვი",
     "den": "Potato, bell pepper, garlic, pork, onion",
     "price": "25.00 / 30.00 / 28.00",
     "group": "ცხელი კერძები / Hot Dishes"
    },
    {
     "ka": "აჯაფსანდალი",
     "en": "Adjapsandali",
     "dka": "შემწვარი ბადრიჯანი, ბულგარული წიწაკა, ხახვი, ნიორი, პომიდორი, სუნელები",
     "den": "Grill eggplant, bell pepper, garlic, Georgian herbs, onion, tomato",
     "price": "18.00",
     "group": "ცხელი კერძები / Hot Dishes",
     "ru": "Аджапсандал"
    },
    {
     "ka": "ტოლმა ვაზის ფოთოლში (5 ცალი)",
     "en": "Tolma In Grape Leaves (5 Ones)",
     "dka": "ვაზის ფოთოლში შეხვეული ღორისა და საქონლის ფარშით, მაწვნის და ნიგვზის სოუსით",
     "den": "Grape leaves stuffed with ground beef and pork, with yogurt and garlic sauce",
     "price": "20.00",
     "group": "ცხელი კერძები / Hot Dishes"
    },
    {
     "ka": "აფხაზურა თაშმიჯაბის გარნირით",
     "en": "Abkhazura With Tashmijab Garnish",
     "dka": "აფხაზურა, კარტოფილის პიურე, სულგუნი",
     "den": "Beef sausage, potato puree, Sulguni",
     "price": "29.00",
     "group": "ცხელი კერძები / Hot Dishes"
    },
    {
     "ka": "შქმერული",
     "en": "Shkmeruli",
     "dka": "კეცზე შემწვარი ქათამი ნიგვზის სოუსში",
     "den": "Oven roasted chicken, cooked in traditional garlic sauce served in clay plate",
     "price": "29.00",
     "group": "ცხელი კერძები / Hot Dishes",
     "ru": "Шкмерули"
    },
    {
     "ka": "ბატკნის ჩაქაფული",
     "en": "Chaqapuli With Lamb",
     "dka": "თეთრ ღვინოში მოხარშული ბატკანი, ტარხუნით, პიტნით, დაფნის ფოთლით",
     "den": "Lamb chunks cooked in white wine, tarragon, mint, bay leaf",
     "price": "34.00",
     "group": "ცხელი კერძები / Hot Dishes"
    },
    {
     "ka": "შემწვარი მთლიანი ქათამი (ტაბაკა)",
     "en": "Whole Roasted Chicken",
     "dka": "შემწვარი ქათამი ტყემლით",
     "den": "Fried chicken with tkemali sauce",
     "price": "29.00",
     "group": "ცხელი კერძები / Hot Dishes"
    },
    {
     "ka": "ღორის ნეკნი (2 კგ) ბარბექიუს სოუსში (3/4 პერსონაზე)",
     "en": "Pork Ribs (2 Kg) With Barbecue Sauce (3/4 Per Person)",
     "dka": "ქათმის ფრთები (6 ცალი) ბარბექიუს სოუსით, მექსიკური კარტოფილი, მწნილის მიქსი, მექსიკური სოუსი, ბარბექიუს სოუსი, აზიური სოუსი",
     "den": "Chicken wings (6 pieces) with barbecue, Mexican fries, pickle mix, Mexican sauce, barbecue sauce, Asian sauce",
     "price": "109.00",
     "group": "საფირმო კერძი / Royal Dish"
    },
    {
     "ka": "გრილზე შემწვარი ბატკნის ნეკნები (2-3 პერსონაზე)",
     "en": "Grilled Lamb Ribs (2-3 People)",
     "dka": "ბატკნის ნეკნები დაგრილული ბოსტნეულით, ბრინჯით, თაშმიჯაბთან და საპეც სოუსთან ერთად",
     "den": "Lamb ribs, grilled vegetables, rice, mashed potatoes with special sauce",
     "price": "119.00",
     "group": "საფირმო კერძი / Royal Dish"
    },
    {
     "ka": "მეცხვარის სადილი (4-5 პერსონაზე)",
     "en": "Shepherd's Dinner (4-5 People)",
     "dka": "შემწვარი ბატკნის ბარკალი 2კგ საფირმო სოუსში, გრილზე შემწვარი საქონლის სუკი, შემწვარი ბატკნის ხინკალი 5 ცალი, ცოცხალი ბოსტნეული, 3 სახეობის სოუსი",
     "den": "Baked lamb shank 2 kg in special sauce, grilled beef tenderloin, fried lamb khinkali 5 ones, fresh vegetables, 3 sauces",
     "price": "229.00",
     "group": "საფირმო კერძი / Royal Dish"
    }
   ],
   "ru": "Грузинские блюда"
  },
  {
   "id": "grill",
   "ka": "გრილი და სტეიკი",
   "en": "Grill & Steak",
   "group": "food",
   "items": [
    {
     "ka": "მწვადის დაფა",
     "en": "Mtsvadi Board",
     "dka": "შამფურზე შემწვარი ოთხი სახეობის მწვადი: ღორი, ქათამი, ხბო, ბატკანი, კარტოფილი ფრი, ბოსტნეულის ასორტი",
     "den": "Grilled pork, chicken, veal, lamb, french fries, vegetable assorty",
     "price": "109.00",
     "group": "მწვადი და გრილი / Skewers & Grill",
     "ru": "Доска для барбекю"
    },
    {
     "ka": "ქათმის მწვადი",
     "en": "Chicken BBQ",
     "dka": "შამფურზე შემწვარი ქათმის ხორცი",
     "den": "Charcoal grilled chicken meat",
     "price": "21.00",
     "group": "მწვადი და გრილი / Skewers & Grill",
     "ru": "Куриный шашлык"
    },
    {
     "ka": "ღორის მწვადი",
     "en": "Pork BBQ",
     "dka": "შამფურზე შემწვარი ღორის მწვადი",
     "den": "Charcoal grilled pork meat",
     "price": "24.00",
     "group": "მწვადი და გრილი / Skewers & Grill",
     "ru": "шашлык из свинины"
    },
    {
     "ka": "ხბოს მწვადი",
     "en": "Veal BBQ",
     "dka": "შამფურზე შემწვარი ხბოს ხორცი",
     "den": "Charcoal grilled veal meat",
     "price": "29.00",
     "group": "მწვადი და გრილი / Skewers & Grill",
     "ru": "Шашлык из телятины"
    },
    {
     "ka": "ბატკნის მწვადი",
     "en": "Lamb BBQ",
     "dka": "შამფურზე შემწვარი ბატკნის ხორცი",
     "den": "Charcoal grilled lamb",
     "price": "33.00",
     "group": "მწვადი და გრილი / Skewers & Grill",
     "ru": "Шашлык из баранины"
    },
    {
     "ka": "ორაგულის მწვადი",
     "en": "Salmon BBQ",
     "dka": "შამფურზე შემწვარი ორაგული",
     "den": "Charcoal grilled salmon",
     "price": "45.00",
     "group": "მწვადი და გრილი / Skewers & Grill"
    },
    {
     "ka": "ქაბაბი ქათმის / ქაბაბი შერეული / ბატკნის",
     "en": "Kebab Chicken / Kebab Mixed / Lamb",
     "dka": "",
     "den": "",
     "price": "23.00 / 24.00 / 27.00",
     "group": "მწვადი და გრილი / Skewers & Grill"
    },
    {
     "ka": "ქათმის ფრთები (12 ცალი)",
     "en": "Chicken Wings (12 Ones)",
     "dka": "შემწვარი ქათმის ფრთები ბარბექიუს სოუსში, ლურჯი ყველის სოუსით, კვერცხი",
     "den": "Fried chicken wings in barbeque sauce with blue-cheese sauce, egg",
     "price": "29.00",
     "group": "მწვადი და გრილი / Skewers & Grill"
    },
    {
     "ka": "ბურგერი და ფრი",
     "en": "Burger And French Fries",
     "dka": "საქონლის ხორცი, კიტრის მწნილი, პომიდორი, ყველი გაუდა, განსაკუთრებული სოუსი",
     "den": "Beef, pickled cucumber, tomato, gouda cheese, special sauce",
     "price": "29.00",
     "group": "მწვადი და გრილი / Skewers & Grill",
     "ru": "Бургер и картофель фри"
    },
    {
     "ka": "ყველის ჩხირები პიტნის სოუსით",
     "en": "Cheese Sticks With Mint Sauce",
     "dka": "სულგუნი, პიტნის სოუსი",
     "den": "Sulguni, mint sauce",
     "price": "29.00",
     "group": "მწვადი და გრილი / Skewers & Grill"
    },
    {
     "ka": "საქონლის სტეიკი დაგრილული ბოსტნეულით და სოკოს სოუსით",
     "en": "Beef Steak With Grilled Vegetables And Mushroom Sauce",
     "dka": "",
     "den": "",
     "price": "55.00",
     "group": "სტეიკები / Steaks"
    },
    {
     "ka": "ღორის ხორცის სტეიკი",
     "en": "Pork Steak",
     "dka": "300 გრ. ღორის ხორცი, სოუსით და კარტოფილი ფრით",
     "den": "300 gr of pork fillet, sauce and french fries",
     "price": "34.00",
     "group": "სტეიკები / Steaks"
    },
    {
     "ka": "შნიცელი ქათმის, კარტოფილით",
     "en": "Schnitzel Chicken, With Potatoes",
     "dka": "",
     "den": "",
     "price": "32.00",
     "group": "სტეიკები / Steaks"
    },
    {
     "ka": "ქათმის სტეიკი კარტოფილი ფრის გარნირით და ყველის სოუსით",
     "en": "Chicken Steak With French Fries Garnish And Cheese Sauce",
     "dka": "",
     "den": "",
     "price": "32.00",
     "group": "სტეიკები / Steaks"
    },
    {
     "ka": "სტეიკების მიქსგრილი დაფა 2/3 პერსონაზე",
     "en": "Steak Mix Grill Board For 2/3 Person",
     "dka": "ძროხის, ღორის, ქათმის სტეიკი გარნირით",
     "den": "Beef, pork, chicken steak with garnish",
     "price": "109.00",
     "group": "სტეიკები / Steaks"
    }
   ],
   "ru": "Гриль и стейки"
  },
  {
   "id": "sea",
   "ka": "თევზი და სუში",
   "en": "Fish & Sushi",
   "group": "food",
   "items": [
    {
     "ka": "კალმახი ბოსტნეულის რაგუთი",
     "en": "Trout With Vegetable Ragout",
     "dka": "",
     "den": "",
     "price": "28.00",
     "group": "თევზეული / Fish",
     "ru": "Форель с овощным рагу"
    },
    {
     "ka": "დორადო შავი ბრინჯის გარნირით",
     "en": "Dorado With Black Rice Garnish",
     "dka": "",
     "den": "",
     "price": "45.00",
     "group": "თევზეული / Fish",
     "ru": "Дорадо с гарниром из черного риса"
    },
    {
     "ka": "შემწვარი სამეფო კრევეტი (9 ცალი)",
     "en": "Roasted Royal Shrimps (9 Ones)",
     "dka": "",
     "den": "",
     "price": "29.00",
     "group": "თევზეული / Fish"
    },
    {
     "ka": "ორაგული ბაჟეში",
     "en": "Salmon In Walnut Sauce",
     "dka": "ნორვეგიული ორაგული, ნიგოზი",
     "den": "Norwegian salmon, walnuts",
     "price": "30.00",
     "group": "თევზეული / Fish",
     "ru": "Лосось в бублике"
    },
    {
     "ka": "ორაგულის სტეიკი შავ-თეთრი ბრინჯით",
     "en": "Salmon Steak With Black And White Rice",
     "dka": "ნორვეგიული ორაგული, შავ-თეთრი ბრინჯი, ლიმონი, ნაშარაბი",
     "den": "Norwegian salmon, black and white rice, pomegranate sauce",
     "price": "59.00",
     "group": "თევზეული / Fish"
    },
    {
     "ka": "ტუნას როლი",
     "en": "Tuna Roll",
     "dka": "ნორის ფურცელი, კრემჩიზი ფილადელფია, კონსერვირებული ტუნა, სეზამის მარცვალი, ბრინჯი",
     "den": "Rice, nori sheet, Philadelphia cream cheese, canned tuna, sesame seeds",
     "price": "25.00",
     "group": "სუში / Sushi"
    },
    {
     "ka": "ფილადელფია როლი",
     "en": "Philadelphia Roll",
     "dka": "ორაგული, ბრინჯი, ნორის ფურცელი, კრემჩიზი ფილადელფია, ავოკადო, კიტრი",
     "den": "Salmon, rice, nori sheet, Philadelphia cream cheese, avocado, cucumber",
     "price": "32.00",
     "group": "სუში / Sushi"
    },
    {
     "ka": "კრევეტი როლი",
     "en": "Shrimp Roll",
     "dka": "ბრინჯი, ნორის ფურცელი, კრემჩიზი ფილადელფია, ტემპურა კრევეტი, სეზამის მარცვალი",
     "den": "Rice, nori sheet, Philadelphia cream cheese, tempura shrimp, sesame seeds",
     "price": "26.00",
     "group": "სუში / Sushi"
    },
    {
     "ka": "კალიფორნია როლი",
     "en": "California Roll",
     "dka": "ორაგული, ბრინჯი, ნორის ფურცელი, კრემჩიზი ფილადელფია, კიტრი, ტობიკო",
     "den": "Salmon, rice, nori sheet, Philadelphia cream cheese, cucumber, tobiko",
     "price": "30.00",
     "group": "სუში / Sushi"
    },
    {
     "ka": "ცხელი ორაგულის როლი",
     "en": "Hot Salmon Roll",
     "dka": "ორაგული, კრემჩიზი ფილადელფია, ბრინჯი, ნორის ფურცელი, კიტრი, ტემპურა",
     "den": "Salmon, Philadelphia cream cheese, rice, nori sheet, cucumber, tempura",
     "price": "30.00",
     "group": "სუში / Sushi"
    },
    {
     "ka": "კიტრის მაკი",
     "en": "Cucumber Maki",
     "dka": "ბრინჯი, ნორის ფურცელი, კიტრი, კრემჩიზი ფილადელფია",
     "den": "Rice, nori sheet, cucumber, Philadelphia cream cheese",
     "price": "14.00",
     "group": "სუში / Sushi"
    },
    {
     "ka": "სუში სეტი 2-3 კაცზე",
     "en": "Sushi Set 2-3 People",
     "dka": "როლი ფილადელფია, ტუნას როლი, კრევეტის როლი, კიტრის მაკი",
     "den": "Philadelphia roll, tuna roll, shrimp roll, cucumber maki",
     "price": "120.00",
     "was": "127.00",
     "group": "სუში / Sushi"
    },
    {
     "ka": "სუში სეტი 3-4 კაცზე",
     "en": "Sushi Set 3-4 People",
     "dka": "როლი ფილადელფია, როლი კალიფორნია, ტუნას როლი, ტემპურა კრევეტის როლი, კიტრის მაკი",
     "den": "Philadelphia roll, California roll, tuna roll, tempura shrimp roll, cucumber maki",
     "price": "90.00",
     "was": "97.00",
     "group": "სუში / Sushi"
    },
    {
     "ka": "სუში სეტი 4-6 კაცზე",
     "en": "Sushi Set 4-6 People",
     "dka": "როლი ფილადელფია, როლი კალიფორნია, ტუნას როლი, ტემპურა კრევეტის როლი, ცხელი ორაგულის როლი, კიტრის მაკი",
     "den": "Philadelphia roll, California roll, tuna roll, tempura shrimp roll, hot salmon roll, cucumber maki",
     "price": "150.00",
     "was": "157.00",
     "group": "სუში / Sushi"
    }
   ],
   "ru": "Рыба и суши"
  },
  {
   "id": "bakery",
   "ka": "ცომეული და პასტა",
   "en": "Bakery & Pasta",
   "group": "food",
   "items": [
    {
     "ka": "საფირმო ხაჭაპური",
     "en": "Special Khachapuri",
     "dka": "იმერული ყველი, სულგუნი",
     "den": "Imeretian cheese, Sulguni cheese",
     "price": "27.00",
     "group": "ხაჭაპური და ცომეული / Khachapuri & Bread",
     "ru": "Фирменные хачапури"
    },
    {
     "ka": "იმერული ხაჭაპური",
     "en": "Imeretian Khachapuri",
     "dka": "იმერული ყველი",
     "den": "Imeretian cheese",
     "price": "21.00",
     "group": "ხაჭაპური და ცომეული / Khachapuri & Bread",
     "ru": "Хачапури по-имеретински"
    },
    {
     "ka": "აჭარული ხაჭაპური",
     "en": "Adjaruli Khachapuri",
     "dka": "იმერული ყველი, სულგუნი, კვერცხის გული, კარაქი",
     "den": "Imeretian cheese, Sulguni cheese, egg yolk, butter",
     "price": "19.00",
     "group": "ხაჭაპური და ცომეული / Khachapuri & Bread",
     "ru": "Хачапури по-аджарски",
     "dru": "Сыр Имер, сулгун, яичный желток, сливочное масло"
    },
    {
     "ka": "მეგრული ხაჭაპური",
     "en": "Megrelian Khachapuri",
     "dka": "იმერული ყველი, სულგუნი",
     "den": "Imeretian cheese, Sulguni cheese",
     "price": "25.00",
     "group": "ხაჭაპური და ცომეული / Khachapuri & Bread"
    },
    {
     "ka": "აჭარული ლობიანი ლორით / ლორის გარეშე",
     "en": "Adjaruli Lobiani With Ham / Without Ham",
     "dka": "ლობიო, ლორი",
     "den": "Beans, ham",
     "price": "23.00 / 21.00",
     "group": "ხაჭაპური და ცომეული / Khachapuri & Bread"
    },
    {
     "ka": "ლობიანი",
     "en": "Lobiani",
     "dka": "ლობიო",
     "den": "Beans",
     "price": "19.00",
     "group": "ხაჭაპური და ცომეული / Khachapuri & Bread",
     "ru": "бобы"
    },
    {
     "ka": "პიცა პეპერონი",
     "en": "Pepperoni",
     "dka": "მოცარელა, პეპერონი, პომიდვრის სოუსი",
     "den": "Mozzarella, pepperoni, tomato sauce",
     "price": "27.00",
     "group": "პიცა / Pizza",
     "ru": "Пицца пепперони"
    },
    {
     "ka": "ბოსტნეულის პიცა",
     "en": "Vegetable Pizza",
     "dka": "მოცარელა, პომიდვრის სოუსი, სოკო, ბულგარული, ზეთისხილი, ჩერი პომიდორი",
     "den": "Mozzarella, tomato sauce, mushroom, bell pepper, olive, cherry tomato",
     "price": "26.00",
     "group": "პიცა / Pizza",
     "ru": "Овощная пицца"
    },
    {
     "ka": "პიცა მარგარიტა",
     "en": "Margarita",
     "dka": "პომიდვრის სოუსი, მოცარელა",
     "den": "Tomato sauce, mozzarella",
     "price": "23.00",
     "group": "პიცა / Pizza",
     "ru": "Пицца Маргарита",
     "dru": "Томатный соус, моцарелла"
    },
    {
     "ka": "პიცა ოთხი ყველის",
     "en": "Four Cheese Pizza",
     "dka": "მოცარელა, ჩედარი, როკფორი, გაუდა, ნაღები",
     "den": "Mozzarella, cheddar, Roquefort, Gouda, cream",
     "price": "30.00",
     "group": "პიცა / Pizza",
     "ru": "Пицца с четырьмя сырами",
     "dru": "Моцарелла, чеддер, рокфор, гауда, сливки"
    },
    {
     "ka": "პასტა ბაზილიკის პესტოთი",
     "en": "Pasta With Basil Pesto",
     "dka": "ბაზილიკის პესტო, ნაღები, პარმეზანი, სპაგეტი",
     "den": "Basil pesto, cream, parmesan, spaghetti",
     "price": "22.00",
     "group": "პასტა / Pasta",
     "ru": "Паста с песто из базилика"
    },
    {
     "ka": "პასტა ბოლონეზე",
     "en": "Pasta Bolognese",
     "dka": "საქონლის ფარში, პომიდორი, სტაფილო, ხახვი, შავი ღვინო, სპაგეტი",
     "den": "Beef, tomato, carrot, onion, black wine, spaghetti",
     "price": "25.00",
     "group": "პასტა / Pasta",
     "ru": "Паста болоньезе",
     "dru": "Котлета из говядины, помидоры, морковь, лук, красное вино, спагетти"
    },
    {
     "ka": "პასტა კარბონარა",
     "en": "Pasta Carbonara",
     "dka": "ბეკონი, სპაგეტი, ნაღები, პარმეზანი, კვერცხის გული",
     "den": "Bacon, spaghetti, cream, parmesan, egg yolk",
     "price": "26.00",
     "group": "პასტა / Pasta",
     "ru": "Паста карбонара"
    },
    {
     "ka": "ტალიატელი ბოსტნეულით",
     "en": "Tagliatelle With Vegetables",
     "dka": "ტალიატელი, პომიდვრის სოუსი, პარმეზანი, ბულგარული, ქამა სოკო",
     "den": "Tagliatelle, tomato sauce, parmesan, bulgarian pepper, mushroom",
     "price": "23.00",
     "group": "პასტა / Pasta",
     "ru": "Тальятелле с овощами"
    },
    {
     "ka": "ტალიატელი ზღვის პროდუქტებით",
     "en": "Tagliatelle With Sea Food",
     "dka": "პატარა კრევეტი, კალმარი, რვაფეხა, მიდია, ნაღების სოუსი, ტალიატელი, პარმეზანი, კვერცხის გული",
     "den": "Mini shrimps, squid, octopus, mussel, cream, tagliatelle, parmesan, egg yolk",
     "price": "32.00",
     "group": "პასტა / Pasta",
     "ru": "Тальятелле с морепродуктами"
    }
   ],
   "ru": "Выпечка и паста"
  },
  {
   "id": "sides",
   "ka": "გარნირი და სოუსი",
   "en": "Sides & Sauces",
   "group": "food",
   "items": [
    {
     "ka": "მჭადი (2 ცალი)",
     "en": "Corn Bread (2 Ones)",
     "price": "6.00",
     "group": "გარნირი / Sides"
    },
    {
     "ka": "შოთის პური",
     "en": "Shoti Bread",
     "price": "5.00",
     "group": "გარნირი / Sides"
    },
    {
     "ka": "ფრი კეტჩუპით",
     "en": "French Fries With Ketchup",
     "price": "12.00",
     "group": "გარნირი / Sides"
    },
    {
     "ka": "მექსიკური კარტოფილი საპეც სოუსით",
     "en": "Mexican Potatoes With Special Sauce",
     "price": "15.00",
     "group": "გარნირი / Sides"
    },
    {
     "ka": "ბრინჯი თეთრი",
     "en": "White Rice",
     "price": "12.00",
     "group": "გარნირი / Sides"
    },
    {
     "ka": "ბრინჯი შავი",
     "en": "Black Rice",
     "price": "14.00",
     "group": "გარნირი / Sides"
    },
    {
     "ka": "ბრინჯი ბოსტნეულით",
     "en": "Rice With Vegetables",
     "price": "17.00",
     "group": "გარნირი / Sides"
    },
    {
     "ka": "ბოსტნეული გრილზე",
     "en": "Grilled Vegetables",
     "price": "19.00",
     "group": "გარნირი / Sides"
    },
    {
     "ka": "თაშმიჯაბი",
     "en": "Tashmijab",
     "dka": "კარტოფილი ყველით სვანურად",
     "den": "Potatoes with cheese Svanetian style",
     "price": "14.00",
     "group": "გარნირი / Sides"
    },
    {
     "ka": "ტყემალი",
     "en": "Tkemali",
     "price": "3.50",
     "group": "სოუსი / Sauces"
    },
    {
     "ka": "საწებელი",
     "en": "Satsebeli",
     "price": "3.50",
     "group": "სოუსი / Sauces"
    },
    {
     "ka": "მეგრული აჯიკა",
     "en": "Megrelian Adjika",
     "price": "3.50",
     "group": "სოუსი / Sauces"
    },
    {
     "ka": "კეტჩუპი",
     "en": "Ketchup",
     "price": "3.50",
     "group": "სოუსი / Sauces"
    },
    {
     "ka": "მაიონეზი",
     "en": "Mayonnaise",
     "price": "3.50",
     "group": "სოუსი / Sauces"
    },
    {
     "ka": "მექსიკური სოუსი",
     "en": "Mexican Sauce",
     "price": "4.00",
     "group": "სოუსი / Sauces"
    },
    {
     "ka": "ძაძიკის სოუსი",
     "en": "Tzatziki Sauce",
     "price": "5.00",
     "group": "სოუსი / Sauces"
    },
    {
     "ka": "ბარბექიუს სოუსი",
     "en": "BBQ Sauce",
     "price": "5.00",
     "group": "სოუსი / Sauces"
    }
   ],
   "ru": "Гарниры и соусы"
  },
  {
   "id": "sweet",
   "ka": "დესერტი და ყავა",
   "en": "Dessert & Coffee",
   "group": "food",
   "items": [
    {
     "ka": "კრეპი ბანანით და შოკოლადის კრემით / მურაბით",
     "en": "Crepe With Banana And Chocolate Cream / With Jam",
     "price": "19.00",
     "group": "დესერტი / Desserts"
    },
    {
     "ka": "ბრაუნი ნაყინით",
     "en": "Brownie With Ice Cream",
     "price": "14.00",
     "group": "დესერტი / Desserts"
    },
    {
     "ka": "ნაპოლეონი",
     "en": "Napoleon",
     "price": "14.00",
     "group": "დესერტი / Desserts",
     "ru": "Наполеон"
    },
    {
     "ka": "ტირამისუ",
     "en": "Tiramisu",
     "price": "14.00",
     "group": "დესერტი / Desserts",
     "ru": "Тирамису"
    },
    {
     "ka": "ჩიზქეიქი",
     "en": "Cheesecake",
     "price": "14.00",
     "group": "დესერტი / Desserts",
     "ru": "чизкейк"
    },
    {
     "ka": "ვაშლის შტრუდელი ნაყინით",
     "en": "Apple Strudel With Ice Cream",
     "price": "15.00",
     "group": "დესერტი / Desserts"
    },
    {
     "ka": "ნაყინი",
     "en": "Ice Cream",
     "dka": "ვანილი, შოკოლადი",
     "den": "Vanilla, chocolate",
     "price": "14.00",
     "group": "დესერტი / Desserts"
    },
    {
     "ka": "ხილის დაფა",
     "en": "Fruit Plate",
     "price": "25.00",
     "group": "დესერტი / Desserts"
    },
    {
     "ka": "ესპრესო",
     "en": "Espresso",
     "price": "7.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "ორმაგი ესპრესო",
     "en": "Double Espresso",
     "price": "10.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "ამერიკანო",
     "en": "Americano",
     "price": "8.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "კაპუჩინო",
     "en": "Cappuccino",
     "price": "10.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "ლატე",
     "en": "Latte",
     "price": "12.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "ფლეტ ვაითი",
     "en": "Flat White",
     "price": "14.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "აღმოსავლური ყავა",
     "en": "Oriental Coffee",
     "price": "7.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "ცივი ყავა",
     "en": "Iced Coffee",
     "price": "12.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "ცივი ყავა ნაყინით",
     "en": "Iced Coffee With Ice Cream",
     "price": "15.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "ირლანდიური ყავა",
     "en": "Irish Coffee",
     "price": "20.00",
     "group": "ყავა / Coffee"
    },
    {
     "ka": "ცხელი შოკოლადი",
     "en": "Hot Chocolate",
     "price": "14.00",
     "group": "ჩაი და ცხელი სასმელი / Tea & Hot Drinks"
    },
    {
     "ka": "შავი ჩაი",
     "en": "Black Tea",
     "dka": "ჭიქა / ჩაიდანი",
     "den": "Cup / pot",
     "price": "7.00 / 15.00",
     "group": "ჩაი და ცხელი სასმელი / Tea & Hot Drinks"
    },
    {
     "ka": "მწვანე ჩაი",
     "en": "Green Tea",
     "dka": "ჭიქა / ჩაიდანი",
     "den": "Cup / pot",
     "price": "7.00 / 15.00",
     "group": "ჩაი და ცხელი სასმელი / Tea & Hot Drinks"
    },
    {
     "ka": "კენკრის ჩაი ალუბლით",
     "en": "Berries And Cherry Mix Tea",
     "dka": "ჭიქა / ჩაიდანი",
     "den": "Cup / pot",
     "price": "7.00 / 15.00",
     "group": "ჩაი და ცხელი სასმელი / Tea & Hot Drinks"
    },
    {
     "ka": "პიტნის ჩაი",
     "en": "Mint Tea",
     "price": "10.00",
     "group": "ჩაი და ცხელი სასმელი / Tea & Hot Drinks"
    },
    {
     "ka": "ცივი ჩაი სეზონური ხილით",
     "en": "Iced Tea With Seasonal Fruits",
     "price": "12.00",
     "group": "ჩაი და ცხელი სასმელი / Tea & Hot Drinks"
    },
    {
     "ka": "გლინტვეინი",
     "en": "Glintwine",
     "price": "14.00",
     "group": "ჩაი და ცხელი სასმელი / Tea & Hot Drinks"
    }
   ],
   "ru": "Десерты и кофе"
  },
  {
   "id": "wine",
   "ka": "ქართული ღვინო",
   "en": "Georgian Wine",
   "group": "drinks",
   "note_ka": "ფასი: ჭიქა / ბოთლი",
   "note_en": "Price: glass / bottle",
   "items": [
    {
     "ka": "საფერავი ქვევრის",
     "en": "Saperavi Qvevri",
     "dka": "წითელი მშრალი / Red Dry",
     "den": "წითელი მშრალი / Red Dry",
     "price": "19.00 / 95.00",
     "group": "ვაზისუბნის მამული / Vazisubani Estate"
    },
    {
     "ka": "3 ქვევრი",
     "en": "3 Qvevri",
     "dka": "ქარვის ფერი მშრალი / Amber Dry",
     "den": "ქარვის ფერი მშრალი / Amber Dry",
     "price": "18.00 / 90.00",
     "group": "ვაზისუბნის მამული / Vazisubani Estate"
    },
    {
     "ka": "ქისი",
     "en": "Kisi",
     "dka": "თეთრი მშრალი / Dry White",
     "den": "თეთრი მშრალი / Dry White",
     "price": "17.00 / 80.00",
     "group": "ვაზისუბნის მამული / Vazisubani Estate"
    },
    {
     "ka": "ხვანჭკარა",
     "en": "Khvanchkara",
     "dka": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "den": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "price": "25.00 / 120.00",
     "group": "როიალ ხვანჭკარა / Royal Khvanchkara"
    },
    {
     "ka": "ცოლიკაური",
     "en": "Tsolikauri",
     "dka": "თეთრი მშრალი / White Dry",
     "den": "თეთრი მშრალი / White Dry",
     "price": "17.00 / 80.00",
     "group": "როიალ ხვანჭკარა / Royal Khvanchkara"
    },
    {
     "ka": "ტვიში",
     "en": "Tvishi",
     "dka": "თეთრი ნახევრად ტკბილი / White Semi Sweet",
     "den": "თეთრი ნახევრად ტკბილი / White Semi Sweet",
     "price": "19.00 / 90.00",
     "group": "როიალ ხვანჭკარა / Royal Khvanchkara"
    },
    {
     "ka": "ელიანო",
     "en": "Eliano",
     "dka": "ვარდისფერი ნახევრად მშრალი / Semi Dry Rose",
     "den": "ვარდისფერი ნახევრად მშრალი / Semi Dry Rose",
     "price": "15.00 / 70.00",
     "group": "როიალ ხვანჭკარა / Royal Khvanchkara"
    },
    {
     "ka": "საფერავი",
     "en": "Saperavi",
     "dka": "წითელი მშრალი / Red Dry",
     "den": "წითელი მშრალი / Red Dry",
     "price": "11.00 / 50.00",
     "group": "ჯორჯიან სან / Georgian Sun"
    },
    {
     "ka": "ქინძმარაული",
     "en": "Kindzmarauli",
     "dka": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "den": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "price": "11.00 / 50.00",
     "group": "ჯორჯიან სან / Georgian Sun"
    },
    {
     "ka": "რქაწითელი-მწვანე",
     "en": "Rkatsiteli-Mtsvani",
     "dka": "ქარვის ფერი მშრალი / Amber Dry",
     "den": "ქარვის ფერი მშრალი / Amber Dry",
     "price": "11.00 / 50.00",
     "group": "ჯორჯიან სან / Georgian Sun"
    },
    {
     "ka": "ჩიტისთვალა",
     "en": "Chitistvala",
     "dka": "ქარვის ფერი მშრალი / Amber Dry",
     "den": "ქარვის ფერი მშრალი / Amber Dry",
     "price": "32.00 / 150.00",
     "group": "ვარძიის ტერასები / Vardzia Terassa"
    },
    {
     "ka": "მეღვინის რჩეული",
     "en": "Winemaker's Selection",
     "dka": "თეთრი მშრალი / White Dry",
     "den": "თეთრი მშრალი / White Dry",
     "price": "15.00 / 70.00",
     "group": "ქინძმარაულის მარანი / Kindzmarauli Marani"
    },
    {
     "ka": "ქისი",
     "en": "Kisi",
     "dka": "თეთრი მშრალი / White Dry",
     "den": "თეთრი მშრალი / White Dry",
     "price": "16.00 / 75.00",
     "group": "ქინძმარაულის მარანი / Kindzmarauli Marani"
    },
    {
     "ka": "ქისი",
     "en": "Kisi",
     "dka": "თეთრი ნახევრად მშრალი / White Semi Dry",
     "den": "თეთრი ნახევრად მშრალი / White Semi Dry",
     "price": "16.00 / 75.00",
     "group": "ქინძმარაულის მარანი / Kindzmarauli Marani"
    },
    {
     "ka": "ყვარელი",
     "en": "Kvareli",
     "dka": "წითელი მშრალი / Red Dry",
     "den": "წითელი მშრალი / Red Dry",
     "price": "15.00 / 70.00",
     "group": "ქინძმარაულის მარანი / Kindzmarauli Marani"
    },
    {
     "ka": "ქინძმარაული",
     "en": "Kindzmarauli",
     "dka": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "den": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "price": "18.00 / 85.00",
     "group": "ქინძმარაულის მარანი / Kindzmarauli Marani"
    },
    {
     "ka": "საფერავი",
     "en": "Saperavi",
     "dka": "წითელი მშრალი / Red Dry",
     "den": "წითელი მშრალი / Red Dry",
     "price": "18.00 / 85.00",
     "group": "ვინივერია / Winiveria"
    },
    {
     "ka": "მუკუზანი",
     "en": "Mukuzani",
     "dka": "წითელი მშრალი / Red Dry",
     "den": "წითელი მშრალი / Red Dry",
     "price": "19.00 / 90.00",
     "group": "ვინივერია / Winiveria"
    },
    {
     "ka": "ქინძმარაული",
     "en": "Kindzmarauli",
     "dka": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "den": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "price": "18.00 / 85.00",
     "group": "ვინივერია / Winiveria"
    },
    {
     "ka": "ხვანჭკარა",
     "en": "Khvanchkara",
     "dka": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "den": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "price": "25.00 / 120.00",
     "group": "ვინივერია / Winiveria"
    },
    {
     "ka": "ცოლიკაური",
     "en": "Tsolikauri",
     "dka": "თეთრი მშრალი / White Dry",
     "den": "თეთრი მშრალი / White Dry",
     "price": "17.00 / 80.00",
     "group": "ვინივერია / Winiveria"
    },
    {
     "ka": "ქისი",
     "en": "Kisi",
     "dka": "თეთრი მშრალი / White Dry",
     "den": "თეთრი მშრალი / White Dry",
     "price": "18.00 / 85.00",
     "group": "ვინივერია / Winiveria"
    },
    {
     "ka": "წინანდალი",
     "en": "Tsinandali",
     "dka": "თეთრი მშრალი / Dry White",
     "den": "თეთრი მშრალი / Dry White",
     "price": "13.00 / 60.00",
     "group": "შუმის მეღვინეობა / Shumi"
    },
    {
     "ka": "ქინძმარაული",
     "en": "Kindzmarauli",
     "dka": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "den": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "price": "15.00 / 70.00",
     "group": "შუმის მეღვინეობა / Shumi"
    },
    {
     "ka": "ყვარელი",
     "en": "Kvareli",
     "dka": "წითელი მშრალი / Dry Red",
     "den": "წითელი მშრალი / Dry Red",
     "price": "18.00 / 85.00",
     "group": "შუმის მეღვინეობა / Shumi"
    },
    {
     "ka": "თავკვერი",
     "en": "Tavkveri",
     "dka": "წითელი მშრალი / Dry Red",
     "den": "წითელი მშრალი / Dry Red",
     "price": "21.00 / 100.00",
     "group": "გურაშვილის საოჯახო მარანი / Gurashvili's Family Vineyards"
    },
    {
     "ka": "ქისი მწვანე",
     "en": "Kisi Mtsvane",
     "dka": "ქარვისფერი მშრალი / Amber Dry",
     "den": "ქარვისფერი მშრალი / Amber Dry",
     "price": "20.00 / 95.00",
     "group": "გურაშვილის საოჯახო მარანი / Gurashvili's Family Vineyards"
    },
    {
     "ka": "მწვივანი",
     "en": "Mtsvivani",
     "dka": "თეთრი მშრალი / Dry White",
     "den": "თეთრი მშრალი / Dry White",
     "price": "20.00 / 95.00",
     "group": "გურაშვილის საოჯახო მარანი / Gurashvili's Family Vineyards"
    },
    {
     "ka": "ქისი რეზერვი",
     "en": "Kisi Reserve",
     "dka": "ქარვისფერი მშრალი / Amber Dry",
     "den": "ქარვისფერი მშრალი / Amber Dry",
     "price": "16.00 / 75.00",
     "group": "გიოს მარანი / Gio's Marani"
    },
    {
     "ka": "საფერავი",
     "en": "Saperavi",
     "dka": "წითელი მშრალი / Red Dry",
     "den": "წითელი მშრალი / Red Dry",
     "price": "12.00 / 55.00",
     "group": "ფრენდს ვაინი / Friends' Wine"
    },
    {
     "ka": "ფიროსმანი",
     "en": "Firosmani",
     "dka": "წითელი ნახევრად მშრალი / Red Semi Dry",
     "den": "წითელი ნახევრად მშრალი / Red Semi Dry",
     "price": "12.00 / 55.00",
     "group": "ფრენდს ვაინი / Friends' Wine"
    },
    {
     "ka": "ტვიში",
     "en": "Tvishi",
     "dka": "თეთრი ნახევრად ტკბილი / White Semi Sweet",
     "den": "თეთრი ნახევრად ტკბილი / White Semi Sweet",
     "price": "14.00 / 65.00",
     "group": "ფრენდს ვაინი / Friends' Wine"
    },
    {
     "ka": "ქინძმარაული",
     "en": "Kindzmarauli",
     "dka": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "den": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "price": "12.00 / 55.00",
     "group": "ფრენდს ვაინი / Friends' Wine"
    },
    {
     "ka": "წინანდალი",
     "en": "Tsinandali",
     "dka": "თეთრი მშრალი / White Dry",
     "den": "თეთრი მშრალი / White Dry",
     "price": "11.00 / 50.00",
     "group": "ფრენდს ვაინი / Friends' Wine"
    },
    {
     "ka": "საფერავი",
     "en": "Saperavi",
     "dka": "წითელი მშრალი / Red Dry",
     "den": "წითელი მშრალი / Red Dry",
     "price": "8.00 / 35.00",
     "group": "ჩამოსასხმელი ღვინო / Draft Wine"
    },
    {
     "ka": "ქინძმარაული",
     "en": "Kindzmarauli",
     "dka": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "den": "წითელი ნახევრად ტკბილი / Red Semi Sweet",
     "price": "9.00 / 40.00",
     "group": "ჩამოსასხმელი ღვინო / Draft Wine"
    },
    {
     "ka": "წინანდალი",
     "en": "Tsinandali",
     "dka": "თეთრი მშრალი / White Dry",
     "den": "თეთრი მშრალი / White Dry",
     "price": "8.00 / 35.00",
     "group": "ჩამოსასხმელი ღვინო / Draft Wine"
    },
    {
     "ka": "შუშხუნა ღვინო",
     "en": "Sparkling Wine",
     "dka": "თეთრი მშრალი / White Dry",
     "den": "თეთრი მშრალი / White Dry",
     "price": "15.00 / 80.00",
     "group": "ცქრიალა ღვინო / Sparkling Wine"
    }
   ],
   "blurb_ka": "38 დასახელება · ჭიქით და ბოთლით",
   "blurb_en": "38 wines by the glass and the bottle",
   "ru": "Грузинское вино",
   "note_ru": "Цена: бокал / бутылка",
   "blurb_ru": "38 вин по бокалам и бутылкам"
  },
  {
   "id": "bar",
   "ka": "ბარი",
   "en": "Bar",
   "group": "drinks",
   "items": [
    {
     "ka": "ჯინ ტონიკი",
     "en": "Gin & Tonic",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "აპეროლ სპრიცი",
     "en": "Aperol Spritz",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "მოხიტო",
     "en": "Mojito",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "კოსმოპოლიტენი",
     "en": "Cosmopolitan",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "მარგარიტა",
     "en": "Margarita",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "დაიკირი",
     "en": "Daiquiri",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "მარტინი ესპრესო",
     "en": "Martini Espresso",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "სისხლიანი მერი",
     "en": "Bloody Mary",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "ოლდ ფეშენი",
     "en": "Old Fashion",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "ვისკი საუერი",
     "en": "Whiskey Sour",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "ნეგრონი",
     "en": "Negroni",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "ლონგ აილენდი",
     "en": "Long Island",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "ლონგ აილენდი ენერჯი",
     "en": "Long Island Energy",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "პინა კოლადა",
     "en": "Pina Colada",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "მაი ტაი",
     "en": "Mai Tai",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "ტეკილა სანრაიზი",
     "en": "Tequila Sunrise",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "B-52",
     "en": "B-52",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "ლურჯი ლაგუნა",
     "en": "Blue Lagoon",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "სექსი პლიაჟზე",
     "en": "Sex On The Beach",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "ვოდკა რედბული",
     "en": "Vodka Redbull",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "კუბა ლიბრე",
     "en": "Kuba Libre",
     "price": "25.00",
     "group": "კოქტეილები / Cocktails",
     "gnote_ka": "ყველა კოქტეილი 25 ლარი",
     "gnote_en": "All cocktails 25 GEL"
    },
    {
     "ka": "შავი ლომი",
     "en": "Black Lion",
     "dka": "შავი / იპა / აპა",
     "den": "Black / IPA / APA",
     "price": "12.00",
     "group": "ლუდი / Beer"
    },
    {
     "ka": "კაიაკი",
     "en": "Kaiaki",
     "price": "10.00",
     "group": "ლუდი / Beer"
    },
    {
     "ka": "ჰეინეკენი",
     "en": "Heineken",
     "price": "10.00",
     "group": "ლუდი / Beer"
    },
    {
     "ka": "კორონა",
     "en": "Corona",
     "price": "14.00",
     "group": "ლუდი / Beer"
    },
    {
     "ka": "ესტრელა",
     "en": "Estrella (Damm Barcelona)",
     "price": "10.00",
     "group": "ლუდი / Beer"
    },
    {
     "ka": "ბავარია",
     "en": "Bavaria",
     "price": "10.00",
     "group": "ლუდი / Beer"
    },
    {
     "ka": "სტაროპრამენი",
     "en": "Staropramen",
     "price": "10.00",
     "group": "ლუდი / Beer"
    },
    {
     "ka": "შავი ლომი ჰელესი 0.400ლ",
     "en": "Black Lion Lager 0.400 ml",
     "group": "ჩამოსასხმელი / Draft",
     "price": "10.00"
    },
    {
     "ka": "ტააti (გაუფილტრავი) 0.500ლ",
     "en": "Taati (Unfiltered) 0.500 ml",
     "group": "ჩამოსასხმელი / Draft",
     "price": "12.00"
    },
    {
     "ka": "ლუდის ხემსი",
     "en": "Beer Snack",
     "dka": "მიწის თხილი, ფისტა, ქართული თხილი",
     "den": "Ground nuts, pistachios, Georgian nuts",
     "price": "28.00",
     "group": "ლუდის ხემსი / Beer Snacks"
    },
    {
     "ka": "ლუდის დაფა",
     "en": "Beer Board",
     "dka": "ქართული ჩიფსი, ბეკონში გადახვეული მინი სოსისი, ნივრიანი პურები",
     "den": "Georgian chips, mini sausage wrapped in bacon, garlic bread",
     "price": "25.00",
     "group": "ლუდის ხემსი / Beer Snacks"
    },
    {
     "ka": "ჩილიმი წყალზე",
     "en": "Hookah On The Water",
     "price": "65.00",
     "group": "ჩილიმი / Hookah"
    },
    {
     "ka": "ჩილიმი რძეზე",
     "en": "Hookah On Milk",
     "price": "80.00",
     "group": "ჩილიმი / Hookah"
    },
    {
     "ka": "ჩილიმი წვენზე",
     "en": "Hookah On The Juice",
     "price": "85.00",
     "group": "ჩილიმი / Hookah"
    },
    {
     "ka": "ჩილიმი ღვინოზე",
     "en": "Hookah On Wine",
     "price": "90.00",
     "group": "ჩილიმი / Hookah"
    },
    {
     "ka": "ჩილიმი ვისკიზე",
     "en": "Hookah On Whiskey",
     "price": "95.00",
     "group": "ჩილიმი / Hookah"
    },
    {
     "ka": "ჩილიმი ხილზე",
     "en": "Fruit Hookah",
     "dka": "ფორთოხალი, ვაშლი, გრეიფრუტი",
     "den": "Orange, apple, grapefruit",
     "price": "100.00",
     "group": "ჩილიმი / Hookah"
    }
   ],
   "ru": "Бар"
  },
  {
   "id": "spirits",
   "ka": "ძლიერი ალკოჰოლი",
   "en": "Spirits",
   "group": "drinks",
   "items": [
    {
     "ka": "ოლმეკა თეთრი",
     "en": "Olmeca White",
     "group": "ტეკილა / Tequila",
     "price": "13.00 / 130.00"
    },
    {
     "ka": "ოლმეკა გოლდი",
     "en": "Olmeca Gold",
     "group": "ტეკილა / Tequila",
     "price": "15.00 / 150.00"
    },
    {
     "ka": "ბეილისი",
     "en": "Baileys",
     "group": "ლიქიორი / Liquor",
     "price": "15.00 / 200.00"
    },
    {
     "ka": "იეგერმაისტერი",
     "en": "Jägermeister",
     "group": "ლიქიორი / Liquor",
     "price": "11.00 / 150.00"
    },
    {
     "ka": "ჩივას რეგალი 18",
     "en": "Chivas Regal 18 Y.O",
     "group": "ვისკი / Whiskey",
     "price": "45.00 / 850.00"
    },
    {
     "ka": "ჩივას რეგალი 12",
     "en": "Chivas Regal 12 Y.O",
     "group": "ვისკი / Whiskey",
     "price": "23.00 / 380.00"
    },
    {
     "ka": "ჯონი ვოკერი შავი ლეიბლი",
     "en": "Johnnie Walker Black Label",
     "group": "ვისკი / Whiskey",
     "price": "23.00 / 380.00"
    },
    {
     "ka": "ჯონი ვოკერი რედ ლეიბლი",
     "en": "Johnnie Walker Red Label",
     "group": "ვისკი / Whiskey",
     "price": "15.00 / 210.00"
    },
    {
     "ka": "გლენმორანჟი",
     "en": "Glenmorangie",
     "group": "ვისკი / Whiskey",
     "price": "25.00 / 400.00"
    },
    {
     "ka": "ჯემისონი",
     "en": "Jameson",
     "group": "ვისკი / Whiskey",
     "price": "16.00 / 240.00"
    },
    {
     "ka": "ჯი & ბი",
     "en": "J&B",
     "group": "ვისკი / Whiskey",
     "price": "14.00 / 190.00"
    },
    {
     "ka": "ჯეკ დენიელსი",
     "en": "Jack Daniels",
     "group": "ვისკი / Whiskey",
     "price": "20.00 / 300.00"
    },
    {
     "ka": "მარტინი ბიანკო",
     "en": "Martini Blanco",
     "group": "ვერმუტი / Vermouth",
     "price": "10.00 / 120.00"
    },
    {
     "ka": "მარტინი ექსტრა დრაი",
     "en": "Martini Extra Dry",
     "group": "ვერმუტი / Vermouth",
     "price": "10.00 / 120.00"
    },
    {
     "ka": "მარტინი როსსო",
     "en": "Martini Rosso",
     "group": "ვერმუტი / Vermouth",
     "price": "10.00 / 120.00"
    },
    {
     "ka": "სარაჯიშვილი ვ.ს.",
     "en": "Sarajishvili V.S",
     "group": "ბრენდი / Brandy",
     "price": "11.00 / 100.00"
    },
    {
     "ka": "სარაჯიშვილი ვ.ს.ო.პ.",
     "en": "Sarajishvili V.S.O.P",
     "group": "ბრენდი / Brandy",
     "price": "15.00 / 180.00"
    },
    {
     "ka": "სარაჯიშვილი X.O",
     "en": "Sarajishvili X.O",
     "group": "ბრენდი / Brandy",
     "price": "27.00 / 300.00"
    },
    {
     "ka": "სახლის ჭაჭა",
     "en": "Chacha",
     "price": "5.00 / 45.00",
     "group": "ჭაჭა / Chacha",
     "gnote_ka": "ბოთლი 0.5 ლ",
     "gnote_en": "0.5 L bottle"
    },
    {
     "ka": "ხილის ჭაჭა",
     "en": "Fruit Chacha",
     "price": "7.00 / 50.00",
     "group": "ჭაჭა / Chacha",
     "gnote_ka": "ბოთლი 0.5 ლ",
     "gnote_en": "0.5 L bottle"
    },
    {
     "ka": "ჭაჭის სეტი (6 შოტი)",
     "en": "Chacha Set (6 Shots)",
     "price": "24.00",
     "group": "ჭაჭა / Chacha",
     "gnote_ka": "ბოთლი 0.5 ლ",
     "gnote_en": "0.5 L bottle"
    },
    {
     "ka": "ნემიროვი",
     "en": "Nemiroff",
     "price": "6.00 / 55.00",
     "group": "არაყი / Vodka",
     "gnote_ka": "ბოთლი 0.5 ლ",
     "gnote_en": "0.5 L bottle"
    },
    {
     "ka": "სტოლიჩნაია",
     "en": "Stolichnaya",
     "price": "8.00 / 65.00",
     "group": "არაყი / Vodka",
     "gnote_ka": "ბოთლი 0.5 ლ",
     "gnote_en": "0.5 L bottle"
    },
    {
     "ka": "ფინლანდია",
     "en": "Finlandia",
     "price": "9.00 / 70.00",
     "group": "არაყი / Vodka",
     "gnote_ka": "ბოთლი 0.5 ლ",
     "gnote_en": "0.5 L bottle"
    },
    {
     "ka": "აბსოლუტი ბლუ",
     "en": "Absolut Blue",
     "price": "9.00 / 70.00",
     "group": "არაყი / Vodka",
     "gnote_ka": "ბოთლი 0.5 ლ",
     "gnote_en": "0.5 L bottle"
    },
    {
     "ka": "გრეი გუსი",
     "en": "Grey Goose",
     "price": "14.00 / 200.00",
     "group": "არაყი / Vodka",
     "gnote_ka": "ბოთლი 0.5 ლ",
     "gnote_en": "0.5 L bottle"
    }
   ],
   "note_ka": "ფასი: 50 მლ / ბოთლი",
   "note_en": "Price: 50 ml / bottle",
   "ru": "Крепкий алкоголь",
   "note_ru": "Цена: 50 мл / бутылка"
  },
  {
   "id": "soft",
   "ka": "უალკოჰოლო",
   "en": "Soft Drinks",
   "group": "drinks",
   "items": [
    {
     "ka": "წყალი",
     "en": "Water",
     "price": "4.00"
    },
    {
     "ka": "ბორჯომი",
     "en": "Borjomi",
     "price": "4.00"
    },
    {
     "ka": "ტონიკი",
     "en": "Tonic",
     "price": "6.00"
    },
    {
     "ka": "კოკა-კოლა / ფანტა / სპრაიტი",
     "en": "Coca-Cola / Fanta / Sprite",
     "price": "4.00"
    },
    {
     "ka": "წვენი ასორტიმენტში",
     "en": "Juice In Assortment",
     "price": "5.00"
    },
    {
     "ka": "სახლის კომპოტი 1ლ",
     "en": "Homemade Compote 1 L",
     "price": "14.00"
    },
    {
     "ka": "რედ ბული",
     "en": "Red Bull",
     "price": "10.00"
    },
    {
     "ka": "სახლის ლიმონათი",
     "en": "Homemade Lemonade",
     "dka": "ციტრუსი / კენკრა / ჯინჯერი, 0.5ლ / 1ლ",
     "den": "Citrus / berry / ginger, 0.5 L / 1 L",
     "price": "15.00 / 28.00"
    },
    {
     "ka": "შეიქები",
     "en": "Shakes",
     "dka": "ბანანი / კენკრა / ვანილი / შოკოლადი",
     "den": "Banana / berry / vanilla / chocolate",
     "price": "14.00"
    },
    {
     "ka": "ფრეში",
     "en": "Fresh",
     "dka": "ფორთოხალი / გრეიფრუტი",
     "den": "Orange / grapefruit",
     "price": "15.00"
    }
   ],
   "ru": "Безалкогольные напитки"
  }
 ]
}
```


---

## 7. გაშვება და დეპლოი Vercel-ის გარეშე

### 7.1 ლოკალურად / ტესტისთვის

```bash
npm install
npm run dev          # dev-რეჟიმი, http://localhost:3000
```

### 7.2 საკუთარი სერვერი / VPS (რეკომენდებული გზა)

ნებისმიერი Linux-სერვერი Node 20+-ით (Hetzner, DigitalOcean, საქართველოში — Serv.ge/Proservice და ა.შ.):

```bash
npm install
npm run build        # ააწყობს production-ვერსიას (.next/)
npm start            # გაუშვებს პორტ 3000-ზე
```

რომ მუდმივად იმუშაოს და სერვერის გადატვირთვას გაუძლოს — **pm2**:

```bash
npm install -g pm2
pm2 start npm --name chito-gvrito -- start
pm2 save && pm2 startup
```

წინ **nginx** დომენით და უფასო SSL-ით:

```nginx
server {
    server_name chitogvrito.ge;   # შენი დომენი
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
sudo certbot --nginx -d chitogvrito.ge   # უფასო HTTPS (Let's Encrypt)
```

### 7.3 Docker (თუ კონტეინერებით მუშაობ)

შექმენი `Dockerfile` პროექტის root-ში:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t chito-gvrito .
docker run -d -p 3000:3000 --restart unless-stopped chito-gvrito
```

### 7.4 სხვა უფასო/იაფი პლატფორმები

იგივე კოდი უცვლელად ეშვება ყველგან, სადაც Node.js-აპები მუშაობს: **Railway, Render, Fly.io, Netlify, Cloudflare** — უბრალოდ მიუთითე build-ბრძანება `npm run build` და start-ბრძანება `npm start`.

### 7.5 (არასავალდებულო) სრულად სტატიკური ვერსია

თუ გინდა უმარტივეს სტატიკურ ჰოსტინგზე დადება (ჩვეულებრივი shared hosting, GitHub Pages...), საიტი სტატიკურადაც გადაკეთდება. ერთადერთი სერვერული ნაწილი Wi-Fi პროფილია — ის წინასწარ დაგენერირდება:

1. გაშვებულ საიტზე შეინახე პროფილი ფაილად:
   ```bash
   curl http://localhost:3000/chito-gvrito/wifi.mobileconfig -o public/wifi.mobileconfig
   ```
2. `WifiCard.tsx`-ში შეცვალე ბმული: `href="/chito-gvrito/wifi.mobileconfig"` → `href="/wifi.mobileconfig"`
3. წაშალე საქაღალდე `app/(client)/chito-gvrito/wifi.mobileconfig/`
4. `next.config.mjs`-ში `redirects()`-ის ნაცვლად ჩაწერე `output: 'export'`, ხოლო root-გადამისამართებისთვის შექმენი `app/(client)/page.tsx`:
   ```tsx
   import { redirect } from 'next/navigation'
   export default function Home() { redirect('/chito-gvrito') }
   ```
5. `npm run build` → მზა საიტი `out/` საქაღალდეში იქნება, ატვირთე სადაც გინდა.

---

## 8. რა სად იცვლება

| რის შეცვლა გინდა | სად |
|---|---|
| Wi-Fi სახელი/პაროლი | `app/(client)/chito-gvrito/config.ts` → `wifi: { ssid, password }` (null = ბარათი გაქრება) |
| მენიუს ლინკი | `config.ts` → `menu` (გარე URL ან `/chito-gvrito/menu` შიდა მენიუზე გადასართავად) |
| Google-შეფასების ლინკი | `config.ts` → `review` |
| მისამართი/რუკა | `config.ts` → `maps` და ტექსტი `page.tsx`-ში |
| მენიუს კერძები/ფასები | `menu/menu-data.json` — `ka`/`en`/`ru` სახელები, `price` ტექსტად ("12.00" ან "16.00 / 18.00"), `was` ძველი ფასი, `group` ქვესექცია |
| კატეგორიის ფოტოები | `public/chito-gvrito/img/<id>.webp` (640×214) |
| ლოგო | `public/chito-gvrito-logo.webp` |
| დომენი (SEO/გაზიარებისთვის) | `layout.tsx` → `metadataBase` და `openGraph.url` — ჩაწერე შენი დომენი |

---

## 9. შენიშვნები

- **QR-კოდი**: ბარათზე დაიტანე საიტის root-ლინკი — ის თავად გადადის მთავარ გვერდზე.
- ეს კოდი ასევე დევს GitHub-ზე: `Akheehhe/qrebi`, ბრენჩი `claude/restaurant-website-three-links-n7svrh` (სურათების ლინკებიც იქიდან მოდის, კონკრეტულ commit-ზე გაჩერებული — არ „გატყდება").
- Wi-Fi პაროლი კოდში ღიად წერია — ეს განზრახაა: სტუმრებისთვის გასაზიარებელი პაროლია.
