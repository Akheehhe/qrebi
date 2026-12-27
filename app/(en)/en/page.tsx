import { pageMeta } from '@/lib/pages'
import Home from '@/views/Home'

export const metadata = pageMeta('home', 'en')

export default function Page() {
  return <Home lang="en" />
}
