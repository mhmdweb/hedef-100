// src/app/layout.tsx

import type { Metadata } from 'next'
import { LanguageProvider } from '@/context/LanguageContext'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: 'RealEstate - Find Your Perfect Property',
  description: 'Discover premium residential and commercial spaces in prime locations',
  keywords: 'real estate, property, apartments, houses, rent, sell, buy',
  openGraph: {
    type: 'website',
    url: 'https://realestate.com',
    title: 'RealEstate - Find Your Perfect Property',
    description: 'Discover premium residential and commercial spaces',
    images: [{ url: 'https://realestate.com/og-image.jpg' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#1f2937" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <LanguageProvider>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
