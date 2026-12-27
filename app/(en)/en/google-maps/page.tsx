import { pageMeta } from '@/lib/pages'
import Maps from '@/views/Maps'

export const metadata = pageMeta('maps', 'en')

export default function Page() {
  return <Maps lang="en" />
}
