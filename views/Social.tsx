import AnswerPage from '@/components/AnswerPage'
import JsonLd from '@/components/JsonLd'
import { Share } from '@/components/icons'
import { Options } from '@/components/sections'
import { SOCIAL_FAQ } from '@/lib/answers'
import { wa } from '@/lib/contact'
import type { Lang } from '@/lib/lang'
import { page } from '@/lib/pages'
import { PRICES as P } from '@/lib/prices'
import { PRODUCTS, orderText, priceEn, priceGe } from '@/lib/products'
import { productJsonLd } from '@/lib/seo'

export default function Social({ lang }: { lang: Lang }) {
  const p = PRODUCTS.find((x) => x.key === 'social')!
  const en = lang === 'en'
  return (
    <>
      <JsonLd data={productJsonLd(p, lang, en ? page('social').descEn : page('social').descGe)} />
      <AnswerPage
        lang={lang}
        page="social"
        h1={{
          ge: <>Instagram, Facebook და TikTok <mark>ერთ NFC ბარათზე.</mark></>,
          en: <>Instagram, Facebook and TikTok <mark>on one NFC card.</mark></>,
        }}
        lede={{
          ge: 'კლიენტი ტელეფონს ბარათს ადებს, შენი პროფილი იხსნება და იქვე გამოგიწერს. სახელის ძებნა აღარ სჭირდება.',
          en: 'The customer holds their phone to the card, your profile opens and they follow you on the spot. No searching for your name.',
        }}
        price={{ ge: priceGe(p), en: priceEn(p) }}
        priceNote={{ ge: 'შენი ლოგოთი. ერთხელ იხდი, თვიური გადასახადი არ არის', en: 'With your logo. You pay once, there is no monthly fee' }}
        photo={{ src: p.img, ge: p.altGe, en: p.altEn }}
        order={wa(orderText(p, lang))}
        who={[
          { ge: 'ბარბერი, სტილისტი', en: 'Barbers, stylists' }, { ge: 'ფოტოგრაფი', en: 'Photographers' },
          { ge: 'ბლოგერი', en: 'Creators' }, { ge: 'მაღაზია, ბრენდი', en: 'Shops, brands' },
          { ge: 'ღონისძიება', en: 'Events' },
        ]}
        faqTitle={{ ge: 'ხშირი კითხვები სოცქსელის ბარათზე', en: 'Social card questions' }}
        faq={SOCIAL_FAQ}
      >
        <Options
          title={{ ge: <>ერთი პროფილი <mark>თუ ყველა ერთად?</mark></>, en: <>One profile <mark>or all together?</mark></> }}
          items={[
            {
              price: P.social,
              h: { ge: 'პირდაპირ ერთი პროფილი', en: 'Straight to one profile' },
              p: { ge: 'თუ ერთი ქსელია მთავარი, მაგალითად Instagram, ბარათი მაშინვე იმას ხსნის.', en: 'If one network matters most, for example Instagram, the card opens it at once.' },
              href: wa(en ? `Hello! I want a social card that opens one profile (${P.social} GEL).` : `გამარჯობა! მინდა სოცქსელის ბარათი ერთი პროფილისთვის (${P.social}₾).`),
            },
            {
              price: P.social,
              h: { ge: 'ყველა ქსელი ერთ გვერდზე', en: 'Every network on one page' },
              p: { ge: 'კლიენტი Instagram-ს, Facebook-სა და TikTok-ს ერთად ხედავს და თვითონ ირჩევს.', en: 'The customer sees your Instagram, Facebook and TikTok together and chooses.' },
              href: wa(en ? `Hello! I want a social card with all my pages (${P.social} GEL).` : `გამარჯობა! მინდა სოცქსელის ბარათი ყველა გვერდით (${P.social}₾).`),
            },
            {
              id: 'all-in-one',
              price: P.allInOne,
              h: { ge: 'მენიუ, Wi-Fi და შეფასებაც', en: 'Menu, Wi-Fi and reviews too' },
              p: { ge: 'ყველაფერი ერთ ბარათზე: სოცქსელებს ვუმატებთ მენიუს ბმულს, Wi-Fi-ს და Google შეფასებას.', en: 'One card for everything: we add your menu link, Wi-Fi and Google review to the social pages.' },
              href: wa(en ? `Hello! I want an all-in-one card (${P.allInOne} GEL).` : `გამარჯობა! მინდა ბარათი, სადაც ყველაფერი ერთადაა (${P.allInOne}₾).`),
            },
          ]}
        />
      </AnswerPage>
    </>
  )
}
