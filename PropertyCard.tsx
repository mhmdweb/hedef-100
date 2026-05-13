// src/components/PropertyCard.tsx

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, MapPin, Bed, Bath, Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { Property } from '@/types'

interface PropertyCardProps {
  property: Property
  featured?: boolean
}

export default function PropertyCard({ property, featured = false }: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price)

  return (
    <Link href={`/listings/${property.id}`}>
      <div className="card-premium group cursor-pointer h-full">
        {/* Image Container */}
        <div className="relative h-64 sm:h-72 overflow-hidden bg-gray-200">
          <Image
            src={property.mainImage}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {featured && (
              <div className="bg-accent-gold text-primary-900 px-3 py-1 rounded-full text-xs font-bold">
                Featured
              </div>
            )}
            <div className="bg-primary-900 text-white px-3 py-1 rounded-full text-xs font-bold">
              {property.listingType === 'sale' ? 'For Sale' : 'For Rent'}
            </div>
          </div>

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsFavorited(!isFavorited)
            }}
            className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-accent-gold transition-colors shadow-md"
          >
            <Heart
              size={20}
              className={`transition-colors ${
                isFavorited
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-400'
              }`}
            />
          </button>

          {/* Price Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent pt-8 pb-4 px-4">
            <p className="text-white text-2xl font-bold">{formattedPrice}</p>
            {property.pricePerMonth && (
              <p className="text-gray-300 text-sm">/month</p>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Title */}
          <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-accent-gold transition-colors">
            {property.title}
          </h3>

          {/* Location */}
          <div className="flex items-center text-gray-600 text-sm mb-4">
            <MapPin size={16} className="mr-1 text-accent-gold flex-shrink-0" />
            <span className="truncate">{property.location}, {property.city}</span>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-3 mb-4 py-4 border-y border-gray-200">
            <div className="flex flex-col items-center">
              <Bed size={20} className="text-accent-gold mb-1" />
              <span className="text-xs text-gray-600 font-medium">{property.bedrooms}</span>
              <span className="text-xs text-gray-400">Beds</span>
            </div>
            <div className="flex flex-col items-center">
              <Bath size={20} className="text-accent-gold mb-1" />
              <span className="text-xs text-gray-600 font-medium">{property.bathrooms}</span>
              <span className="text-xs text-gray-400">Baths</span>
            </div>
            <div className="flex flex-col items-center">
              <Maximize2 size={20} className="text-accent-gold mb-1" />
              <span className="text-xs text-gray-600 font-medium">{property.area}</span>
              <span className="text-xs text-gray-400">m²</span>
            </div>
          </div>

          {/* Agent Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Image
                src={property.agent.image}
                alt={property.agent.name}
                width={40}
                height={40}
                className="rounded-full mr-2"
              />
              <div>
                <p className="text-xs font-medium text-gray-900">{property.agent.name}</p>
                <p className="text-xs text-gray-500">{property.agent.phone}</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button className="w-full mt-4 btn btn-secondary text-sm">
            View Details
          </button>
        </div>
      </div>
    </Link>
  )
}
