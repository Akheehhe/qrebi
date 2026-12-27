import { pageMeta } from '@/lib/pages'
import QrCode from '@/views/QrCode'

export const metadata = pageMeta('qr', 'en')

export default function Page() {
  return <QrCode lang="en" />
}
