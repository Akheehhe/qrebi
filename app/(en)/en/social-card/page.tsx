import { pageMeta } from '@/lib/pages'
import Social from '@/views/Social'

export const metadata = pageMeta('social', 'en')

export default function Page() {
  return <Social lang="en" />
}
