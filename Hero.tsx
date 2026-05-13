// src/components/Hero.tsx

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Hero Background"
        fill
        className="object-cover"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white animate-fadeInUp">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-white drop-shadow-lg">
          {t('home.heroTitle')}
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-gray-100 mb-8 drop-shadow-md">
          {t('home.heroSubtitle')}
        </p>

        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow-2xl p-2 md:p-4 flex flex-col md:flex-row gap-2 md:gap-4 mb-8 animate-slideUp" style={{ animationDelay: '0.2s' }}>
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={t('home.searchPlaceholder')}
              className="w-full bg-transparent pl-12 pr-4 py-3 md:py-4 text-gray-900 placeholder-gray-500 focus:outline-none text-sm md:text-base"
            />
          </div>
          <button className="btn btn-secondary px-6 md:px-8 whitespace-nowrap font-semibold">
            {t('common.search') || 'Search'}
          </button>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <Link href="/listings" className="btn btn-secondary">
            {t('home.featuredProperties')}
          </Link>
          <Link href="/services" className="btn btn-outline">
            {t('nav.services')}
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <p className="text-white text-sm">Scroll to explore</p>
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
