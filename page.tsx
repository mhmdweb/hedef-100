// src/app/page.tsx

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Users, Award, Home } from 'lucide-react'
import Hero from '@/components/Hero'
import PropertyCard from '@/components/PropertyCard'
import { useLanguage } from '@/hooks/useLanguage'
import { Property } from '@/types'

// Mock Data - Replace with real API calls
const FEATURED_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Modern Luxury Apartment in Istanbul',
    description: 'Stunning apartment with panoramic city views',
    price: 450000,
    type: 'apartment',
    listingType: 'sale',
    bedrooms: 3,
    bathrooms: 2,
    area: 150,
    location: 'Besiktash',
    city: 'Istanbul',
    country: 'Turkey',
    featured: true,
    images: ['/images/properties/property-1.jpg'],
    mainImage: '/images/properties/property-1.jpg',
    amenities: ['Pool', 'Gym', 'Parking', 'Security'],
    agent: {
      id: '1',
      name: 'Ahmet Yilmaz',
      email: 'ahmet@realestate.com',
      phone: '+90 555 123 4567',
      image: '/images/team/agent-1.jpg',
      bio: 'Expert in luxury properties',
      specialties: ['Residential', 'Luxury'],
      experience: 10,
      listings: 45,
      rating: 4.8,
      reviews: 120,
      verified: true,
    },
    agentId: '1',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Spacious Villa with Garden',
    description: 'Beautiful villa with private garden and pool',
    price: 750000,
    type: 'villa',
    listingType: 'sale',
    bedrooms: 4,
    bathrooms: 3,
    area: 300,
    location: 'Emirgan',
    city: 'Istanbul',
    country: 'Turkey',
    featured: true,
    images: ['/images/properties/property-2.jpg'],
    mainImage: '/images/properties/property-2.jpg',
    amenities: ['Pool', 'Garden', 'Parking', 'Security'],
    agent: {
      id: '2',
      name: 'Fatma Kaya',
      email: 'fatma@realestate.com',
      phone: '+90 555 987 6543',
      image: '/images/team/agent-2.jpg',
      bio: 'Specializes in villas and estates',
      specialties: ['Villas', 'Land'],
      experience: 12,
      listings: 52,
      rating: 4.9,
      reviews: 145,
      verified: true,
    },
    agentId: '2',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    title: 'Cozy 2-Bedroom Apartment',
    description: 'Perfect starter apartment with modern amenities',
    price: 1200,
    pricePerMonth: 1200,
    type: 'apartment',
    listingType: 'rent',
    bedrooms: 2,
    bathrooms: 1,
    area: 85,
    location: 'Taksim',
    city: 'Istanbul',
    country: 'Turkey',
    featured: true,
    images: ['/images/properties/property-3.jpg'],
    mainImage: '/images/properties/property-3.jpg',
    amenities: ['WiFi', 'Furnished', 'Parking'],
    agent: {
      id: '1',
      name: 'Ahmet Yilmaz',
      email: 'ahmet@realestate.com',
      phone: '+90 555 123 4567',
      image: '/images/team/agent-1.jpg',
      bio: 'Expert in luxury properties',
      specialties: ['Residential', 'Luxury'],
      experience: 10,
      listings: 45,
      rating: 4.8,
      reviews: 120,
      verified: true,
    },
    agentId: '1',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const STATS = [
  { label: 'Years of Experience', value: '15+' },
  { label: 'Properties Sold', value: '500+' },
  { label: 'Happy Clients', value: '1200+' },
]

const SERVICES = [
  {
    icon: '🏠',
    title: 'Buy Property',
    description: 'Find your dream home from our extensive portfolio',
  },
  {
    icon: '💰',
    title: 'Sell Property',
    description: 'Get maximum value for your property with our expertise',
  },
  {
    icon: '🔑',
    title: 'Rent Property',
    description: 'Flexible rental options tailored to your needs',
  },
  {
    icon: '📋',
    title: 'Consultation',
    description: 'Expert advice on your real estate investments',
  },
]

export default function Home() {
  const { t } = useLanguage()

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Featured Properties */}
      <section className="section-padding bg-primary-50">
        <div className="container-max">
          <div className="text-center mb-12 animate-fadeInUp">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {t('home.featuredProperties')}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our handpicked selection of premium properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {FEATURED_PROPERTIES.map((property, index) => (
              <div key={property.id} className="animate-fadeInUp" style={{ animationDelay: `${index * 0.1}s` }}>
                <PropertyCard property={property} featured />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/listings" className="btn btn-primary inline-flex items-center gap-2">
              {t('home.viewAll')}
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12 animate-fadeInUp">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {t('services.title')}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive real estate solutions for every need
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => (
              <div
                key={service.title}
                className="card p-6 text-center animate-fadeInUp hover:border-accent-gold border-2 border-transparent transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-to-r from-primary-900 to-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
          }} />
        </div>
        <div className="container-max relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STATS.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl md:text-6xl font-bold text-accent-gold mb-2">
                  {stat.value}
                </div>
                <p className="text-lg text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-50">
        <div className="container-max">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-16 text-center max-w-4xl mx-auto animate-slideUp">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Perfect Property?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Let our expert team help you navigate the real estate market with confidence
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/listings" className="btn btn-primary">
                Browse Properties
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
