// src/app/api/properties/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { Property } from '@/types'

// Mock data - Replace with database queries
const MOCK_PROPERTIES: Property[] = [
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
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    // Get query parameters
    const featured = searchParams.get('featured')
    const type = searchParams.get('type')
    const city = searchParams.get('city')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    let results = MOCK_PROPERTIES

    // Apply filters
    if (featured === 'true') {
      results = results.filter(p => p.featured)
    }

    if (type) {
      results = results.filter(p => p.type === type)
    }

    if (city) {
      results = results.filter(p => p.city.toLowerCase() === city.toLowerCase())
    }

    // Pagination
    const paginated = results.slice(offset, offset + limit)

    // TODO: Replace with real database query:
    // const { data, count, error } = await supabase
    //   .from('properties')
    //   .select('*', { count: 'exact' })
    //   .range(offset, offset + limit)
    //   .eq('featured', featured === 'true')
    //   .order('created_at', { ascending: false })

    return NextResponse.json({
      data: paginated,
      total: results.length,
      limit,
      offset,
    })
  } catch (error) {
    console.error('Properties fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch properties' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // TODO: Add authentication check
    // const session = await getServerSession()
    // if (!session || session.user.role !== 'admin') {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    const body = await request.json()

    // Validate required fields
    const required = ['title', 'price', 'bedrooms', 'bathrooms', 'area', 'location', 'city', 'agentId']
    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // TODO: Insert into database
    // const { data, error } = await supabase
    //   .from('properties')
    //   .insert([body])
    //   .select()

    return NextResponse.json(
      { success: true, message: 'Property created successfully' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Property creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create property' },
      { status: 500 }
    )
  }
}
