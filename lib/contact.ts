export const PHONE = '+995592105419'
export const PHONE_DISPLAY = '592 10 54 19'
export const EMAIL = 'qrebinfc@gmail.com'
export const INSTAGRAM = 'https://www.instagram.com/qrebi.ge/'
export const TIKTOK = 'https://www.tiktok.com/@qrebi.ge'

/** A WhatsApp chat with the message already typed. Half an emoji, cut off by a
 *  field's length limit, would make the address invalid, so it is dropped. */
export const wa = (text: string) => `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(text.replace(/\p{Surrogate}/gu, ''))}`
export const WHATSAPP = wa('გამარჯობა! QRebi ბარათი მაინტერესებს')
/** the chat a general "order" button opens */
export const hello = (lang: 'ka' | 'en') => (lang === 'en' ? wa('Hello! I am interested in a QRebi card.') : WHATSAPP)
