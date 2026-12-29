import type { Faq } from './faq'
import { PRICES as P } from './prices'

/* Questions for the three guide pages. Bank figures were read on the banks'
   own pages on BANKS_CHECKED, Google's steps on its help pages the same day.
   Check them again before changing the date. */
export const BANKS_CHECKED = '2026-12-30'
export const TBC_POS = 'https://tbcbank.ge/ka/business/payment-systems/pos-terminals'
export const BOG_POS = 'https://bankofgeorgia.ge/ka/business/gadakhdebi/terminal'

type Row = { ge: string; en: string; monthGe: string; monthEn: string; feeGe: string; feeEn: string; plastic: boolean; ours?: boolean; exGe: string; exEn: string }

/** ex = what 100 payments of 10 GEL in a month come to, from the same tariffs */
export const POS_ROWS: Row[] = [
  {
    ge: 'თიბისის სტანდარტული ტერმინალი', en: 'TBC standard terminal', plastic: true,
    monthGe: 'მინიმუმ 50₾', monthEn: 'at least 50\u00a0GEL', feeGe: '1.5%-დან 2.5%-მდე', feeEn: '1.5% to 2.5%',
    exGe: '50₾', exEn: '50\u00a0GEL',
  },
  {
    ge: 'თიბისის T-POS, Android ტელეფონში', en: 'TBC T-POS, on an Android phone', plastic: true,
    monthGe: '0₾', monthEn: '0\u00a0GEL', feeGe: '1.5%-დან 2.5%-მდე', feeEn: '1.5% to 2.5%',
    exGe: '15₾-დან 25₾-მდე', exEn: '15 to 25\u00a0GEL',
  },
  {
    ge: 'საქართველოს ბანკის ტერმინალი სალარო აპარატით (აქცია 31.12.2026-მდე)', en: 'Bank of Georgia terminal with a cash register (offer until 31 December 2026)', plastic: true,
    monthGe: 'პირველი 3 თვე უფასო, მერე 60₾ (ბრუნვა 2\u00a0000₾-მდე) ან 80₾ (7\u00a0500₾-მდე)', monthEn: 'first 3 months free, then 60\u00a0GEL (turnover up to 2,000) or 80\u00a0GEL (up to 7,500)', feeGe: '0% ქართული ბანკების ბარათზე', feeEn: '0% on Georgian bank cards',
    exGe: '60₾', exEn: '60\u00a0GEL',
  },
  {
    ge: 'QRebi ბარათი, TBC', en: 'QRebi card, TBC', plastic: false, ours: true,
    monthGe: '0₾', monthEn: '0\u00a0GEL', feeGe: '0₾, სხვა ბანკის ბარათზე ბანკს ჰკითხე', feeEn: '0\u00a0GEL; for other banks\' cards ask the bank', exGe: '0₾', exEn: '0\u00a0GEL',
  },
  {
    ge: 'QRebi ბარათი, საქართველოს ბანკი', en: 'QRebi card, Bank of Georgia', plastic: false, ours: true,
    monthGe: '0₾', monthEn: '0\u00a0GEL', feeGe: 'შენთვის 0₾, კლიენტს 1₾ ემატება', feeEn: '0\u00a0GEL for you, the customer pays 1\u00a0GEL', exGe: '0₾', exEn: '0\u00a0GEL',
  },
]

export const POS_FAQ: Faq[] = [
  {
    qGe: 'რა ღირს პოს ტერმინალი თვეში?',
    qEn: 'What does a POS terminal cost a month?',
    aGe: 'თიბისის სტანდარტულ ტერმინალზე თვის მინიმალური საკომისიო 50₾-ია, სალარო ტერმინალზე 60₾. თუ გადახდებიდან იმდენი არ დაგროვდა, სხვაობას ბანკი შენი ანგარიშიდან ავსებს. საქართველოს ბანკის აქციით, რომელიც 2026 წლის 31 დეკემბრამდე მოქმედებს, სალარო აპარატიანი ტერმინალის პირველი 3 თვე უფასოა, მერე თვეში 60₾ ღირს 2 000₾-მდე ბრუნვაზე და 80₾ 7 500₾-მდე ბრუნვაზე. ვადის შემდეგ ტარიფი ბანკთან დააზუსტე.',
    aEn: 'TBC\'s standard terminal has a 50 GEL monthly minimum, the one with a cash register 60 GEL. If your fees do not reach it, the bank takes the difference from your account. Under Bank of Georgia\'s offer, which runs until 31 December 2026, its terminal with a cash register is free for the first 3 months, then costs 60 GEL a month on turnover up to 2,000 GEL and 80 GEL up to 7,500 GEL. After that date, confirm the tariff with the bank.',
  },
  {
    qGe: 'რა საკომისიო აქვს თიბისის ტერმინალს?',
    qEn: 'What are the fees on a TBC terminal?',
    aGe: 'სტანდარტულ ტერმინალზე თიბისის ბარათით გადახდა 1.5%-ია, პარტნიორი ბანკების ბარათით 1.7%, სხვა ქართული ბანკის ბარათით 2%, უცხოურით 2.4%. American Express-ზე 2% ან 2.5%-ია. თითო გადახდაზე მინიმუმ 10 თეთრი იჭრება.',
    aEn: 'On the standard terminal a payment with a TBC card costs 1.5%, with a partner bank\'s card 1.7%, with another Georgian card 2% and with a foreign card 2.4%. American Express is 2% or 2.5%. The minimum is 10 tetri per payment.',
  },
  {
    qGe: 'საქართველოს ბანკს 0%-იანი ტერმინალი აქვს?',
    qEn: 'Does Bank of Georgia have a 0% terminal?',
    aGe: 'აქციით, რომელიც ბანკის საიტის მიხედვით 2026 წლის 31 დეკემბრამდე გრძელდება. ვადის შემდეგ ბანკს ჰკითხე, გაგრძელდა თუ არა. აქცია სალარო აპარატიან ტერმინალზეა, ახალი ბიზნესებისთვის, რომელთა თვიური ბრუნვა 7 500₾-ს არ აღემატება, და ერთ ტერმინალზე ვრცელდება. ქართული ბანკების ბარათებზე საკომისიო 0%-ია. პირველი 3 თვე უფასოა, მერე თვიური გადასახადი 60₾ ან 80₾-ია. უცხოურ ბარათებზე და American Express-ზე ბანკის სტანდარტული საკომისიო მოქმედებს.',
    aEn: 'Through an offer that, according to the bank\'s site, runs until 31 December 2026. After that date, ask the bank whether it was extended. It covers the terminal with a cash register, for new businesses with a turnover of up to 7,500 GEL a month, and one terminal each. Georgian bank cards cost 0%. The first 3 months are free, then the monthly fee is 60 or 80 GEL. Foreign cards and American Express carry the bank\'s standard fee.',
  },
  {
    qGe: 'ტელეფონი ტერმინალად გამომადგება?',
    qEn: 'Can I use my phone as a terminal?',
    aGe: 'დიახ, თიბისის T-POS აპლიკაციით. გჭირდება Android 8.1 ან უფრო ახალი და NFC. თვის მინიმუმი არ აქვს, საკომისიო 1.5%-დან 2.5%-მდეა, თვეში მაქსიმუმ 10 000₾-ის მიღება შეგიძლია. საქართველოს ბანკსაც აქვს ასეთი აპლიკაცია, Terminali: მისი საკომისიო ბანკთან დააზუსტე.',
    aEn: 'Yes, with TBC\'s T-POS app. You need Android 8.1 or newer with NFC. There is no monthly minimum, the fee is 1.5% to 2.5%, and you can take up to 10,000 GEL a month. Bank of Georgia has one too, called Terminali: ask the bank about its fee.',
  },
  {
    qGe: 'როგორ მივიღო გადახდა ტერმინალის გარეშე?',
    qEn: 'How do I take payments without a terminal?',
    aGe: `QRebi-ს გადახდის ბარათით. კლიენტი ტელეფონს ადებს ან QR კოდს ასკანირებს, შენი ბანკის გადახდის გვერდი იხსნება და თანხა პირდაპირ შენს ანგარიშზე ირიცხება. ბარათი ${P.payment}₾ ღირს: ერთხელ იხდი და თვიური გადასახადი არ აქვს.`,
    aEn: `With a QRebi payment card. The customer taps their phone or scans the QR code, your bank's payment page opens and the money goes straight to your account. The card costs ${P.payment} GEL once, with no monthly fee.`,
  },
  {
    qGe: 'როდის სჯობს ტერმინალი ბარათს?',
    qEn: 'When is a terminal the better choice?',
    aGe: 'როცა ბევრი კლიენტი პლასტიკური ბარათით იხდის ან სალარო აპარატი გჭირდება. ჩვენს ბარათზე კლიენტი მხოლოდ ტელეფონით იხდის და სალარო აპარატს ის ვერ ცვლის. შეგიძლია ორივე გქონდეს: ტერმინალი დახლზე, ბარათი კი მიტანისთვის.',
    aEn: 'When many customers pay with a plastic card, or when you need a cash register. With our card customers pay only by phone, and it does not replace a cash register. You can also use both: a terminal at the counter and the card for deliveries.',
  },
  {
    qGe: 'TBC-ის გადახდის ბარათი ავიღო თუ საქართველოს ბანკის?',
    qEn: 'Should I get the payment card for TBC or for Bank of Georgia?',
    aGe: 'პატარა გადახდებზე TBC: საკომისიო 0₾-ია და შპს-ის ანგარიშზეც მუშაობს. თუ კლიენტი სხვა ბანკის, უცხოური ან Amex ბარათით იხდის, საკომისიო TBC ბანკთან დააზუსტე. საქართველოს ბანკის ბარათზე კლიენტს ყოველ გადახდაზე 1₾ ემატება: 10₾-ზე ეს 10%-ია, 100₾-ზე 1%. ის მხოლოდ პირად ანგარიშზე მუშაობს.',
    aEn: 'For small payments, TBC: the fee is 0 GEL and it also works with a company account. If a customer pays with another bank\'s card, a foreign card or Amex, check the fee with TBC. On the Bank of Georgia card the customer pays 1 GEL extra each time, which is 10% of 10 GEL but only 1% of 100 GEL. It works with personal accounts only.',
  },
]

export const QR_STEPS = [
  { ge: 'ჩასვი ბმული', en: 'Paste your link', pGe: 'მენიუ, Instagram, Google Maps, გადახდის გვერდი ან ნებისმიერი სხვა მისამართი.', pEn: 'A menu, Instagram, Google Maps, a payment page or any other address.' },
  { ge: 'აირჩიე ფერი', en: 'Pick a colour', pGe: 'ყველა ფერი თეთრ ფონზე კარგად იკითხება.', pEn: 'Every colour reads well on white.' },
  { ge: 'ჩამოტვირთე და შეამოწმე', en: 'Download and test it', pGe: 'PNG ეკრანისთვის, SVG ბეჭდვისთვის. დაბეჭდვამდე ტელეფონით დაასკანერე.', pEn: 'PNG for screens, SVG for print. Scan it with a phone before printing.' },
]

export const QR_FAQ: Faq[] = [
  {
    qGe: 'როგორ შევქმნა QR კოდი უფასოდ?',
    qEn: 'How do I make a QR code for free?',
    aGe: 'ჩასვი ბმული ამ გვერდის ზედა ველში, აირჩიე ფერი და დააჭირე „ჩამოტვირთეს“. რეგისტრაცია და გადახდა არ არის.',
    aEn: 'Paste your link in the field at the top of this page, pick a colour and press Download. There is no sign-up and nothing to pay.',
  },
  {
    qGe: 'QR კოდს ვადა აქვს?',
    qEn: 'Does the QR code expire?',
    aGe: 'არა. კოდში პირდაპირ შენი ბმულია ჩაწერილი, შუამავალი არ არის. სანამ ბმული მუშაობს, კოდიც მუშაობს.',
    aEn: 'No. The code holds your link directly, with no service in between. It works for as long as the link works.',
  },
  {
    qGe: 'დაბეჭდილ QR კოდს ბმულს შევუცვლი?',
    qEn: 'Can I change the link in a printed QR code?',
    aGe: 'არა, ბმული თვითონ კოდშია ჩაწერილი და სხვა ბმულს ახალი კოდი სჭირდება. გვერდის შიგთავსი კი თავისუფლად შეგიძლია შეცვალო: თუ მისამართი იგივეა, კოდიც იგივე რჩება.',
    aEn: 'No, the link is written into the code itself, so another link needs a new code. You can freely change what is on the page: as long as its address is the same, the code stays the same.',
  },
  {
    qGe: 'რა ზომის უნდა იყოს დაბეჭდილი QR კოდი?',
    qEn: 'How big should a printed QR code be?',
    aGe: 'მაგიდაზე ან დახლზე მინიმუმ 2 × 2 სმ. თუ შორიდან ასკანირებენ, გაზარდე: 1 მეტრიდან დაახლოებით 10 სმ. გარშემო თეთრი ჩარჩო დატოვე, მის გარეშე ტელეფონს უჭირს წაკითხვა.',
    aEn: 'On a table or counter, at least 2 × 2 cm. If people scan from further away, make it bigger: about 10 cm from 1 metre. Keep the white border around it, phones struggle without it.',
  },
  {
    qGe: 'QR კოდი სჯობს თუ NFC?',
    qEn: 'QR code or NFC?',
    aGe: `ქიუარ კოდს კამერით ასკანირებენ და ყველა ტელეფონზე მუშაობს. NFC ჩიპს ტელეფონს უბრალოდ ადებენ, კამერის გახსნა არ სჭირდება. QRebi-ს ბარათზე ორივეა, შენი ლოგოთი ${P.customDesign}₾ ღირს.`,
    aEn: `A QR code is scanned with the camera and works on every phone. With an NFC chip people just tap their phone, without opening the camera. A QRebi card has both and costs ${P.customDesign} GEL with your logo.`,
  },
  {
    qGe: 'ჩემს ბმულს ინახავთ?',
    qEn: 'Do you store my link?',
    aGe: 'არა. კოდი შენს ბრაუზერში იქმნება და ბმული ჩვენთან არ იგზავნება.',
    aEn: 'No. The code is made in your browser and the link is not sent to us.',
  },
]

type Guide = { id: string; ge: string; en: string; steps: { ge: string; en: string }[]; noteGe?: string; noteEn?: string; source: string }

export const MAPS_GUIDE: Guide[] = [
  {
    id: 'add', ge: 'ბიზნესის დამატება', en: 'Add your business', source: 'https://support.google.com/business/answer/2911778',
    steps: [
      { ge: 'შედი Google-ის ანგარიშში და გახსენი business.google.com/add', en: 'Sign in to your Google account and open business.google.com/add' },
      { ge: 'დააჭირე „Add your business to Google“-ს და ჩაწერე ბიზნესის სახელი და ტიპი', en: 'Click "Add your business to Google" and enter the name and type of business' },
      { ge: 'მიუთითე მისამართი, ტელეფონი და სამუშაო საათები', en: 'Enter the address, phone number and opening hours' },
      { ge: 'დაადასტურე ბიზნესი იმ გზით, რომელსაც Google შემოგთავაზებს', en: 'Verify the business with the method Google offers you' },
    ],
    noteGe: 'შენი ბიზნესი რუკაზე უკვე ჩანს, მაგრამ პროფილს შენ არ მართავ? იპოვე Google Maps-ში და დააჭირე „Claim this business“-ს.',
    noteEn: 'Is your business already on the map, but you do not manage its profile? Find it on Google Maps and press "Claim this business".',
  },
  {
    id: 'verify', ge: 'დადასტურება', en: 'Verify it', source: 'https://support.google.com/business/answer/7107242',
    steps: [
      { ge: 'Google-ში მოძებნე „my business“ და გახსენი შენი პროფილი', en: 'Search Google for "my business" and open your profile' },
      { ge: 'დააჭირე „Get verified“-ს', en: 'Press "Get verified"' },
      { ge: 'გაიარე ის გზა, რომელსაც Google შემოგთავაზებს: ტელეფონი, SMS, ელფოსტა, ვიდეო ან წერილი ფოსტით', en: 'Follow the method Google offers you: phone, SMS, email, video or a letter by post' },
    ],
    noteGe: 'რომელ გზებს შემოგთავაზებს, Google წყვეტს. თუ რამდენიმეა, აირჩიე ერთ-ერთი. შემოწმებას, ჩვეულებრივ, 5 სამუშაო დღემდე სჭირდება.',
    noteEn: 'Google decides which methods to offer you. If there are several, pick one. The check usually takes up to 5 business days.',
  },
  {
    id: 'address', ge: 'მისამართის შესწორება', en: 'Fix the address', source: 'https://support.google.com/business/answer/2853879',
    steps: [
      { ge: 'გახსენი შენი პროფილი და აირჩიე „Edit profile“, მერე „Location“', en: 'Open your profile and choose "Edit profile", then "Location"' },
      { ge: '„Business location“-თან დააჭირე რედაქტირებას და ჩაწერე სწორი მისამართი', en: 'Next to "Business location" press edit and enter the right address' },
      { ge: 'თუ რუკა ვერ პოულობს, აირჩიე „Adjust“ და ნიშნული სწორ ადგილას დასვი', en: 'If the map cannot find it, choose "Adjust" and put the pin in the right place' },
      { ge: 'შეინახე', en: 'Save' },
    ],
    noteGe: 'მისამართის შეცვლის შემდეგ Google-მა შეიძლება პროფილის ხელახლა დადასტურება მოგთხოვოს.',
    noteEn: 'After an address change Google may ask you to verify the profile again.',
  },
  {
    id: 'link', ge: 'შეფასების ბმული', en: 'Get your review link', source: 'https://support.google.com/business/answer/16816815',
    steps: [
      { ge: 'კომპიუტერით გახსენი შენი ბიზნესის პროფილი', en: 'Open your business profile on a computer' },
      { ge: 'აირჩიე „Read reviews“, მერე „Get more reviews“', en: 'Choose "Read reviews", then "Get more reviews"' },
      { ge: 'დააკოპირე ბმული ან შეინახე QR კოდი', en: 'Copy the link or save the QR code' },
    ],
    noteGe: 'ეს ის ბმულია, რომელსაც შეფასების ბარათი ხსნის.',
    noteEn: 'This is the link a review card opens.',
  },
]

export const MAPS_FAQ: Faq[] = [
  {
    qGe: 'ბიზნესი არ მაქვს. სახლის მისამართის დამატება გუგლში შეიძლება?',
    qEn: 'I have no business. Can I add a home address to Google Maps?',
    aGe: 'დიახ, ბიზნესის პროფილი არ გჭირდება. გახსენი Google Maps ტელეფონში, დააჭირე „Contribute“-ს და აირჩიე „Update address“. რუკა შენობის ცენტრზე გადაწიე, ჩაწერე მისამართი და გააგზავნე. Google ყველა შესწორებას ამოწმებს, ამიტომ რუკაზე მაშინვე არ ჩანს. რუკის შესწორებას Google მხოლოდ ზოგ ქვეყანასა და რეგიონში იღებს.',
    aEn: 'Yes, you do not need a business profile. Open Google Maps on your phone, tap "Contribute" and choose "Update address". Move the map to the centre of the building, enter the address and send it. Google reviews every edit, so it does not show on the map straight away. Google takes map corrections only in some countries and regions.',
  },
  {
    qGe: 'Google Maps-ზე ბიზნესის დამატება ფასიანია?',
    qEn: 'Does it cost anything to add a business to Google Maps?',
    aGe: 'არა, უფასოა. პროფილის შექმნაც, დადასტურებაც და შესწორებაც.',
    aEn: 'No, it is free: creating the profile, verifying it and editing it.',
  },
  {
    qGe: 'რამდენ ხანში გამოჩნდება ბიზნესი ძებნაში?',
    qEn: 'How long until my business shows up in search?',
    aGe: 'დადასტურების შემოწმებას 5 სამუშაო დღემდე სჭირდება. Google წერს, რომ ახალი პროფილის ძებნაში სტაბილურად გამოჩენას შეიძლება 30 დღემდე დასჭირდეს.',
    aEn: 'The verification check takes up to 5 business days. Google says a new profile can take up to 30 days to show up consistently in search.',
  },
  {
    qGe: 'ობიექტი არ მაქვს და კლიენტთან მივდივარ. მისამართი დავწერო?',
    qEn: 'I have no premises and go to my customers. Should I show an address?',
    aGe: 'არა. თუ კლიენტთან შენ მიდიხარ, Google გირჩევს, მისამართი დამალო და მხოლოდ მომსახურების ზონა აჩვენო. პროფილში გამორთე „Show business address to customers“.',
    aEn: 'No. If you go to your customers, Google asks you to hide the address and show only your service area. Turn off "Show business address to customers" in the profile.',
  },
  {
    qGe: 'შეფასებისთვის ფასდაკლება ან საჩუქარი შემიძლია შევთავაზო?',
    qEn: 'Can I offer a discount or a gift for a review?',
    aGe: 'არა, Google ამას კრძალავს და ასეთ შეფასებებს შლის. უბრალოდ სთხოვე ყველა კლიენტს, მათ შორის უკმაყოფილოსაც.',
    aEn: 'No, Google forbids it and removes such reviews. Simply ask every customer, including the unhappy ones.',
  },
  {
    qGe: 'როგორ მივიღო მეტი Google შეფასება?',
    qEn: 'How do I get more Google reviews?',
    aGe: `სთხოვე მაშინ, როცა კლიენტი ჯერ კიდევ შენთანაა, და ძებნა გაუადვილე. QRebi-ს ბარათზე ტელეფონის ერთი მიდებით პირდაპირ შენი შეფასების გვერდი იხსნება. ბარათი ${P.reviewPlain}₾-დან ღირს.`,
    aEn: `Ask while the customer is still with you, and spare them the searching. With a QRebi card one tap opens your review page. The card costs from ${P.reviewPlain} GEL.`,
  },
]
