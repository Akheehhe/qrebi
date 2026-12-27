import { pageMeta } from '@/lib/pages'
import Pos from '@/views/Pos'

export const metadata = pageMeta('pos', 'en')

export default function Page() {
  return <Pos lang="en" />
}
