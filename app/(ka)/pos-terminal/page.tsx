import { pageMeta } from '@/lib/pages'
import Pos from '@/views/Pos'

export const metadata = pageMeta('pos', 'ka')

export default function Page() {
  return <Pos lang="ka" />
}
