import { pageMeta } from '@/lib/pages'
import Home from '@/views/Home'

export const metadata = pageMeta('home', 'ka')

export default function Page() {
  return <Home lang="ka" />
}
