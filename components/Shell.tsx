import '@/app/globals.css'
import '@/app/shop.css'
import Footer from './Footer'
import Header from './Header'
import JsonLd from './JsonLd'
import SiteRuntime from './SiteRuntime'
import StickyBar from './StickyBar'
import { LangProvider } from './T'
import { fonts } from './fonts'
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo'

/** The page frame. Georgian, English and the /pay screens each have their own
 *  root layout, so <html lang> is right in the HTML itself. */
export default function Shell({ lang, children }: { lang: 'ka' | 'en' | 'both'; children: React.ReactNode }) {
  const l = lang === 'en' ? 'en' : 'ka'
  return (
    <html lang={l} className={fonts}>
      <body>
        <LangProvider lang={lang}>
          <JsonLd data={organizationJsonLd(l)} />
          <JsonLd data={websiteJsonLd} />
          <Header lang={l} />
          {children}
          <Footer lang={l} />
          <StickyBar lang={l} />
          <SiteRuntime />
        </LangProvider>
      </body>
    </html>
  )
}
