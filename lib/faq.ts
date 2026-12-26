import { PRICES } from './prices'

/* Questions people ask before they pick up the phone, shared by the home page
   (where they are shown) and the structured data (where they are repeated for
   search engines). Anything in structured data must be visible on the page,
   so both read from this one list. */
export type Faq = { qGe: string; qEn: string; aGe: string; aEn: string }

export const FAQ: Faq[] = [
  {
    qGe: 'აპლიკაციის ჩამოტვირთვა სჭირდება კლიენტს?',
    qEn: 'Does the customer need to install an app?',
    aGe: 'არა. ტელეფონს მიადებს ბარათს და გვერდი ბრაუზერში იხსნება. ჩამოსატვირთი არაფერია.',
    aEn: 'No. They hold the phone near the card and the page opens in the browser. There is nothing to download.',
  },
  {
    qGe: 'რომელი ტელეფონები კითხულობენ ბარათს?',
    qEn: 'Which phones can read the card?',
    aGe: 'თანამედროვე iPhone-ები და Android-ის ტელეფონები NFC-ს კითხულობენ. ვისაც ძველი ტელეფონი აქვს, მისთვის ბარათს QR კოდსაც ვატანთ.',
    aEn: 'Modern iPhones and Android phones read NFC. For older handsets we can put a QR code on the card as well.',
  },
  {
    qGe: 'გადარიცხვისას ფული ჩვენთან გადის?',
    qEn: 'Does the money go through you when someone pays?',
    aGe: 'არა. კლიენტი თავისი ბანკიდან პირდაპირ შენს ანგარიშზე რიცხავს. ბარათი მხოლოდ ანგარიშის ნომრებს აჩვენებს და ბანკის არჩევაში ეხმარება.',
    aEn: 'No. The customer sends it from their own bank straight to your account. The card only shows your account numbers and helps them pick their bank.',
  },
  {
    qGe: 'რამდენი ბანკის ანგარიში დაიდება ერთ ბარათზე?',
    qEn: 'How many bank accounts fit on one card?',
    aGe: 'რამდენიც გჭირდება. ნომრებს გვიგზავნი და ბარათის გვერდზე ჩავწერთ. ბარათზე პაროლი ან ბარათის მონაცემები არ იწერება.',
    aEn: 'As many as you need. You send us the numbers and we put them on the card\'s page. No passwords or card details are ever stored on it.',
  },
  {
    qGe: 'ბმულის შეცვლა თუ დამჭირდა, ახალი ბარათი უნდა ვიყიდო?',
    qEn: 'If I want to change the link, do I need a new card?',
    aGe: 'არა. ბმულს ნებისმიერ დროს ვცვლით, ბარათი კი იგივე რჩება. დღეს შეფასების გვერდს ხსნის, ხვალ მენიუს ან გადარიცხვის გვერდს.',
    aEn: 'No. We change the link any time and the card stays the same. Today it opens a review page, tomorrow the menu or the transfer page.',
  },
  {
    qGe: 'მენიუში კერძს და ფასს თვითონ შევცვლი?',
    qEn: 'Can I change dishes and prices in the menu myself?',
    aGe: 'დიახ. ცვლილება წამებში აისახება და მაშინვე ჩანს ყველა მაგიდაზე. ხელახლა ბეჭდვა აღარ არის საჭირო.',
    aEn: 'Yes. A change takes seconds and shows on every table at once. Nothing needs reprinting.',
  },
  {
    qGe: 'ბარათი ჩემი ლოგოთი იქნება?',
    qEn: 'Will the card carry my logo?',
    aGe: 'დიახ, ბარათს შენი ლოგოთი და შენი ფერებით ვამზადებთ.',
    aEn: 'Yes, the card is made with your logo and your colours.',
  },
  {
    qGe: 'თბილისის გარეთ თუ აგზავნით?',
    qEn: 'Do you deliver outside Tbilisi?',
    aGe: 'დიახ, მიწოდება მთელ საქართველოშია.',
    aEn: 'Yes, we deliver across Georgia.',
  },
]

/** Questions about the digital menu itself: the page /qr-menu answers exactly
 *  what someone typing "QR მენიუ" or "ციფრული მენიუ რესტორნისთვის" wants to know. */
export const MENU_FAQ: Faq[] = [
  {
    qGe: 'რა არის ციფრული მენიუ QR კოდით ან NFC ბარათით?',
    qEn: 'What is a digital menu with a QR code or NFC card?',
    aGe: 'ეს მენიუა, რომელიც სტუმრის ტელეფონში იხსნება. მაგიდაზე დევს NFC ბარათი ან QR კოდი, სტუმარი ტელეფონს მიაახლოებს ან დაასკანირებს და მენიუ ბრაუზერში იხსნება. აპლიკაციის ჩამოტვირთვა არ სჭირდება და ქაღალდის მენიუ აღარ არის საჭირო.',
    aEn: 'It is a menu that opens on the guest\'s phone. An NFC card or QR code sits on the table; the guest taps or scans it and the menu opens in the browser. No app to download, no paper menu to reprint.',
  },
  {
    qGe: 'QR კოდი სჯობს თუ NFC ბარათი?',
    qEn: 'QR code or NFC card, which is better?',
    aGe: 'ორივე ერთსა და იმავე მენიუს ხსნის. NFC-ზე სტუმარი ტელეფონს უბრალოდ მიადებს, QR-ზე კი დაასკანირებს. ამიტომ ბარათს ორივეს ვატანთ: თანამედროვე ტელეფონები NFC-ს კითხულობენ, ძველებს QR კოდი ეხმარება.',
    aEn: 'Both open the same menu. With NFC the guest just holds the phone near the card; with QR they scan it. We put both on the card: modern phones read NFC, and older ones use the QR code.',
  },
  {
    qGe: 'სტუმარს შეუძლია მენიუდანვე შეუკვეთოს?',
    qEn: 'Can guests order straight from the menu?',
    aGe: 'დიახ. სტუმარი კალათაში აგროვებს კერძებს, ირჩევს მაგიდას და შეკვეთას აგზავნის. ჩვენს ცოცხალ მაგალითში, რესტორან „ჩიტო გვრიტოში“, შეკვეთა რესტორნის WhatsApp-ზე მიდის.',
    aEn: 'Yes. The guest fills a basket, picks the table and sends the order. In our live example, Chito Gvrito restaurant, the order goes to the restaurant\'s WhatsApp.',
  },
  {
    qGe: 'კერძს და ფასს თვითონ შევცვლი?',
    qEn: 'Can I change dishes and prices myself?',
    aGe: 'დიახ. ფასი ან კერძი წამებში იცვლება და მაშინვე ჩანს ყველა მაგიდაზე. ტიპოგრაფიაში ხელახლა დაბეჭდვა აღარ არის საჭირო.',
    aEn: 'Yes. A price or a dish changes in seconds and shows on every table at once. Nothing needs reprinting.',
  },
  {
    qGe: 'ვინ აწყობს მენიუს და რა ღირს?',
    qEn: 'Who builds the menu, and what does it cost?',
    aGe: `მენიუს სისტემას თავიდან ბოლომდე ჩვენ ვაწყობთ: შენი კერძებით, ფასებით და ბრენდის ფერებით. მენიუს საიტი 18+ ენაზე, ფოტოებით ${PRICES.menuSite}₾ ღირს ერთჯერადად და ${PRICES.menuSiteMonthly}₾ თვეში. დამატებებზე, მაგალითად მიმტანის გამოძახებაზე, ფასი ცალკეა: დატოვე ნომერი და დაგირეკავთ სამუშაო საათებში.`,
    aEn: `We build the whole menu system for you: your dishes, your prices and your brand colours. The menu website, in 18+ languages with photos, costs ${PRICES.menuSite} GEL once and ${PRICES.menuSiteMonthly} GEL a month. Extras such as the waiter call are priced separately: leave your number and we will call you during working hours.`,
  },
  {
    qGe: 'რომელ ობიექტებს ერგება ციფრული მენიუ?',
    qEn: 'Which venues is a digital menu suited to?',
    aGe: 'რესტორანს, კაფეს, ბარს, სასტუმროს რესტორანს და საცხობს. ყველგან, სადაც სტუმარი მაგიდასთან ან დახლთან მენიუს ეძებს.',
    aEn: 'Restaurants, cafés, bars, hotel restaurants and bakeries: anywhere a guest looks for the menu at a table or counter.',
  },
]
