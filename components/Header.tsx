import LangToggle from './LangToggle'
import { Phone } from './icons'
import { Logo, PHONE, PHONE_DISPLAY, T, WhatsAppIcon } from './shared'
import { hello } from '@/lib/contact'
import { at, type Lang } from '@/lib/lang'

export default function Header({ lang }: { lang: Lang }) {
  return (
    <header id="top">
      <div className="nav">
        <a href={at(lang, '/')} className="logo" aria-label="QRebi.ge">
          <Logo />
        </a>
        <nav className="navlinks" aria-label={lang === 'en' ? 'Main' : 'მთავარი'}>
          <a className="navlink navhide" href={at(lang, '/#cards')} data-spy="cards"><T ge="ბარათები" en="Cards" /></a>
          <a className="navlink navhide" href={at(lang, '/#design')} data-spy="design"><T ge="ააწყვე შენი" en="Build yours" /></a>
          <a className="navlink navhide" href={at(lang, '/qr-menu')} data-spy="menu"><T ge="ციფრული მენიუ" en="Digital menu" /></a>
          <a className="navlink navprice" href={at(lang, '/prices')} data-spy="prices"><T ge="ფასები" en="Prices" /></a>
          <span className="navrule navhide" aria-hidden="true" />
          <a className="navphone" href={`tel:${PHONE}`} aria-label={`${lang === 'en' ? 'Call' : 'დარეკე'} ${PHONE_DISPLAY}`}>
            <Phone />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <LangToggle />
          <a className="btn navhide" href={hello(lang)} target="_blank" rel="noopener">
            <WhatsAppIcon /><T ge="შეკვეთა" en="Order" />
          </a>
        </nav>
      </div>
    </header>
  )
}
