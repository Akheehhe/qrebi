export type Lang = 'ka' | 'en'

/** A page's address in a language: Georgian at the root, English under /en. */
export const at = (lang: Lang, path: string) =>
  lang === 'en' ? (path.startsWith('/#') ? '/en' + path.slice(1) : path === '/' ? '/en' : '/en' + path) : path

/** canonical + hreflang for a page that exists in both languages */
export const alternates = (lang: Lang, path: string) => ({
  canonical: at(lang, path),
  languages: { ka: at('ka', path), en: at('en', path), 'x-default': at('ka', path) },
})
