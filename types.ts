// src/types/index.ts

export interface Property {
  id: string
  title: string
  description: string
  price: number
  pricePerMonth?: number
  type: 'apartment' | 'house' | 'villa' | 'commercial'
  listingType: 'sale' | 'rent'
  bedrooms: number
  bathrooms: number
  area: number // in sqm
  location: string
  city: string
  country: string
  featured: boolean
  images: string[]
  mainImage: string
  amenities: string[]
  agent: Agent
  agentId: string
  createdAt: Date
  updatedAt: Date
  latitude?: number
  longitude?: number
  phone?: string
  email?: string
  yearBuilt?: number
  parking?: number
}

export interface Agent {
  id: string
  name: string
  email: string
  phone: string
  image: string
  bio: string
  specialties: string[]
  experience: number
  listings: number
  rating: number
  reviews: number
  verified: boolean
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  propertyId?: string
  createdAt: Date
  status: 'new' | 'read' | 'replied'
}

export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'agent' | 'client'
  image?: string
  phone?: string
  createdAt: Date
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
  price?: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  message: string
  rating: number
  image: string
  verified: boolean
}

export interface FilterOptions {
  priceMin?: number
  priceMax?: number
  bedrooms?: number
  bathrooms?: number
  areaMin?: number
  areaMax?: number
  type?: string
  listingType?: 'sale' | 'rent'
  city?: string
  amenities?: string[]
  sortBy?: 'newest' | 'price-low' | 'price-high' | 'area'
}

export interface LanguageContent {
  [key: string]: {
    [nestedKey: string]: string | string[] | LanguageContent
  }
}
