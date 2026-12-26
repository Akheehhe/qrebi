import { EMAIL, Logo, PHONE, T, WHATSAPP } from './shared'

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span className="logo">
          <Logo />
        </span>
        <nav className="foot-contacts" aria-label="QRebi">
          <a href="/qr-menu"><T ge="ციფრული მენიუ" en="Digital menu" /></a>
          <a href="/#pay"><T ge="გადარიცხვის ბარათი" en="Transfer card" /></a>
          <a href="/#review"><T ge="შეფასების ბარათი" en="Review card" /></a>
        </nav>
        <div className="foot-contacts">
          <a href={`tel:${PHONE}`}>+995 592 10 54 19</a>
          <a href={WHATSAPP} target="_blank" rel="noopener">
            WhatsApp
          </a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <span>
          <T
            ge="© 2026 QRebi.ge · NFC ბარათები და ციფრული მენიუ."
            en="© 2026 QRebi.ge · NFC cards and digital menus."
          />
          <br />
          <T
            ge="QRebi.ge ეკუთვნის შპს სორს ჯგუფს · ს/კ 405880738"
            en="QRebi.ge is operated by შპს სორს ჯგუფი (Source Group LLC) · ID 405880738"
          />
        </span>
      </div>
    </footer>
  )
}
