import type { Metadata } from 'next'
import { Suspense } from 'react'
import PayCard from '@/components/PayCard'

// A personal card, not a page to rank: keep it out of search results.
export const metadata: Metadata = {
  title: 'გადარიცხვა | QRebi',
  robots: { index: false, follow: false },
  alternates: { canonical: '/pay' },
}

export default function PayPage() {
  return (
    <>
      {/* this screen is the whole product for the payer: no site chrome around it */}
      <style>{`body>header,body>footer,.cta-bar,.wa-fab{display:none!important}body{background:#F7F0FF}`}</style>
      <Suspense fallback={<main className="pay" />}>
        <PayCard />
      </Suspense>
    </>
  )
}
