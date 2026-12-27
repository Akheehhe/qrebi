import { pageMeta } from '@/lib/pages'
import Review from '@/views/Review'

export const metadata = pageMeta('review', 'ka')

export default function Page() {
  return <Review lang="ka" />
}
