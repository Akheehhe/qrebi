import type { Metadata, Viewport } from 'next'
import Shell from '@/components/Shell'
import { siteMeta } from '@/lib/pages'

export const metadata: Metadata = siteMeta
export const viewport: Viewport = { themeColor: '#3F1C92', width: 'device-width', initialScale: 1 }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ka">{children}</Shell>
}
