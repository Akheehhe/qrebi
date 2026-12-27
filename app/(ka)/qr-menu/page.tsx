import { pageMeta } from '@/lib/pages'
import Menu from '@/views/Menu'

export const metadata = pageMeta('menu', 'ka')

export default function Page() {
  return <Menu lang="ka" />
}
