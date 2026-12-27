import { EMAIL, Logo, PHONE, T } from './shared'
import { INSTAGRAM, TIKTOK, hello } from '@/lib/contact'
import { at, type Lang } from '@/lib/lang'
import { PAGES } from '@/lib/pages'

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer>
      <div className="wrap foot">
        <a className="logo" href={at(lang, '/')} aria-label="QRebi.ge"><Logo /></a>
        <nav className="foot-contacts" aria-label={lang === 'en' ? 'Pages' : 'გვერდები'}>
          {PAGES.filter((p) => p.key !== 'home').map((p) => (
            <a key={p.key} href={at(lang, p.path)}><T ge={p.ge} en={p.en} /></a>
          ))}
        </nav>
        <div className="foot-contacts">
          <a href={`tel:${PHONE}`}>+995 592 10 54 19</a>
          <a href={hello(lang)} target="_blank" rel="noopener">WhatsApp</a>
          <a href={INSTAGRAM} target="_blank" rel="noopener">Instagram</a>
          <a href={TIKTOK} target="_blank" rel="noopener">TikTok</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
        <span>
          <T ge="© 2026 QRebi.ge · NFC ბარათები და ციფრული მენიუ." en="© 2026 QRebi.ge · NFC cards and digital menus." />
          <br />
          <T ge="QRebi.ge ეკუთვნის შპს სორს ჯგუფს · ს/კ 405880738"
            en="QRebi.ge is operated by Source Group LLC (შპს სორს ჯგუფი), ID 405880738" />
        </span>
      </div>
    </footer>
  )
}
