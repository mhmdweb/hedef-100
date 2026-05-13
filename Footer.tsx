// src/components/Footer.tsx

'use client'

import Link from 'next/link'
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

export default function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary-900 text-gray-300">
      {/* Main Footer */}
      <div className="section-padding border-b border-gray-800">
        <div className="container-max grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-gold to-accent-gold-dark flex items-center justify-center">
                <span className="text-white font-bold">RE</span>
              </div>
              <span className="font-bold text-white text-lg">RealEstate</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Premier real estate solutions for your investment and lifestyle needs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-accent-gold transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-accent-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-accent-gold transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">{t('nav.home')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/listings" className="hover:text-accent-gold transition-colors">
                  {t('nav.listings')}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent-gold transition-colors">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent-gold transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-accent-gold transition-colors">
                  {t('nav.pricing')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-white mb-4">{t('contact.office')}</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-accent-gold flex-shrink-0 mt-0.5" />
                <span>123 Real Estate Ave, Istanbul, Turkey</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="text-accent-gold flex-shrink-0" />
                <a href="tel:+905551234567" className="hover:text-accent-gold transition-colors">
                  +90 555 123 4567
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-accent-gold flex-shrink-0" />
                <a href="mailto:info@realestate.com" className="hover:text-accent-gold transition-colors">
                  info@realestate.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-white mb-4">Subscribe</h4>
            <p className="text-sm text-gray-400 mb-4">
              Get the latest property updates and exclusive offers.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-accent-gold text-sm"
              />
              <button
                type="submit"
                className="w-full btn btn-secondary text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="px-4 md:px-8 lg:px-16 py-8">
        <div className="container-max flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} RealEstate Agency. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-accent-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-accent-gold transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-accent-gold transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
