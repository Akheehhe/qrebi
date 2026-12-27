import { pageMeta } from '@/lib/pages'
import Maps from '@/views/Maps'

export const metadata = pageMeta('maps', 'ka')

export default function Page() {
  return <Maps lang="ka" />
}
