import { pageMeta } from '@/lib/pages'
import Prices from '@/views/Prices'

export const metadata = pageMeta('prices', 'en')

export default function Page() {
  return <Prices lang="en" />
}
