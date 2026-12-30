// Qrebi order-form lead handler.
// Delivers each lead to Telegram + email. All secrets come from env vars — never hard-coded.
// In use on qrebi.ge (Vercel → Project → Settings → Environment Variables):
//   LEAD_SECRET    – shared with the Qrebi bot, which writes the lead to Telegram.
//                    The bot's own token stays on the bot's server.
// Other channels, each switched on by its own vars:
//   TG_BOT_TOKEN   – Telegram bot token (from @BotFather), to write to Telegram directly
//   TG_CHAT_ID     – chat/user id that should receive the leads
//   RESEND_API_KEY – Resend API key (resend.com) for email
// Optional:
//   LEAD_EMAIL_TO   – recipient override (defaults to qrebinfc@gmail.com)
//   LEAD_EMAIL_FROM – verified "from" (defaults to Resend's shared sender)

// Both messages are plain text, so nothing is escaped. Line breaks are folded:
// a field can not add lines of its own to the message.
const esc = (s: unknown) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, 200)

/** The Qrebi bot's endpoint for orders from this site. */
const BOT_URL = 'https://menu.qrebi.ge/bot/lead'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
}

/** What a visitor without scripts sees after pressing send. */
function page(ok: boolean, status: number) {
  const [ge, en] = ok
    ? ['მივიღეთ! უახლოეს სამუშაო საათებში დაგირეკავთ.', 'Got it! We will call you during working hours.']
    : ['ვერ გაიგზავნა. მოგვწერე WhatsApp-ზე ან დაგვირეკე: +995 592 10 54 19', 'Could not send. Message us on WhatsApp or call +995 592 10 54 19']
  return new Response(
    `<!doctype html><html lang="ka"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>QRebi</title><body style="margin:0;min-height:100vh;display:grid;place-content:center;gap:16px;padding:24px;background:#3F1C92;color:#fff;font:600 19px/1.5 system-ui,sans-serif;text-align:center"><p style="margin:0">${ge}</p><p style="margin:0;opacity:.85">${en}</p>${ok ? '' : '<p style="margin:0"><a style="color:#F5B301" href="https://wa.me/995592105419">WhatsApp</a></p>'}<p style="margin:0"><a style="color:#F5B301" href="/">qrebi.ge</a></p></body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8' } },
  )
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS })
}

export async function POST(request: Request) {
  // A plain form post means the page's scripts had not loaded yet when the
  // visitor pressed send. It gets a page back instead of JSON.
  const plain = !(request.headers.get('content-type') ?? '').includes('json')
  let body: Record<string, unknown> = {}
  try {
    body = (plain ? Object.fromEntries(await request.formData()) : await request.json()) ?? {}
  } catch {
    body = {}
  }
  const answer = (ok: boolean, status: number, error?: string) =>
    plain ? page(ok, status) : Response.json(error ? { ok, error } : { ok }, { status, headers: CORS })

  const { name = '', business = '', phone = '', interest = '', website = '' } = body

  // honeypot: silently accept bots so they don't retry
  if (website) return answer(true, 200)
  if (String(phone).replace(/\D/g, '').length < 9) return answer(false, 400, 'missing-phone')

  const line = `🟣 ახალი მოთხოვნა: Qrebi.ge\n\n👤 ${esc(name) || '-'}\n🏢 ${esc(business) || '-'}\n📞 ${esc(phone)}\n🎯 ${esc(interest) || '-'}`

  const { LEAD_SECRET, TG_BOT_TOKEN, TG_CHAT_ID, RESEND_API_KEY, LEAD_EMAIL_FROM } = process.env
  const LEAD_EMAIL_TO = process.env.LEAD_EMAIL_TO || 'qrebinfc@gmail.com'
  const tasks: Promise<Response>[] = []

  if (LEAD_SECRET) {
    tasks.push(
      fetch(BOT_URL, {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
        headers: { 'content-type': 'application/json', 'x-lead-secret': LEAD_SECRET },
        body: JSON.stringify({ name: esc(name), business: esc(business), phone: esc(phone), interest: esc(interest) }),
      }),
    )
  }

  if (TG_BOT_TOKEN && TG_CHAT_ID) {
    tasks.push(
      fetch(`https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ chat_id: TG_CHAT_ID, text: line }),
      }),
    )
  }

  if (RESEND_API_KEY && LEAD_EMAIL_TO) {
    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
        headers: { authorization: `Bearer ${RESEND_API_KEY}`, 'content-type': 'application/json' },
        body: JSON.stringify({
          from: LEAD_EMAIL_FROM || 'Qrebi <onboarding@resend.dev>',
          to: [LEAD_EMAIL_TO],
          subject: `ახალი შეკვეთა - ${esc(business) || esc(name) || esc(phone)}`,
          text: line.replace(/^🟣 /, ''),
        }),
      }),
    )
  }

  if (!tasks.length) return answer(false, plain ? 503 : 200, 'not-configured')

  const results = await Promise.allSettled(tasks)
  const delivered = results.some((r) => r.status === 'fulfilled' && r.value.ok)
  return answer(delivered, delivered ? 200 : 502)
}
