import { pageMeta } from '@/lib/pages'
import Payment from '@/views/Payment'

export const metadata = pageMeta('payment', 'ka')

export default function Page() {
  return <Payment lang="ka" />
}
