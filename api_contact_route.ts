// src/app/api/contact/route.ts

import { NextRequest, NextResponse } from 'next/server'

interface ContactData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

// Simple in-memory storage for demo (Replace with database in production)
const messages: ContactData[] = []

export async function POST(request: NextRequest) {
  try {
    const body: ContactData = await request.json()

    // Validate input
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Store message (In production, save to database)
    messages.push({
      name: body.name,
      email: body.email,
      phone: body.phone,
      subject: body.subject,
      message: body.message,
    })

    // TODO: Send email notification
    // Example with Sendgrid:
    // await sgMail.send({
    //   to: 'info@realestate.com',
    //   from: 'noreply@realestate.com',
    //   subject: `New Contact: ${body.subject}`,
    //   html: `
    //     <h2>New Contact Message</h2>
    //     <p><strong>Name:</strong> ${body.name}</p>
    //     <p><strong>Email:</strong> ${body.email}</p>
    //     <p><strong>Phone:</strong> ${body.phone}</p>
    //     <p><strong>Message:</strong> ${body.message}</p>
    //   `
    // })

    return NextResponse.json(
      {
        success: true,
        message: 'Your message has been sent successfully'
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to process your request' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Return stored messages (Admin only - add authentication)
  return NextResponse.json({ messages })
}
