/* The pages meant to be found, listed once for the sitemap and /llms.txt.
   Change `updated` when the words on that page change. */
export const PAGES = [
  { path: '/', ge: 'მთავარი', en: 'Home', updated: '2026-12-27',
    aboutGe: 'NFC ბარათები და ციფრული მენიუ ბიზნესისთვის', aboutEn: 'NFC cards and digital menus for businesses' },
  { path: '/prices', ge: 'ფასები', en: 'Prices', updated: '2026-12-27',
    aboutGe: 'ყველა ბარათის და მომსახურების ფასი, და რომელი ბარათი რომელ ბიზნესს უხდება', aboutEn: 'Every card and service price, and which card suits which business' },
  { path: '/payment-card', ge: 'გადახდის ბარათი', en: 'Payment card', updated: '2026-12-27',
    aboutGe: 'უნაღდო გადახდა TBC-ის ან საქართველოს ბანკის NFC ბარათით, ტერმინალის გარეშე', aboutEn: 'Cashless payment with a TBC or Bank of Georgia NFC card, without a terminal' },
  { path: '/google-review-card', ge: 'Google შეფასების ბარათი', en: 'Google review card', updated: '2026-12-27',
    aboutGe: 'ბარათი, რომელიც ბიზნესის Google შეფასების გვერდს ერთი შეხებით ხსნის', aboutEn: 'A card that opens the business\'s Google review page in one tap' },
  { path: '/social-card', ge: 'სოცქსელის ბარათი', en: 'Social card', updated: '2026-12-27',
    aboutGe: 'Instagram-ის, Facebook-ის და TikTok-ის NFC ბარათი', aboutEn: 'NFC card for Instagram, Facebook and TikTok' },
  { path: '/qr-menu', ge: 'ციფრული მენიუ', en: 'Digital menu', updated: '2026-12-27',
    aboutGe: 'QR და NFC მენიუ რესტორნისთვის, შეკვეთით მაგიდიდან', aboutEn: 'QR and NFC menu for restaurants, with ordering from the table' },
] as const
