import Image from 'next/image'
import Gallery from '@/components/Gallery'
import HeroDemo from '@/components/HeroDemo'
import JsonLd from '@/components/JsonLd'
import { FAQ } from '@/lib/faq'
import { faqJsonLd } from '@/lib/seo'
import OrderForm from '@/components/OrderForm'
import { EMAIL, PHONE, T, WHATSAPP, WhatsAppIcon } from '@/components/shared'
import {
  Arrow, Bell, Camera, Cart, Check, Contact, Menu, NoFee,
  Pay, Pencil, Rank, Share, Spark, Stand, Star, Tap, Truck, Wifi,
} from '@/components/icons'

const TICKER = [
  { ge: 'ციფრული მენიუ შეკვეთით', en: 'Digital menu with ordering' },
  { ge: 'გადარიცხვა ბარათიდან, ნომრის კარნახის გარეშე', en: 'Bank transfers from a card, no dictating numbers' },
  { ge: 'მეტი Google შეფასება ერთი შეხებით', en: 'More Google reviews in one tap' },
  { ge: 'სოცქსელები ერთი შეხებით', en: 'Social profiles in one tap' },
  { ge: 'აპლიკაცია არ სჭირდება', en: 'No app needed' },
  { ge: 'ბმულს ნებისმიერ დროს ცვლი', en: 'Change the link any time' },
  { ge: 'მიწოდება მთელ საქართველოში', en: 'Delivery across Georgia' },
]

/* What a visitor can be looking for. This is the hero's real navigation: one
   tile per intent, each landing on the section that answers it. Order is the
   order of the sections below. */
const INTENTS = [
  { Icon: Menu, href: '#menu', hGe: 'ციფრული მენიუ', hEn: 'Digital menu',
    pGe: 'შეკვეთით, რესტორნებისთვის', pEn: 'With ordering, for restaurants' },
  { Icon: Pay, href: '#pay', hGe: 'გადარიცხვა', hEn: 'Bank transfers',
    pGe: 'ანგარიშის ნომრები ბარათზე', pEn: 'Your account numbers on a card' },
  { Icon: Star, href: '#review', hGe: 'Google შეფასებები', hEn: 'Google reviews',
    pGe: 'მეტი შეფასება ერთი შეხებით', pEn: 'More reviews in one tap' },
  { Icon: Share, href: '#social', hGe: 'სოცქსელები', hEn: 'Social profiles',
    pGe: 'გამომწერი ერთი შეხებით', pEn: 'Followers in one tap' },
  { Icon: Wifi, href: '#uses', hGe: 'Wi-Fi და სხვა', hEn: 'Wi-Fi and more',
    pGe: 'მიმტანი, სავიზიტო ბარათი', pEn: 'Waiter call, business card' },
]

/* What a single card can be programmed to open. The review is one row here,
   not the whole page: that is the entire point of this section. */
const USES = [
  {
    Icon: Wifi,
    hGe: 'Wi-Fi', hEn: 'Wi-Fi',
    pGe: 'ტელეფონი თავად უერთდება ქსელს. პაროლის კარნახი აღარავის სჭირდება.',
    pEn: 'The phone joins the network by itself. Nobody has to read out a password.',
  },
  {
    Icon: Bell,
    hGe: 'მიმტანის გამოძახება', hEn: 'Call the waiter',
    pGe: 'სტუმარი მაგიდიდან იძახებს მიმტანს და გუნდი მაშინვე ხედავს, რომელი მაგიდიდან იძახებენ.',
    pEn: 'The guest calls the waiter from the table, and your team sees straight away which table it is.',
  },
  {
    Icon: Contact,
    hGe: 'ციფრული სავიზიტო ბარათი', hEn: 'A digital business card',
    pGe: 'შენი საკონტაქტო ინფორმაცია პირდაპირ კლიენტის ტელეფონის კონტაქტებში ინახება.',
    pEn: 'Your contact drops straight into the customer\'s phonebook.',
  },
]


const MENU_POINTS = [
  {
    Icon: Cart,
    hGe: 'შეკვეთა მენიუდანვე', hEn: 'Ordering inside the menu',
    pGe: 'სტუმარი კალათაში აგროვებს კერძებს, ირჩევს მაგიდას და შეკვეთას გიგზავნის. საქართველოში ეს ჯერ ცოტას აქვს.',
    pEn: 'The guest fills a basket, picks the table and sends the order through. Very few places in Georgia have this yet.',
  },
  {
    Icon: Spark,
    hGe: 'AI ინტეგრაცია', hEn: 'AI built in',
    pGe: 'აღწერები, თარგმანი და კერძის რეკომენდაცია სტუმრის არჩევანის მიხედვით. ხელით წერას საათებს აღარ უთმობ.',
    pEn: 'Descriptions, translation and dish suggestions based on what the guest is choosing. No more hours of typing.',
  },
  {
    Icon: Pencil,
    hGe: 'ფასს თვითონ ცვლი', hEn: 'You change the prices',
    pGe: 'ფასი ან კერძი წამებში იცვლება და მაშინვე ჩანს ყველა მაგიდაზე. ტიპოგრაფიაში ხელახლა დაბეჭდვა აღარ არის საჭირო.',
    pEn: 'A price or a dish changes in seconds and shows on every table at once. No print run needed.',
  },
]

const REVIEW_WHO = [
  { ge: 'რესტორანი', en: 'Restaurants' }, { ge: 'სალონი', en: 'Salons' },
  { ge: 'სასტუმრო', en: 'Hotels' }, { ge: 'ტაქსი', en: 'Taxis' }, { ge: 'მაღაზია', en: 'Shops' },
]
const REVIEW_POINTS = [
  {
    Icon: Tap,
    hGe: 'პირდაპირ შეფასების ფანჯარაში', hEn: 'Straight into the review box',
    pGe: 'კლიენტი ბარათს ეხება და შენი ობიექტის შეფასების გვერდი იხსნება. ლინკის ძებნა და ობიექტის სახელის წერა აღარ სჭირდება.',
    pEn: 'The customer taps the card and your review page opens. No searching for a link, no typing your name.',
  },
  {
    Icon: Star,
    hGe: 'Google, Tripadvisor, Booking, Airbnb', hEn: 'Google, Tripadvisor, Booking, Airbnb',
    pGe: 'რომელ გვერდზეც გინდა მეტი შეფასება, იმ გვერდზე გადადის. მოგვიანებით სხვას აირჩევ და ბარათი იგივე რჩება.',
    pEn: 'It sends people to whichever page you want more reviews on. Pick another later; the card stays the same.',
  },
  {
    Icon: Check,
    hGe: 'ადგილზე, სწორ მომენტში', hEn: 'In the room, at the right moment',
    pGe: 'ბარათი მაგიდაზე, დახლზე ან სალაროსთან დევს, ანუ კლიენტს მაშინ სთხოვ შეფასებას, როცა კმაყოფილია.',
    pEn: 'The card sits on the table, counter or till, so you ask while the customer is still happy.',
  },
]

const PAY_WHO = [
  { ge: 'ტაქსისტი', en: 'Taxi drivers' }, { ge: 'კურიერი', en: 'Couriers' },
  { ge: 'ხელოსანი', en: 'Tradespeople' }, { ge: 'პატარა მაღაზია', en: 'Small shops' },
  { ge: 'ტრენერი, მასწავლებელი', en: 'Tutors, trainers' },
]
const PAY_POINTS = [
  {
    Icon: Pay,
    hGe: 'ანგარიშის ნომრები ერთ ბარათზე', hEn: 'Your account numbers on one card',
    pGe: 'რომელი ბანკის ანგარიშებიც გინდა, ყველა ერთ გვერდზე ჩანს. IBAN-ის კარნახი და შეცდომით ჩაწერილი ციფრები აღარ იქნება.',
    pEn: 'Whichever banks you use, they all sit on one page. No dictating an IBAN, no mistyped digits.',
  },
  {
    Icon: Tap,
    hGe: 'კლიენტი თავის ბანკს ირჩევს', hEn: 'The customer picks their bank',
    pGe: 'ეხება ბარათს, ირჩევს თავის ბანკს და გადარიცხვაზე გადადის. ტაქსიდან გადმოსვლამდე გადახდა დასრულებულია.',
    pEn: 'They tap the card, pick their own bank and go straight to the transfer. Paid before they step out of the car.',
  },
  {
    Icon: NoFee,
    hGe: 'ფული პირდაპირ შენს ანგარიშზე მიდის', hEn: 'The money goes straight to you',
    pGe: 'ეს ჩვეულებრივი გადარიცხვაა კლიენტის ბანკიდან შენს ანგარიშზე. თანხა ჩვენთან არ გადის.',
    pEn: 'It is an ordinary bank transfer from the customer\'s bank to your account. The money never passes through us.',
  },
]

const SOCIAL_WHO = [
  { ge: 'ბარბერი, სტილისტი', en: 'Barbers, stylists' }, { ge: 'ფოტოგრაფი', en: 'Photographers' },
  { ge: 'ბლოგერი', en: 'Creators' }, { ge: 'მაღაზია, ბრენდი', en: 'Shops, brands' },
  { ge: 'ივენთი', en: 'Events' },
]
const SOCIAL_POINTS = [
  {
    Icon: Share,
    hGe: 'Instagram, Facebook, TikTok ერთ გვერდზე', hEn: 'Instagram, Facebook, TikTok on one page',
    pGe: 'კლიენტი ეხება ბარათს და ყველა შენი ქსელი ერთად ხედავს. ირჩევს ერთს და გამოწერა ერთი ღილაკია.',
    pEn: 'The customer taps and sees all your profiles together. Pick one and following is a single button.',
  },
  {
    Icon: Spark,
    hGe: 'ან პირდაპირ ერთ პროფილზე', hEn: 'Or straight to a single profile',
    pGe: 'თუ ერთი ქსელი გაქვს მთავარი, ბარათი პირდაპირ მის გვერდს ხსნის, ზედმეტი ნაბიჯის გარეშე.',
    pEn: 'If one network matters most, the card opens that profile directly, with no extra step.',
  },
  {
    Icon: Pencil,
    hGe: 'ლინკს ცვლი, ბარათი იგივეა', hEn: 'Change the link, keep the card',
    pGe: 'ახალი ანგარიში, ახალი კამპანია ან ახალი ბმული? ჩვენ ვცვლით და ახალი ბარათი არ გჭირდება.',
    pEn: 'New account, new campaign or new link? We change it; you do not need a new card.',
  },
]

const STEPS = [
  {
    n: '01', tone: 'a', Icon: Pencil,
    hGe: 'ჩვენ ვპროგრამებთ', hEn: 'We program it',
    pGe: 'გვეუბნები, რა უნდა გახსნას ბარათმა: მენიუ, შეფასება, Wi-Fi ან სულ სხვა რამე.',
    pEn: 'You tell us what the card should open: the menu, a review, Wi-Fi or something else entirely.',
  },
  {
    n: '02', tone: 'b', Icon: Stand,
    hGe: 'დებ მაგიდაზე ან დახლზე', hEn: 'You put it on the table',
    pGe: 'წებოვანი ფირით ნებისმიერ ზედაპირზე მაგრდება: მაგიდაზე, დახლზე, სალაროსთან.',
    pEn: 'Adhesive backing, so it sits on any surface: the table, the counter, the till.',
  },
  {
    n: '03', tone: 'c', Icon: Tap,
    hGe: 'კლიენტი ეხება', hEn: 'The customer taps',
    pGe: 'გვერდი მაშინვე იხსნება. აპლიკაცია არ სჭირდება და ბმულს ნებისმიერ დროს შეცვლი.',
    pEn: 'The page opens instantly. No app to install, and you can change the link any time.',
  },
]

const SERVICES = [
  {
    Icon: Camera,
    hGe: 'ფოტოები Google Maps-ისთვის', hEn: 'Photos for Google Maps',
    pGe: 'შენი სივრცის პროფესიონალური კადრები, რომ პროფილი სანდოდ გამოიყურებოდეს.',
    pEn: 'Professional shots of your space, so people trust the profile.',
  },
  {
    Icon: Rank,
    hGe: 'Google-ის პროფილის მოვლა', hEn: 'Google profile management',
    pGe: 'ვუვლით შენს პროფილს Google-ში, რომ ადგილობრივი ძიების შედეგებში მაღლა გამოჩნდე.',
    pEn: 'We look after your Google profile so you sit higher in local search.',
  },
]

/* Only questions the rest of the page already answers or commits to. Nothing
   here invents a guarantee the business has not made. */
const NEXT = [
  { ge: 'დაგირეკავთ სამუშაო საათებში.', en: 'We call you during working hours.' },
  { ge: 'გავიგებთ, რა სჭირდება შენს ობიექტს.', en: 'We work out what your venue needs.' },
  { ge: 'გაჩვენებთ ვარიანტს და შეთავაზებას მოგიმზადებთ.', en: 'We show you an option and prepare an offer.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />
      {/* ── HERO ─────────────────────────────────────────────────────────
          The banner artwork that used to sit here read "WE WOULD APPRECIATE
          YOUR GOOGLE REVIEW", which made the whole company look like a review
          card. It moved down to the reviews section, where that is true. */}
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">
              <Tap />
              <T ge="NFC ბარათები ბიზნესისთვის" en="NFC cards for your business" />
            </p>

            <h1>
              <T
                ge={<>ერთი შეხება და <mark>კლიენტი უკვე შენთანაა.</mark></>}
                en={<>One tap and <mark>your customer is already with you.</mark></>}
              />
            </h1>

            <p className="lede">
              <T
                ge={<>NFC ბარათს ტელეფონს მიადებ და იხსნება მენიუ, ანგარიშის ნომრები,
                  შეფასების გვერდი ან შენი სოცქსელები. აპლიკაცია არ სჭირდება.</>}
                en={<>Hold a phone to the NFC card and a menu, your bank details, a review page or
                  your social profiles open. No app needed.</>}
              />
            </p>

            {/* The hero used to describe the product. Visitors do not arrive
                for "the product"; they arrive for one job. These tiles are the
                way in: pick yours, land on the answer. */}
            <p className="intents-h"><T ge="რა გჭირდება?" en="What do you need?" /></p>
            <ul className="intents">
              {INTENTS.map((it) => (
                <li key={it.hEn}>
                  <a href={it.href}>
                    <span className="intent-ico"><it.Icon /></span>
                    <span className="intent-txt">
                      <b><T ge={it.hGe} en={it.hEn} /></b>
                      <small><T ge={it.pGe} en={it.pEn} /></small>
                    </span>
                    <Arrow className="intent-go" />
                  </a>
                </li>
              ))}
            </ul>

            {/* "Order your card" promised a checkout the site does not have:
                nothing is priced, every venue is quoted after a conversation.
                The ask now matches what actually happens next. */}
            <div className="hero-cta">
              <a className="btn btn-gold" href="#order">
                <T ge="მინდა NFC ბარათი" en="I want an NFC card" />
                <Arrow />
              </a>
            </div>
          </div>

          <HeroDemo />
        </div>

        {/* the hero stands on its own facts rather than trailing off */}
        <ul className="hero-facts">
          <li><Check /><span><T ge="ბმულს ნებისმიერ დროს ცვლი" en="Change the link any time" /></span></li>
          <li><Truck /><span><T ge="მიწოდება მთელ საქართველოში" en="Delivery across Georgia" /></span></li>
          <li><NoFee /><span><T ge="აპლიკაცია არ სჭირდება" en="No app needed" /></span></li>
        </ul>
      </section>

      {/* ── TICKER ─── the offer, at speed, in the brand's second colour ── */}
      <div className="ticker">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {TICKER.map((t) => (
                <li key={t.en}>
                  <Tap />
                  <T ge={t.ge} en={t.en} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* ── THE MENU SYSTEM ──────────────────────────────────────────────
          The second product, and the one nobody else here is selling. Shown
          with a real client's menu rather than a mock-up. */}
      <section className="menu-sec" id="menu">
        <div className="wrap menu-grid">
          <div className="menu-copy">
            <p className="kicker"><Menu /><T ge="ციფრული მენიუ" en="The digital menu" /></p>
            <h2 data-rise>
              <T
                ge={<>ციფრული მენიუ, <mark>საიდანაც სტუმარი შეკვეთას აგზავნის.</mark></>}
                en={<>A digital menu <mark>you can order from.</mark></>}
              />
            </h2>
            <p className="sec-lede" data-rise>
              <T
                ge="მენიუს სისტემას თავიდან ბოლომდე ჩვენ ვაწყობთ: შენი კერძებით, შენი ფასებით და შენი ბრენდის ფერებით."
                en="We build the whole menu system: your dishes, your prices, your brand's colours."
              />
            </p>
            <ul className="menu-points" data-stagger>
              {MENU_POINTS.map((m, i) => (
                <li key={m.hEn} style={{ '--i': i } as React.CSSProperties}>
                  <span className="inc-icon"><m.Icon /></span>
                  <div>
                    <h3><T ge={m.hGe} en={m.hEn} /></h3>
                    <p><T ge={m.pGe} en={m.pEn} /></p>
                  </div>
                </li>
              ))}
            </ul>
            {/* A mock-up proves nothing. This one is a real restaurant's real
                menu, named, and the visitor can open it and use it right now. */}
            <p className="proof-line" data-rise>
              <Check />
              <T
                ge={<>უკვე მუშაობს: <b>რესტორანი „ჩიტო გვრიტო“</b>, სიონის ქუჩა 8, თბილისი. სქრინებზე მისი ნამდვილი მენიუა.</>}
                en={<>Already running: <b>Chito Gvrito restaurant</b>, 8 Sioni Street, Tbilisi. The screens are its real menu.</>}
              />
            </p>
            <div className="menu-cta">
              <a className="btn btn-gold" href="https://chito-gvrito-menu.vercel.app"
                target="_blank" rel="noopener">
                <T ge="გახსენი ცოცხალი მენიუ" en="Open the live menu" />
                <Arrow />
              </a>
              <a className="btn btn-ghost" href="/qr-menu">
                <T ge="როგორ მუშაობს ციფრული მენიუ" en="How the digital menu works" />
                <Arrow />
              </a>
            </div>
          </div>

          <figure className="menu-shots">
            <Image src="/img/chito-landing.webp" alt="ჩიტო გვრიტოს პირველი გვერდი ენის არჩევის შემდეგ: მენიუ, Google შეფასება, Wi-Fi"
              width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
            <Image src="/img/chito-menu-home.webp" alt="ჩიტო გვრიტოს ციფრული მენიუ ტელეფონში: საფირმო კერძები და კატეგორიები"
              width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
            <Image src="/img/chito-menu-order.webp" alt="კერძების დამატება შეკვეთაში ფოტოებიანი მენიუდან"
              width={760} height={1520} sizes="(max-width:900px) 30vw, 190px" />
            <figcaption>
              <T ge="რესტორანი „ჩიტო გვრიტო“, სიონის ქუჩა: პირველი გვერდი, მენიუ და შეკვეთა" en="Chito Gvrito restaurant, Sioni street: first page, menu and ordering" />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ── BANK TRANSFERS ───────────────────────────────────────────────
          A card that carries the owner's account numbers. The payer picks
          their own bank and goes straight to a transfer. Nothing is processed
          by us, and the copy says so. The screen below is an illustration and
          uses placeholder numbers. */}
      <section className="uc-sec uc-alt" id="pay">
        <div className="wrap uc-grid uc-flip">
          <div className="uc-copy">
            <p className="kicker"><Pay /><T ge="გადარიცხვის ბარათი" en="The transfer card" /></p>
            <h2 data-rise>
              <T
                ge={<>ანგარიშის ნომრები <mark>ერთ შეხებაში.</mark></>}
                en={<>Your account numbers <mark>in one tap.</mark></>}
              />
            </h2>
            <p className="sec-lede" data-rise>
              <T
                ge="ტაქსისტებისთვის, კურიერებისთვის და პატარა ბიზნესებისთვის. ბარათზე შენი ბანკების ანგარიშებია, კლიენტი ეხება, ირჩევს თავის ბანკს და გადარიცხავს."
                en="For taxi drivers, couriers and small businesses. The card holds your bank accounts; the customer taps, picks their bank and transfers."
              />
            </p>
            <p className="who-h"><T ge="ვისთვისაა" en="Who it is for" /></p>
            <ul className="who">
              {PAY_WHO.map((w) => (
                <li key={w.en}><T ge={w.ge} en={w.en} /></li>
              ))}
            </ul>
            <ul className="menu-points" data-stagger>
              {PAY_POINTS.map((m, i) => (
                <li key={m.hEn} style={{ '--i': i } as React.CSSProperties}>
                  <span className="inc-icon"><m.Icon /></span>
                  <div>
                    <h3><T ge={m.hGe} en={m.hEn} /></h3>
                    <p><T ge={m.pGe} en={m.pEn} /></p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="menu-cta">
              <a className="btn btn-gold" href="#order">
                <T ge="მინდა გადარიცხვის ბარათი" en="I want a transfer card" />
                <Arrow />
              </a>
              <a className="btn btn-line" href="/payment-card">
                <T ge="ფასი და საკომისიო" en="Price and fees" />
              </a>
            </div>
          </div>

          <figure className="mock" aria-label="გადარიცხვის გვერდის ილუსტრაცია">
            <div className="mock-phone">
              <p className="mock-top"><Pay /><T ge="გადარიცხვა" en="Transfer" /></p>
              <p className="mock-name"><T ge="გიორგი მ. · ტაქსი" en="Giorgi M. · Taxi" /></p>
              <p className="mock-sub"><T ge="აირჩიე შენი ბანკი" en="Pick your bank" /></p>
              <ul className="mock-banks">
                <li><b>TBC</b><span>GE00 TB 0000 0000 0000 00</span><i aria-hidden="true">›</i></li>
                <li><b>BOG</b><span>GE00 BG 0000 0000 0000 00</span><i aria-hidden="true">›</i></li>
                <li><b>Liberty</b><span>GE00 LB 0000 0000 0000 00</span><i aria-hidden="true">›</i></li>
              </ul>
              <span className="mock-btn"><Pay /><T ge="გადარიცხვა" en="Transfer" /></span>
            </div>
            <figcaption><T ge="ილუსტრაცია: ნომრები პირობითია" en="Illustration: numbers are placeholders" /></figcaption>
          </figure>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────────────────────
          The first thing most people come for. Every use-case section below
          has the same bones: who it is for, what happens on the tap, what to
          do next, and a picture of the screen the customer lands on. */}
      <section className="uc-sec" id="review">
        <div className="wrap uc-grid">
          <div className="uc-copy">
            <p className="kicker"><Star /><T ge="შეფასების ბარათი" en="The review card" /></p>
            <h2 data-rise>
              <T
                ge={<>მეტი Google შეფასება, <mark>ერთი შეხებით.</mark></>}
                en={<>More Google reviews, <mark>in one tap.</mark></>}
              />
            </h2>
            <p className="sec-lede" data-rise>
              <T
                ge="კლიენტი ბარათს ეხება და პირდაპირ შენი ობიექტის შეფასების გვერდზე ხვდება. შეფასებას რაც უფრო ადვილად ტოვებენ, მით მეტს ტოვებენ."
                en="The customer taps the card and lands on your review page. The easier it is to leave a review, the more of them you get."
              />
            </p>
            <p className="who-h"><T ge="ვისთვისაა" en="Who it is for" /></p>
            <ul className="who">
              {REVIEW_WHO.map((w) => (
                <li key={w.en}><T ge={w.ge} en={w.en} /></li>
              ))}
            </ul>
            <ul className="menu-points" data-stagger>
              {REVIEW_POINTS.map((m, i) => (
                <li key={m.hEn} style={{ '--i': i } as React.CSSProperties}>
                  <span className="inc-icon"><m.Icon /></span>
                  <div>
                    <h3><T ge={m.hGe} en={m.hEn} /></h3>
                    <p><T ge={m.pGe} en={m.pEn} /></p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="menu-cta">
              <a className="btn btn-gold" href="#order">
                <T ge="მინდა შეფასების ბარათი" en="I want a review card" />
                <Arrow />
              </a>
              <a className="btn btn-line" href="/google-review-card">
                <T ge="ფასი და კითხვები" en="Price and questions" />
              </a>
            </div>
          </div>

          <figure className="mock" aria-label="შეფასების გვერდის ილუსტრაცია">
            <div className="mock-phone">
              <p className="mock-top"><Star /><T ge="Google შეფასება" en="Google review" /></p>
              <p className="mock-name"><T ge="შენი ობიექტის სახელი" en="Your business name" /></p>
              <p className="mock-stars" aria-hidden="true">★★★★★</p>
              <p className="mock-sub"><T ge="როგორ მოგეწონათ ჩვენთან?" en="How was your visit?" /></p>
              <span className="mock-btn"><Star /><T ge="დაწერე შეფასება" en="Write a review" /></span>
            </div>
            <figcaption><T ge="ილუსტრაცია: რას ხედავს კლიენტი ტელეფონში" en="Illustration: what the customer sees on their phone" /></figcaption>
          </figure>
        </div>
      </section>

      {/* ── SOCIAL ───────────────────────────────────────────────────── */}
      <section className="uc-sec uc-alt" id="social">
        <div className="wrap uc-grid uc-flip">
          <div className="uc-copy">
            <p className="kicker"><Share /><T ge="სოცქსელების ბარათი" en="The social card" /></p>
            <h2 data-rise>
              <T
                ge={<>მეტი გამომწერი, <mark>ერთი შეხებით.</mark></>}
                en={<>More followers, <mark>in one tap.</mark></>}
              />
            </h2>
            <p className="sec-lede" data-rise>
              <T
                ge="ვიზიტის შემდეგ კლიენტს სახელის ძებნა აღარ უწევს. ბარათს ეხება და შენი პროფილი უკვე იხსნება."
                en="After a visit, nobody has to search for your name. They tap the card and your profile is already open."
              />
            </p>
            <p className="who-h"><T ge="ვისთვისაა" en="Who it is for" /></p>
            <ul className="who">
              {SOCIAL_WHO.map((w) => (
                <li key={w.en}><T ge={w.ge} en={w.en} /></li>
              ))}
            </ul>
            <ul className="menu-points" data-stagger>
              {SOCIAL_POINTS.map((m, i) => (
                <li key={m.hEn} style={{ '--i': i } as React.CSSProperties}>
                  <span className="inc-icon"><m.Icon /></span>
                  <div>
                    <h3><T ge={m.hGe} en={m.hEn} /></h3>
                    <p><T ge={m.pGe} en={m.pEn} /></p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="menu-cta">
              <a className="btn btn-gold" href="#order">
                <T ge="მინდა სოცქსელების ბარათი" en="I want a social card" />
                <Arrow />
              </a>
              <a className="btn btn-line" href="/social-card">
                <T ge="ფასი და კითხვები" en="Price and questions" />
              </a>
            </div>
          </div>

          <figure className="mock" aria-label="სოცქსელების გვერდის ილუსტრაცია">
            <div className="mock-phone">
              <p className="mock-top"><Share /><T ge="გამომიწერე" en="Follow me" /></p>
              <p className="mock-name"><T ge="შენი სახელი ან ბრენდი" en="Your name or brand" /></p>
              <ul className="mock-links">
                <li><b>Instagram</b><span>@yourname</span></li>
                <li><b>Facebook</b><span>/yourname</span></li>
                <li><b>TikTok</b><span>@yourname</span></li>
                <li><b><T ge="ვებგვერდი" en="Website" /></b><span>yourname.ge</span></li>
              </ul>
            </div>
            <figcaption><T ge="ილუსტრაცია: რას ხედავს კლიენტი ტელეფონში" en="Illustration: what the customer sees on their phone" /></figcaption>
          </figure>
        </div>
      </section>

      {/* ── WHAT ONE CARD DOES ───────────────────────────────────────── */}
      <section className="uses-sec" id="uses">
        <div className="wrap">
          <h2 data-rise>
            <T
              ge={<>და კიდევ ის, რაც <mark>ბარათს შეუძლია.</mark></>}
              en={<>And what else <mark>the card can do.</mark></>}
            />
          </h2>
          <p className="sec-lede" data-rise>
            <T
              ge="ჩიპი ერთია, დანიშნულებას შენ ირჩევ. ყველაფერს ერთ ბარათზე ვერ დავიტევთ, მაგრამ ბმულს ნებისმიერ დროს ვცვლით და ბარათი იგივე რჩება."
              en="The chip is the same; the job is your choice. Change your mind later and we swap the link, not the card."
            />
          </p>
          <ul className="uses" data-stagger>
            {USES.map((u, i) => (
              <li key={u.hEn} style={{ '--i': i } as React.CSSProperties}>
                <span className="use-ico"><u.Icon /></span>
                <h3><T ge={u.hGe} en={u.hEn} /></h3>
                <p><T ge={u.pGe} en={u.pEn} /></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
      <section className="steps-sec" id="how">
        <div className="wrap">
          <h2 data-rise>
            <T
              ge={<>დაყენებას ორი წუთი სჭირდება, <mark>მერე თავისით მუშაობს.</mark></>}
              en={<>Setup takes two minutes, <mark>then it works on its own.</mark></>}
            />
          </h2>
          <p className="sec-lede" data-rise>
            <T
              ge="არც ელექტრიკოსი სჭირდება, არც სადენი და არც პროგრამისტი. სამი ნაბიჯია და მორჩა."
              en="No electrician, no wiring, no developer. Three steps and it is done."
            />
          </p>
        </div>
        <ol className="steps" data-stagger>
          {STEPS.map((s, i) => (
            <li key={s.n} className={`step step-${s.tone}`} style={{ '--i': i } as React.CSSProperties}>
              <span className="step-ico"><s.Icon /></span>
              <span className="step-n">{s.n}</span>
              <h3><T ge={s.hGe} en={s.hEn} /></h3>
              <p><T ge={s.pGe} en={s.pEn} /></p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── PLACES ───────────────────────────────────────────────────── */}
      <section className="places" id="places">
        <div className="wrap">
          <h2 data-rise>
            <T
              ge={<>მუშაობს რესტორანში, კაფეში, ბარში, <mark>სალონსა და საცხობში.</mark></>}
              en={<>Works in a restaurant, a café, a bar, <mark>a salon and a bakery.</mark></>}
            />
          </h2>
        </div>
        <Gallery />
        <div className="wrap">
          <p className="note" data-rise>
            <T
              ge="ბარათი რესტორანსაც უდგება და სალონსაც. დანიშნულებას შენ ირჩევ, ჩვენ ვპროგრამებთ."
              en="The card suits a restaurant as well as a salon. You choose the job, we program it."
            />
          </p>
        </div>
      </section>

      {/* ── EXTRA SERVICES ───────────────────────────────────────────────
          These two were buried inside a review block, which made them read as
          part of the card. They are separate work, so they say so. */}
      <section className="svc-sec" id="services">
        <div className="wrap">
          <h2 data-rise>
            <T
              ge={<>თუ Google-შიც გინდა გამოჩნდე, <mark>ეს მომსახურებაც გვაქვს.</mark></>}
              en={<>If you want to show up on Google too, <mark>we do that as well.</mark></>}
            />
          </h2>
          <p className="sec-lede" data-rise>
            <T
              ge="ეს ბარათისგან დამოუკიდებელი მომსახურებაა და პირობებზეც ცალკე ვთანხმდებით. ვისაც სჭირდება, იმას ვუკეთებთ."
              en="This is separate work from the card and is agreed separately. We do it for whoever needs it."
            />
          </p>
          <ul className="included" data-stagger>
            {SERVICES.map((it, i) => (
              <li key={it.hEn} style={{ '--i': i } as React.CSSProperties}>
                <span className="inc-icon"><it.Icon /></span>
                <div>
                  <h3><T ge={it.hGe} en={it.hEn} /></h3>
                  <p><T ge={it.pGe} en={it.pEn} /></p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────
          The questions an owner asks before they will pick up the phone. Every
          answer here is something the page already commits to elsewhere. */}
      <section className="faq-sec" id="faq">
        <div className="wrap">
          <h2 data-rise>
            <T
              ge={<>რასაც ყველაზე ხშირად <mark>გვეკითხებიან.</mark></>}
              en={<>What people <mark>ask us most.</mark></>}
            />
          </h2>
          <ul className="faq" data-stagger>
            {FAQ.map((f, i) => (
              <li key={f.qEn} style={{ '--i': i } as React.CSSProperties}>
                <h3><T ge={f.qGe} en={f.qEn} /></h3>
                <p><T ge={f.aGe} en={f.aEn} /></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── ORDER ────────────────────────────────────────────────────── */}
      <section className="order-sec" id="order">
        <div className="wrap order-grid">
          <div className="order-info">
            <h2 data-rise><T ge="დაგვიკავშირდი" en="Get in touch" /></h2>
            <p data-rise>
              <T
                ge="დატოვე ნომერი და დღესვე დაგირეკავთ სამუშაო საათებში. ერთად გადავწყვეტთ, რომელი ბარათი გჭირდება: შეფასების, გადარიცხვის, მენიუს, სოცქსელების თუ სხვა."
                en="Leave your number and we'll call you today during working hours. Together we'll work out which card you need: reviews, transfers, a menu, social profiles or something else."
              />
            </p>

            {/* "Get in touch" led into silence: nobody knew what they were
                signing up for. Three lines say exactly what follows. */}
            <ol className="next-steps" data-stagger>
              {NEXT.map((n, i) => (
                <li key={n.en} style={{ '--i': i } as React.CSSProperties}>
                  <b>{i + 1}</b><T ge={n.ge} en={n.en} />
                </li>
              ))}
            </ol>
            <div className="contacts" data-rise>
              <a href={`tel:${PHONE}`}>
                <span>+995 592 10 54 19</span>
                <span className="lab"><T ge="დარეკე" en="Call" /><Arrow /></span>
              </a>
              <a className="wa" href={WHATSAPP} target="_blank" rel="noopener">
                <span>WhatsApp</span>
                <span className="lab"><T ge="მოგვწერე" en="Message us" /><Arrow /></span>
              </a>
              <a href={`mailto:${EMAIL}`}>
                <span>{EMAIL}</span>
                <span className="lab"><T ge="მოგვწერე" en="Email" /><Arrow /></span>
              </a>
            </div>
          </div>
          <div className="order-form-col">
            <OrderForm />
          </div>
        </div>
      </section>
    </>
  )
}
