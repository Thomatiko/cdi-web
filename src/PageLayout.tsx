import type { ReactNode } from 'react'
import { Footer, Navbar } from './SiteSections'

export default function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', background: '#0a1220' }}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
