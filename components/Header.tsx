import { Logo, PHONE, PHONE_DISPLAY, T } from './shared'
import LangToggle from './LangToggle'
import { Phone } from './icons'

export default function Header() {
  return (
    <header id="top">
      <div className="nav">
        <a href="/#top" className="logo" aria-label="QRebi.ge">
          <Logo />
        </a>
        <nav className="navlinks">
          <a className="navlink navhide" href="/#menu" data-spy="menu">
            <T ge="მენიუ" en="Menu" />
          </a>
          <a className="navlink navhide" href="/#pay" data-spy="pay">
            <T ge="გადარიცხვა" en="Transfers" />
          </a>
          <a className="navlink navhide" href="/#review" data-spy="review">
            <T ge="შეფასება" en="Reviews" />
          </a>
          <a className="navlink navhide" href="/#social" data-spy="social">
            <T ge="სოცქსელები" en="Social" />
          </a>
          <span className="navrule navhide" aria-hidden="true" />
          <a className="navphone" href={`tel:${PHONE}`}>
            <Phone />
            {PHONE_DISPLAY}
          </a>
          <LangToggle />
          <a className="btn navhide" href="/#order">
            <T ge="კონსულტაცია" en="Consultation" />
          </a>
        </nav>
      </div>
    </header>
  )
}
