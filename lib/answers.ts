import type { Faq } from './faq'
import { DELIVERY as D, DELIVERY_EN, DELIVERY_GE, PRICES as P } from './prices'

/* Direct answers to the exact questions people type into Google or ask an AI
   assistant. One question, one complete answer that still makes sense when it
   is quoted on its own. The pages show them, the structured data repeats them
   and /llms.txt lists them as plain text: everyone gets the same words.

   Only confirmed facts go here. No delivery time and no result promises. */

export const PAYMENT_FAQ: Faq[] = [
  {
    qGe: 'რა ღირს გადახდის NFC ბარათი?',
    qEn: 'How much does an NFC payment card cost in Georgia?',
    aGe: `QRebi-ს გადახდის ბარათი ${P.payment}₾ ღირს. ერთხელ იხდი, თვიური გადასახადი და ვადა არ აქვს. ${DELIVERY_GE}.`,
    aEn: `The QRebi payment card costs ${P.payment} GEL. You pay once: there is no monthly fee and no expiry. ${DELIVERY_EN}.`,
  },
  {
    qGe: 'როგორ იხდის კლიენტი ბარათით?',
    qEn: 'How does a customer pay with the card?',
    aGe: 'კლიენტი ტელეფონს ბარათს ადებს ან QR კოდს ასკანირებს და შენი ბანკის გადახდის გვერდი იხსნება. კლიენტი თანხას წერს, ადასტურებს და ფული პირდაპირ შენს ანგარიშზე ირიცხება. ახალი აპლიკაციის ჩამოტვირთვა არ სჭირდება.',
    aEn: 'The customer holds their phone to the card or scans the QR code and your bank\'s payment page opens. They type the amount and confirm, and the money goes straight to your account. There is no new app to download.',
  },
  {
    qGe: 'რა საკომისიო აქვს TBC-ის გადახდის ბარათს?',
    qEn: 'What is the fee on the TBC payment card?',
    aGe: 'TBC-ის გადახდის ბარათზე საკომისიო 0₾-ია. თუ კლიენტი სხვა ბანკის, უცხოური ან Amex ბარათით იხდის, პირობები TBC ბანკთან გადაამოწმე.',
    aEn: 'The fee on the TBC payment card is 0 GEL. If a customer pays with another bank\'s card, a foreign card or Amex, check the terms with TBC.',
  },
  {
    qGe: 'რა საკომისიო აქვს საქართველოს ბანკის გადახდის ბარათს?',
    qEn: 'What is the fee on the Bank of Georgia payment card?',
    aGe: '1₾ თითო გადახდაზე. ეს ბანკის ფიქსირებული საკომისიოა და მას კლიენტი იხდის, შენ არა.',
    aEn: '1 GEL per payment. It is the bank\'s fixed fee, and the customer who pays you covers it, not you.',
  },
  {
    qGe: 'შპს-ის ანგარიშზე მუშაობს გადახდის ბარათი?',
    qEn: 'Does the payment card work with a company (LLC) account?',
    aGe: 'TBC-ზე დიახ: ბარათი მუშაობს პირად ანგარიშზეც და შპს-ის ანგარიშზეც. საქართველოს ბანკზე მხოლოდ პირად ანგარიშზე მუშაობს.',
    aEn: 'With TBC, yes: the card works with both personal and company accounts. With Bank of Georgia it works with personal accounts only.',
  },
  {
    qGe: 'Apple Pay-ით გადახდა შეიძლება?',
    qEn: 'Can customers pay with Apple Pay?',
    aGe: 'დიახ. TBC-ის გადახდის ბარათზე კლიენტი Apple Pay-ითაც იხდის და სხვადასხვა ბანკიდანაც. თუ სხვა ბანკის ბარათით იხდის, საკომისიო TBC ბანკთან დააზუსტე.',
    aEn: 'Yes. With the TBC payment card, customers can pay with Apple Pay and from different banks. For payments with another bank\'s card, check the fee with TBC.',
  },
  {
    qGe: 'რით განსხვავდება გადახდის ბარათი პოს ტერმინალისგან?',
    qEn: 'How is the payment card different from a POS terminal?',
    aGe: 'პოს ტერმინალს, ტარიფის მიხედვით, აქვს პროცენტი თითო გადახდაზე, თვიური მინიმუმი ან თვიური გადასახადი. გადახდის ბარათს თვიური გადასახადი არ აქვს: TBC-ზე საკომისიო 0₾-ია, საქართველოს ბანკზე კი კლიენტს ყოველ გადახდაზე 1₾ ემატება. TBC-ზე სხვა ბანკის, უცხოური ან Amex ბარათის პირობა ბანკთან დააზუსტე. სამაგიეროდ ტერმინალზე პლასტიკური ბარათითაც იხდიან, ჩვენს ბარათზე კი მხოლოდ ტელეფონით.',
    aEn: 'Depending on the tariff, a POS terminal has a percentage on each payment, a monthly minimum or a monthly fee. The payment card has no monthly fee: payments are 0 GEL with TBC, and with Bank of Georgia the customer pays 1 GEL each time. With TBC, check the terms for another bank\'s card, a foreign card or Amex with the bank. On the other hand, a terminal also takes plastic cards, while our card works only with a phone.',
  },
  {
    qGe: 'ბანკის QR კოდი უფასოა. ბარათი რატომ მინდა?',
    qEn: 'My bank gives me a free QR code. Why would I need the card?',
    aGe: 'თუ ქაღალდზე ამობეჭდილი QR კოდი გაწყობს, ბარათი არ გჭირდება. ჩვენ იმავე ბმულს ორგმინის ბარათზე ვდებთ, NFC ჩიპით და შენი ლოგოთი: კლიენტი კამერას აღარ ხსნის, ტელეფონს ადებს და გადახდის გვერდი იხსნება.',
    aEn: 'If a QR code printed on paper is enough for you, you do not need the card. We put the same link on a plexiglass card with an NFC chip and your logo: the customer does not open the camera, they tap and the payment page opens.',
  },
  {
    qGe: 'პლასტიკური ბარათით გადახდა შეიძლება?',
    qEn: 'Can customers pay with a plastic card?',
    aGe: 'არა, კლიენტი ტელეფონით იხდის. პლასტიკურ ბარათს ჩვენი ბარათი ვერ კითხულობს. თუ შენი კლიენტები ხშირად პლასტიკური ბარათით იხდიან, პოს ტერმინალი აიღე.',
    aEn: 'No, customers pay with their phone. Our card cannot read a plastic card. If your customers often pay with plastic, get a POS terminal.',
  },
  {
    qGe: 'უცხოელი კლიენტი გადაიხდის?',
    qEn: 'Can foreign customers pay?',
    aGe: 'TBC-ის გვერდზე Apple Pay-ითაც იხდიან, მაგრამ უცხოური და Amex ბარათების პირობები TBC ბანკთან უნდა დააზუსტო. თუ შენი კლიენტების უმეტესობა უცხოელია, პოს ტერმინალი უფრო საიმედოა.',
    aEn: 'The TBC page also takes Apple Pay, but check the terms for foreign and Amex cards with TBC first. If most of your customers are foreign, a POS terminal is the safer choice.',
  },
  {
    qGe: 'TBC-ც მაქვს და საქართველოს ბანკიც. რა დამიჯდება?',
    qEn: 'I use both TBC and Bank of Georgia. What will it cost?',
    aGe: `ორი ბარათი, ჯამში ${2 * P.payment}₾. თითო ბანკს თავისი ბარათი აქვს და თითო ბარათი ${P.payment}₾ ღირს.`,
    aEn: `Two cards, ${2 * P.payment} GEL together. Each bank has its own card and each card costs ${P.payment} GEL.`,
  },
  {
    qGe: 'ინტერნეტი სჭირდება?',
    qEn: 'Does it need the internet?',
    aGe: 'კლიენტის ტელეფონს სჭირდება, რადგან ბანკის გვერდი ინტერნეტით იხსნება. თვითონ ბარათს არც ინტერნეტი სჭირდება და არც დატენვა.',
    aEn: 'The customer\'s phone does, because the bank page opens online. The card itself needs no internet and no charging.',
  },
  {
    qGe: 'QR კოდით გადახდაც შეიძლება?',
    qEn: 'Can customers pay by QR code too?',
    aGe: 'დიახ. ბარათზე QR კოდიც არის: კლიენტი კამერით ასკანირებს და იგივე გადახდის გვერდი იხსნება.',
    aEn: 'Yes. The card also has a QR code: the customer scans it with the camera and the same payment page opens.',
  },
  {
    qGe: 'რა გჭირდებათ, რომ გადახდის ბარათი დამიმზადოთ?',
    qEn: 'What do you need to make my payment card?',
    aGe: 'შენი ბანკის გადახდის ბმული, ლოგო, მისამართი და ტელეფონის ნომერი. ლოგო თუ არ გაქვს, ბარათზე შენს სახელს დავწერთ.',
    aEn: 'Your bank payment link, your logo, an address and a phone number. If you have no logo, we put your name on the card.',
  },
  {
    qGe: 'სად ვიპოვო ბანკის გადახდის ბმული?',
    qEn: 'Where do I find my bank payment link?',
    aGe: 'TBC-ის მობაილბანკში გახსენი ანგარიში, დააჭირე „გაზიარებას“ და აირჩიე „ბმულით გაზიარება“. საქართველოს ბანკის აპში გახსენი „გადარიცხვა“, მერე „თანხის მოთხოვნა“ და „თანხის ბმულით მოთხოვნა“. თუ ვერ იპოვე, მოგვწერე და დაგეხმარებით.',
    aEn: 'In the TBC app, open your account, tap Share and choose to share it by link. In the Bank of Georgia app, open Transfer, then Request money, then Request by link. If you cannot find it, message us and we will help.',
  },
]

export const REVIEW_FAQ: Faq[] = [
  {
    qGe: 'რა ღირს Google შეფასების ბარათი?',
    qEn: 'How much does a Google review card cost?',
    aGe: `სტანდარტული დიზაინით, სადგამის გარეშე ${P.reviewPlain}₾. სადგამით ${P.reviewStand}₾, შენი ლოგოთი და დიზაინითაც ${P.customDesign}₾. ერთხელ იხდი, თვიური გადასახადი არ აქვს.`,
    aEn: `${P.reviewPlain} GEL with the standard design and no stand. ${P.reviewStand} GEL with a stand, and ${P.customDesign} GEL with your own logo and design. You pay once, with no monthly fee.`,
  },
  {
    qGe: 'რა არის NFC ბარათი?',
    qEn: 'What is an NFC card?',
    aGe: 'ბარათი, რომელშიც პატარა ჩიპია. კლიენტი ტელეფონს ადებს და ტელეფონში შენი გვერდი იხსნება. დატენვა, ბატარეა და აპლიკაცია არ სჭირდება.',
    aEn: 'A card with a small chip inside. The customer holds their phone to it and your page opens. It needs no charging, no battery and no app.',
  },
  {
    qGe: 'როგორ მუშაობს Google შეფასების NFC ბარათი?',
    qEn: 'How does an NFC Google review card work?',
    aGe: 'კლიენტი ტელეფონს ბარათს ადებს ან QR კოდს ასკანირებს და პირდაპირ შენი ბიზნესის შეფასების გვერდი იხსნება Google-ზე. სახელის ძებნა და აპლიკაცია არ სჭირდება.',
    aEn: 'The customer holds their phone to the card or scans the QR code and your business\'s Google review page opens straight away. No searching for the name and no app to download.',
  },
  {
    qGe: 'როგორ მივიღო მეტი შეფასება Google-ზე?',
    qEn: 'How do I get more Google reviews for my business?',
    aGe: 'შეფასება მაშინ სთხოვე, როცა კლიენტი კმაყოფილია და ჯერ კიდევ შენთანაა. ბარათი დახლზე ან მაგიდაზე დევს და შეფასების გვერდს ერთი შეხებით ხსნის, ამიტომ კლიენტს მოგვიანებით ძებნა აღარ უწევს.',
    aEn: 'Ask while the customer is happy and still with you. The card sits on the counter or table and opens the review page in one tap, so nobody has to look for it later.',
  },
  {
    qGe: 'რა გჭირდებათ ბარათის გასააქტიურებლად?',
    qEn: 'What do you need to activate the card?',
    aGe: 'მხოლოდ შენი ბიზნესის Google Maps-ის ბმული. ბარათი უკვე გამართული მოგივა და მაშინვე გამოიყენებ.',
    aEn: 'Only your business\'s Google Maps link. The card arrives already set up and ready to use.',
  },
  {
    qGe: 'სად უნდა დავდო ბარათი?',
    qEn: 'Where should I put the card?',
    aGe: 'სადგამიანი ბარათი დახლზე, სალაროსთან ან მაგიდაზე დგას. სადგამის გარეშე ბარათი კი ორმხრივი სკოჩით ეწებება ნებისმიერ ზედაპირს.',
    aEn: 'The card with a stand goes on the counter, at the till or on a table. The one without a stand fixes to any surface with double-sided tape.',
  },
  {
    qGe: 'Tripadvisor-ზე, Booking-სა და Airbnb-ზეც მუშაობს?',
    qEn: 'Does it work for Tripadvisor, Booking and Airbnb too?',
    aGe: 'დიახ, ბარათი შენს გვერდს ამ საიტებზეც ხსნის. გაითვალისწინე: Booking-სა და Airbnb-ზე შეფასებას მხოლოდ ის სტუმარი წერს, ვინც იქიდან დაჯავშნა. თუ ყველასგან გინდა შეფასება, Google აირჩიე.',
    aEn: 'Yes, the card can open your page on those sites too. Note that on Booking and Airbnb only guests who booked there can write a review. If you want reviews from everyone, choose Google.',
  },
  {
    qGe: 'რისგან მზადდება ბარათი?',
    qEn: 'What is the card made of?',
    aGe: 'ორგმინისგან, შიგნით NFC ჩიპით. ვამზადებთ საქართველოში.',
    aEn: 'Plexiglass with an NFC chip inside. It is made in Georgia.',
  },
]

export const SOCIAL_FAQ: Faq[] = [
  {
    qGe: 'რა ღირს Instagram-ის NFC ბარათი?',
    qEn: 'How much does an Instagram NFC card cost?',
    aGe: `${P.social}₾. იგივე ფასია Facebook-ის და TikTok-ის ბარათზეც. ერთხელ იხდი, თვიური გადასახადი არ აქვს.`,
    aEn: `${P.social} GEL. Facebook and TikTok cards cost the same. You pay once, with no monthly fee.`,
  },
  {
    qGe: 'როგორ მუშაობს სოცქსელის ბარათი?',
    qEn: 'How does the social card work?',
    aGe: 'კლიენტი ტელეფონს ბარათს ადებს ან QR კოდს ასკანირებს და შენი პროფილი იხსნება. სახელის ძებნა აღარ უწევს, პირდაპირ გამოგიწერს.',
    aEn: 'The customer holds their phone to the card or scans the QR code and your profile opens. They don\'t have to search for your name, they just follow you.',
  },
  {
    qGe: 'ერთ ბარათზე რამდენიმე სოცქსელი ეტევა?',
    qEn: 'Can one card hold several social networks?',
    aGe: 'დიახ. ბარათმა შეიძლება გახსნას ერთი გვერდი, სადაც Instagram, Facebook და TikTok ერთად ჩანს, ან პირდაპირ ერთი პროფილი.',
    aEn: 'Yes. The card can open one page with your Instagram, Facebook and TikTok together, or go straight to a single profile.',
  },
  {
    qGe: 'მენიუს, Wi-Fi-ს და Google შეფასებას ერთ ბარათზე დამიდებთ?',
    qEn: 'Can one card hold my menu, Wi-Fi and Google review as well?',
    aGe: `დიახ. ერთი ბარათი ხსნის გვერდს, სადაც მენიუ, Wi-Fi, სოცქსელი და Google შეფასება ერთადაა. ცალი ${P.allInOne}₾ ღირს. თუ ციფრული მენიუ ჯერ არ გაქვს, მენიუს საიტი ცალკეა: ${P.menuSite}₾ ერთხელ და ${P.menuSiteMonthly}₾ თვეში.`,
    aEn: `Yes. One card opens a page with your menu, Wi-Fi, social page and Google review together. It costs ${P.allInOne} GEL each. If you don't have a digital menu yet, the menu website is separate: ${P.menuSite} GEL once and ${P.menuSiteMonthly} GEL a month.`,
  },
  {
    qGe: 'რისგან მზადდება სოცქსელის ბარათი?',
    qEn: 'What is the social card made of?',
    aGe: 'ორგმინისგან, შიგნით NFC ჩიპით და QR კოდით, შენი ლოგოთი და ფერებით. ვამზადებთ საქართველოში.',
    aEn: 'Plexiglass, with an NFC chip and a QR code, in your colours with your logo. It is made in Georgia.',
  },
]

/** "Which card is right for me?", one real situation at a time. */
export const WHICH_CARD: Faq[] = [
  {
    qGe: 'სილამაზის სალონი ან ბარბერშოპი მაქვს. რომელი ბარათი ავიღო?',
    qEn: 'I run a beauty salon or barbershop. Which card should I get?',
    aGe: `Google შეფასების ბარათი სადგამით და Instagram-ის ბარათი. ცალი ${P.reviewStand}₾, ორივე ერთად ${P.reviewStand + P.social}₾. კლიენტს წასვლამდე შეუძლია შეფასება დაგიწეროს და გამოგიწეროს.`,
    aEn: `A Google review card with a stand and an Instagram card. ${P.reviewStand} GEL each, ${P.reviewStand + P.social} GEL for both. The client can leave a review and follow you before they go.`,
  },
  {
    qGe: 'რესტორანი მაქვს 12 მაგიდით. რა დამიჯდება მენიუს ბარათები?',
    qEn: 'My restaurant has 12 tables. What will menu cards cost me?',
    aGe: `თითო მაგიდაზე ერთი ბარათი ${P.menuCard}₾-ია, 12 მაგიდაზე ჯამში ${12 * P.menuCard}₾. თუ ციფრული მენიუ ჯერ არ გაქვს, საიტი ცალკე ღირს: ${P.menuSite}₾ ერთჯერადად და ${P.menuSiteMonthly}₾ თვეში.`,
    aEn: `One card per table is ${P.menuCard} GEL, so 12 tables come to ${12 * P.menuCard} GEL. If you don't have a digital menu yet, the website is separate: ${P.menuSite} GEL once and ${P.menuSiteMonthly} GEL a month.`,
  },
  {
    qGe: 'ტაქსისტი ან კურიერი ვარ. როგორ მივიღო უნაღდო გადახდა პოს ტერმინალის გარეშე?',
    qEn: 'I drive a taxi or deliver. How can I take cashless payment without a POS terminal?',
    aGe: `გადახდის ბარათით, ${P.payment}₾. კლიენტი ტელეფონს ადებს და თანხა პირდაპირ შენს ანგარიშზე ირიცხება. TBC-ზე საკომისიო 0₾-ია. საქართველოს ბანკზე კლიენტს ყოველ გადახდაზე 1₾ ემატება, ამიტომ პატარა თანხებისთვის TBC აირჩიე: 10₾-იან მგზავრობაში 1₾ უკვე 10%-ია. თუ კლიენტი სხვა ბანკის, უცხოური ან Amex ბარათით იხდის, საკომისიო TBC ბანკთან დააზუსტე.`,
    aEn: `With a payment card, ${P.payment} GEL. The customer taps their phone and the money goes straight to your account. The fee is 0 GEL with TBC. With Bank of Georgia the customer pays 1 GEL extra each time, so choose TBC for small amounts: on a 10 GEL ride, 1 GEL is already 10%. If a customer pays with another bank's card, a foreign card or Amex, check the fee with TBC.`,
  },
  {
    qGe: 'აპარტამენტს ან კოტეჯს ვაქირავებ. სტუმრისთვის რა გამოვიყენო?',
    qEn: 'I rent out an apartment or cottage. What should I use for guests?',
    aGe: `ერთი ბარათი, სადაც Wi-Fi, შენი გვერდი და შეფასება ერთადაა. ცალი ${P.allInOne}₾ ღირს. სტუმარი პაროლს აღარ გკითხავს.`,
    aEn: `One card with your Wi-Fi, your page and your review link together. It costs ${P.allInOne} GEL each, and guests no longer ask for the password.`,
  },
]

export const PRICES_FAQ: Faq[] = [
  {
    qGe: 'რა ღირს NFC ბარათი საქართველოში?',
    qEn: 'How much does an NFC card cost in Georgia?',
    aGe: `QRebi-ში NFC ბარათი ${P.reviewPlain}₾-დან ღირს. შენი ლოგოთი ან სადგამით ${P.customDesign}₾, გადახდის ბარათი ${P.payment}₾.`,
    aEn: `At QRebi an NFC card starts from ${P.reviewPlain} GEL. With your logo or a stand it is ${P.customDesign} GEL, and a payment card is ${P.payment} GEL.`,
  },
  {
    qGe: 'ბარათს თვიური გადასახადი აქვს?',
    qEn: 'Is there a monthly fee for the card?',
    aGe: 'არა. ბარათს ერთხელ ყიდულობ, თვიური გადასახადი და ვადა არ აქვს. თვიური გადასახადი მხოლოდ ციფრული მენიუს საიტს და ოფიციანტის გამოძახებას აქვს.',
    aEn: 'No. You buy the card once, with no monthly fee and no expiry. Only the digital menu website and the waiter call have a monthly fee.',
  },
  {
    qGe: 'როგორ გადავიხადო?',
    qEn: 'How do I pay for my order?',
    aGe: 'ნაღდი ფულით კურიერთან ან გადარიცხვით. შენ ირჩევ.',
    aEn: 'In cash to the courier or by bank transfer. You choose.',
  },
  {
    qGe: 'რა ღირს მიტანა?',
    qEn: 'How much is delivery?',
    aGe: `თბილისში ${D.tbilisi}₾, რეგიონში ${D.regions}₾, მთელ შეკვეთაზე. ვაგზავნით მთელ საქართველოში. ბარათის ფასში მიტანა არ შედის.`,
    aEn: `${D.tbilisi} GEL in Tbilisi and ${D.regions} GEL elsewhere in Georgia, for the whole order. We deliver across the country. The card price does not include delivery.`,
  },
  {
    qGe: 'როგორ შევუკვეთო?',
    qEn: 'How do I order?',
    aGe: 'მოგვწერე WhatsApp-ზე ან დაგვირეკე: +995 592 10 54 19. გამოგვიგზავნე ლოგო და ბმული, რომელიც ბარათმა უნდა გახსნას. დიზაინს დაბეჭდვამდე გაჩვენებთ.',
    aEn: 'Message us on WhatsApp or call +995 592 10 54 19. Send your logo and the link the card should open. We show you the design before we print.',
  },
  {
    qGe: 'სხვა ზომა ან ბევრი ბარათი რომ მინდოდეს?',
    qEn: 'What if I want another size or many cards?',
    aGe: 'მოგვწერე, რა ზომა, ფორმა და რაოდენობა გჭირდება, და ფასს გეტყვით.',
    aEn: 'Tell us the size, shape and quantity you need and we will give you a price.',
  },
]
