import type { Metadata } from 'next'
import PayBuilder from '@/components/PayBuilder'

export const metadata: Metadata = { title: 'NFC გადარიცხვის ბმული | QRebi', robots: { index: false, follow: false } }

export default function Page() {
  return (
    <>
      <style>{`body>header,body>footer,.cta-bar,.wa-fab{display:none!important}body{background:#F7F0FF}`}</style>
      <PayBuilder />
    </>
  )
}
