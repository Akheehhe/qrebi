import { pageMeta } from '@/lib/pages'
import Menu from '@/views/Menu'

export const metadata = pageMeta('menu', 'en')

export default function Page() {
  return <Menu lang="en" />
}
