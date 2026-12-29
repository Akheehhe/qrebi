import { DELIVERY as D, DELIVERY_EN, DELIVERY_GE, PRICES as P } from './prices'

/* Questions people ask before they order, shared by the pages (where they are
   shown), the structured data (where they are repeated for search engines) and
   /llms.txt. Anything in structured data must be visible on the page, so all
   of them read these lists. Only confirmed facts go here. */
export type Faq = { qGe: string; qEn: string; aGe: string; aEn: string }

export const FAQ: Faq[] = [
  {
    qGe: 'რა არის NFC ბარათი და როგორ მუშაობს?',
    qEn: 'What is an NFC card and how does it work?',
    aGe: `ბარათი, რომელშიც პატარა ჩიპია. კლიენტი ტელეფონს ადებს და იხსნება გვერდი, რომელიც შენ აირჩიე: გადახდა, Google შეფასება, Instagram ან მენიუ. ბარათზე QR კოდიც არის. ფასი ${P.reviewPlain}₾-დან იწყება.`,
    aEn: `A card with a small chip inside. The customer holds their phone to it and the page you chose opens: payment, Google review, Instagram or a menu. The card also has a QR code. Prices start from ${P.reviewPlain} GEL.`,
  },
  {
    qGe: 'კლიენტმა აპლიკაცია უნდა ჩამოტვირთოს?',
    qEn: 'Does the customer need to install an app?',
    aGe: 'არა. კლიენტი ტელეფონს ბარათს ადებს და გვერდი ბრაუზერში იხსნება. ჩამოსატვირთი არაფერია.',
    aEn: 'No. They hold the phone to the card and the page opens in the browser. There is nothing to download.',
  },
  {
    qGe: 'რომელი ტელეფონი კითხულობს ბარათს?',
    qEn: 'Which phones can read the card?',
    aGe: 'iPhone XS და უფრო ახალი, და NFC-იანი Android ტელეფონი ბარათს ერთი შეხებით კითხულობს. ყველა სხვა ტელეფონით კლიენტი ბარათზე დაბეჭდილ QR კოდს ასკანირებს.',
    aEn: 'iPhone XS and newer, and Android phones with NFC, read the card in one tap. With any other phone the customer scans the QR code printed on it.',
  },
  {
    qGe: 'გადახდილი ფული ჯერ თქვენს ანგარიშზე ხვდება?',
    qEn: 'Does the money pass through your account?',
    aGe: 'არა. თანხა პირდაპირ შენს საბანკო ანგარიშზე ირიცხება. QRebi გადახდაში არ მონაწილეობს.',
    aEn: 'No. The money goes straight to your bank account. QRebi takes no part in the payment.',
  },
  {
    qGe: 'ერთი გადახდის ბარათი ორივე ბანკისთვის მეყოფა?',
    qEn: 'Can one payment card work for both banks?',
    aGe: `არა, თითო ბანკს თავისი ბარათი აქვს: ერთი TBC-ისთვის, ერთი საქართველოს ბანკისთვის. ცალი ${P.payment}₾ ღირს.`,
    aEn: `No, each bank has its own card: one for TBC, one for Bank of Georgia. They cost ${P.payment} GEL each.`,
  },
  {
    qGe: 'ბარათზე ჩემი ლოგო იქნება?',
    qEn: 'Will the card carry my logo?',
    aGe: `დიახ. Google შეფასების ბარათი სტანდარტული დიზაინით ${P.reviewPlain}₾ ღირს, შენი ლოგოთი და ფერებით ${P.customDesign}₾. ლოგო თუ არ გაქვს, ბიზნესის სახელს დავწერთ. დიზაინს დაბეჭდვამდე გაჩვენებთ.`,
    aEn: `Yes. A Google review card is ${P.reviewPlain} GEL with the standard design and ${P.customDesign} GEL with your logo and colours. If you have no logo, we use your business name. We show you the design before printing.`,
  },
  {
    qGe: 'ბმული რომ შემეცვალოს, ახალი ბარათი დამჭირდება?',
    qEn: 'If my link changes, will I need a new card?',
    aGe: 'ბარათზე დაბეჭდილი QR კოდი ერთ ბმულს ხსნის. თუ ბმული შეგეცვალა, მოგვწერე და გეტყვით, იგივე ბარათი გამოგადგება თუ ახალი დაგჭირდება.',
    aEn: 'The QR code printed on the card opens one link. If your link changes, message us and we will tell you whether the same card still works or you need a new one.',
  },
  {
    qGe: 'თბილისის გარეთ აგზავნით?',
    qEn: 'Do you deliver outside Tbilisi?',
    aGe: `დიახ, მთელ საქართველოში. ${DELIVERY_GE}.`,
    aEn: `Yes, across Georgia. ${DELIVERY_EN}.`,
  },
  {
    qGe: 'როგორ გადავიხადო?',
    qEn: 'How do I pay for my order?',
    aGe: 'ნაღდი ფულით კურიერთან ან გადარიცხვით. შენ ირჩევ.',
    aEn: 'In cash to the courier or by bank transfer. You choose.',
  },
]

/** Questions about the digital menu itself: what someone typing "QR მენიუ" or
 *  "ციფრული მენიუ რესტორნისთვის" wants to know. */
export const MENU_FAQ: Faq[] = [
  {
    qGe: 'რა ღირს ციფრული QR მენიუ რესტორნისთვის?',
    qEn: 'How much does a digital QR menu cost?',
    aGe: `მენიუს საიტი 18+ ენაზე, ფოტოებით ${P.menuSite}₾ ღირს ერთჯერადად და ${P.menuSiteMonthly}₾ თვეში. მაგიდის ბარათი NFC-ით და QR კოდით ცალკეა, ცალი ${P.menuCard}₾.`,
    aEn: `The menu website, in 18+ languages with photos, costs ${P.menuSite} GEL once and ${P.menuSiteMonthly} GEL a month. Table cards with NFC and a QR code are separate, ${P.menuCard} GEL each.`,
  },
  {
    qGe: 'რა არის ციფრული მენიუ?',
    qEn: 'What is a digital menu?',
    aGe: 'მენიუ, რომელიც სტუმრის ტელეფონში იხსნება. მაგიდაზე ბარათი დგას, სტუმარი ტელეფონს ადებს ან QR კოდს ასკანირებს და მენიუ ბრაუზერში იხსნება. აპლიკაცია არ სჭირდება.',
    aEn: 'A menu that opens on the guest\'s phone. A card stands on the table, the guest taps it or scans the QR code, and the menu opens in the browser. No app needed.',
  },
  {
    qGe: 'QR კოდი სჯობს თუ NFC?',
    qEn: 'QR code or NFC, which is better?',
    aGe: 'ორივე ერთსა და იმავე მენიუს ხსნის. NFC უფრო სწრაფია: ტელეფონს ადებ და მორჩა. QR კოდი ნებისმიერ ტელეფონზე მუშაობს. ამიტომ ჩვენს ბარათზე ორივეა.',
    aEn: 'Both open the same menu. NFC is faster: hold the phone to the card and that is it. A QR code works with any phone. So our card has both.',
  },
  {
    qGe: 'სტუმარს შეუძლია მენიუდანვე შეუკვეთოს?',
    qEn: 'Can guests order straight from the menu?',
    aGe: 'სტუმარი კერძებს სიაში აგროვებს და მზა სიას ოფიციანტს აჩვენებს. შეკვეთა რესტორნის WhatsApp-ზეც შეიძლება მიდიოდეს: ასე მუშაობს რესტორან „ჩიტო გვრიტოს“ მენიუ.',
    aEn: 'Guests collect dishes in a list and show the finished list to the waiter. The order can also go to the restaurant\'s WhatsApp: the Chito Gvrito menu works that way.',
  },
  {
    qGe: 'ფასი რომ შეიცვალოს, რამე ხელახლა უნდა დაიბეჭდოს?',
    qEn: 'If a price changes, does anything need reprinting?',
    aGe: 'არა. ცვლილება ონლაინ მენიუში შედის და მაშინვე ყველა მაგიდაზე ჩანს. ბარათი იგივე რჩება.',
    aEn: 'No. The change is made in the online menu and shows on every table at once. The card stays the same.',
  },
  {
    qGe: 'რა უნდა გამოგიგზავნოთ, რომ მენიუ ააწყოთ?',
    qEn: 'What do you need from me to build the menu?',
    aGe: 'შენი ახლანდელი მენიუს ფოტოც საკმარისია. კერძები და ფასები ჩვენ შეგვაქვს და თარგმანსაც ჩვენ ვაკეთებთ.',
    aEn: 'A photo of your current menu is enough. We put in the dishes, the prices and the translation.',
  },
  {
    qGe: 'რა დამიჯდება მენიუ 12-მაგიდიან რესტორანში?',
    qEn: 'What does it cost for a restaurant with 12 tables?',
    aGe: `მაგიდის 12 ბარათი ${12 * P.menuCard}₾ და მენიუს საიტი ${P.menuSite}₾: ერთჯერადად ${12 * P.menuCard + P.menuSite}₾, შემდეგ ${P.menuSiteMonthly}₾ თვეში. ბარათების მიტანა თბილისში ${D.tbilisi}₾, რეგიონში ${D.regions}₾.`,
    aEn: `12 table cards for ${12 * P.menuCard} GEL and the menu website for ${P.menuSite} GEL: ${12 * P.menuCard + P.menuSite} GEL once, then ${P.menuSiteMonthly} GEL a month. ${DELIVERY_EN}.`,
  },
  {
    qGe: 'ელექტრონული მენიუ სჯობს თუ დაბეჭდილი?',
    qEn: 'Is a digital menu better than a printed one?',
    aGe: 'ელექტრონულ მენიუში ფასი და კერძი ბეჭდვის გარეშე იცვლება, ფოტოები ეტევა და სტუმარი თავის ენაზე კითხულობს. დაბეჭდილი გამოადგება მას, ვისაც ტელეფონი არ აქვს ან არ უნდა, ამიტომ რამდენიმე ცალი მაინც დაიტოვე.',
    aEn: 'In a digital menu prices and dishes change without printing, there is room for photos and guests read it in their own language. A printed menu still helps guests without a phone, so keep a few copies.',
  },
  {
    qGe: 'რისგან მზადდება მენიუს ბარათი?',
    qEn: 'What is the menu card made of?',
    aGe: 'მყარი პლასტმასისგან: არ ტყდება და არ იმსხვრევა, ამიტომ დატვირთულ რესტორანშიც ძლებს.',
    aEn: 'Hard plastic that does not crack or shatter, so it lasts in a busy restaurant.',
  },
  {
    qGe: 'ოფიციანტის გამოძახება შეიძლება მაგიდიდან?',
    qEn: 'Can guests call the waiter from the table?',
    aGe: `დიახ, ეს ცალკე მომსახურებაა: დამონტაჟება ${P.waiter}₾ და შემდეგ ${P.waiterMonthly}₾ თვეში. სტუმარი ოფიციანტს მაგიდიდან იძახებს და გუნდი ხედავს, რომელ მაგიდასთან უნდა მივიდეს.`,
    aEn: `Yes, as a separate service: ${P.waiter} GEL to install and then ${P.waiterMonthly} GEL a month. The guest calls from the table and your team sees which one.`,
  },
]
