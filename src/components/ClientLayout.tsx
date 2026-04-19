'use client'

import { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import { CartProvider } from '@/lib/cart'

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </CartProvider>
  )
}