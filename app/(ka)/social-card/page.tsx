import { pageMeta } from '@/lib/pages'
import Social from '@/views/Social'

export const metadata = pageMeta('social', 'ka')

export default function Page() {
  return <Social lang="ka" />
}
