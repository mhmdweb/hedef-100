# Real Estate Agency Website - Setup & Deployment Guide

## 📋 Prerequisites

Before you start, ensure you have installed:
- **Node.js** (v18.17+): [Download](https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- **Git** (optional): [Download](https://git-scm.com/)
- **Code Editor**: VS Code recommended

## 🚀 Quick Start - Local Development

### Step 1: Create Project Directory

```bash
mkdir real-estate-agency
cd real-estate-agency
```

### Step 2: Initialize Next.js Project

```bash
npx create-next-app@latest . --typescript --tailwind --eslint
# Answer prompts:
# - Would you like to use TypeScript? → Yes
# - Would you like to use ESLint? → Yes
# - Would you like to use Tailwind CSS? → Yes
# - Would you like your code inside a `src/` directory? → Yes
```

### Step 3: Install Dependencies

```bash
npm install next react react-dom lucide-react react-hook-form zod framer-motion zustand next-auth @supabase/supabase-js
```

### Step 4: Create Folder Structure

```bash
# Create all directories
mkdir -p src/{components,hooks,context,lib,types,styles}
mkdir -p public/{images/{properties,team},icons}
```

### Step 5: Copy Configuration Files

Copy these files to your project root:
- `tailwind.config.ts`
- `tsconfig.json`
- `next.config.ts`
- `.env.local` (create based on `.env.example`)

### Step 6: Add Global Styles

Copy `globals.css` to `src/app/`

### Step 7: Create Components

Copy all component files to `src/components/`:
- `Navigation.tsx`
- `LanguageSwitcher.tsx`
- `Hero.tsx`
- `PropertyCard.tsx`
- `Footer.tsx`
- `ContactForm.tsx`

### Step 8: Setup Context & Hooks

Copy to `src/context/`:
- `LanguageContext.tsx`

Copy to `src/hooks/`:
- `useLanguage.ts`

### Step 9: Add Types

Copy `types.ts` to `src/types/index.ts`

### Step 10: Add Translations

Copy `translations.ts` to `src/lib/translations.ts`

### Step 11: Create Root Layout

Copy `layout.tsx` to `src/app/`

### Step 12: Create Home Page

Copy `page.tsx` to `src/app/`

### Step 13: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📄 Creating Additional Pages

### About Page (`src/app/(pages)/about/page.tsx`)

```typescript
'use client'

import { useLanguage } from '@/hooks/useLanguage'

export default function About() {
  const { t } = useLanguage()

  return (
    <div className="section-padding">
      <div className="container-max">
        <h1 className="text-5xl font-bold mb-8">{t('about.title')}</h1>
        
        {/* Add your about content here */}
        <p className="text-lg text-gray-600">{t('about.missionText')}</p>
      </div>
    </div>
  )
}
```

### Services Page (`src/app/(pages)/services/page.tsx`)

```typescript
'use client'

import { useLanguage } from '@/hooks/useLanguage'

export default function Services() {
  const { t } = useLanguage()

  return (
    <div className="section-padding">
      <div className="container-max">
        <h1 className="text-5xl font-bold mb-8">{t('services.title')}</h1>
        
        {/* Add your services content here */}
      </div>
    </div>
  )
}
```

### Listings Page (`src/app/(pages)/listings/page.tsx`)

```typescript
'use client'

import { useState } from 'react'
import PropertyCard from '@/components/PropertyCard'
import { useLanguage } from '@/hooks/useLanguage'
import { Property } from '@/types'

export default function Listings() {
  const { t } = useLanguage()
  const [properties] = useState<Property[]>([])

  return (
    <div className="section-padding">
      <div className="container-max">
        <h1 className="text-5xl font-bold mb-8">{t('listings.title')}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </div>
  )
}
```

### Contact Page (`src/app/(pages)/contact/page.tsx`)

```typescript
'use client'

import ContactForm from '@/components/ContactForm'
import { useLanguage } from '@/hooks/useLanguage'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <div className="section-padding">
      <div className="container-max">
        <h1 className="text-5xl font-bold mb-8">{t('contact.title')}</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ContactForm />
          
          {/* Contact Info */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold">{t('contact.office')}</h2>
            
            <div className="flex gap-4">
              <MapPin className="text-accent-gold flex-shrink-0" />
              <div>
                <h3 className="font-bold">Address</h3>
                <p>123 Real Estate Ave, Istanbul, Turkey</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Phone className="text-accent-gold flex-shrink-0" />
              <div>
                <h3 className="font-bold">Phone</h3>
                <p>+90 555 123 4567</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Mail className="text-accent-gold flex-shrink-0" />
              <div>
                <h3 className="font-bold">Email</h3>
                <p>info@realestate.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```

---

## 🔗 API Routes Setup

### Contact API (`src/app/api/contact/route.ts`)

```typescript
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // TODO: Add your email service here (Sendgrid, Mailgun, etc)
    // For now, just log the data
    console.log('Contact form received:', data)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
```

---

## 🗄️ Database Setup (Supabase)

### Create Supabase Account

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start Your Project"
3. Sign up and create a new project
4. Wait for project to initialize

### Create Tables

In Supabase Dashboard, run these SQL queries:

```sql
-- Properties Table
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(12, 2),
  type VARCHAR(50),
  listing_type VARCHAR(20),
  bedrooms INT,
  bathrooms INT,
  area INT,
  location VARCHAR(255),
  city VARCHAR(100),
  country VARCHAR(100),
  featured BOOLEAN DEFAULT false,
  main_image VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Agents Table
CREATE TABLE agents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  image VARCHAR(255),
  bio TEXT,
  experience INT,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Contact Messages Table
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  subject VARCHAR(255),
  message TEXT,
  status VARCHAR(20) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Get Supabase Credentials

1. Go to Project Settings → API
2. Copy your `Project URL` and `anon` key
3. Add to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

---

## 🌍 Environment Variables

Create `.env.local` in project root:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Email Service (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# API Keys (optional)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

---

## 📦 Build & Production

### Build for Production

```bash
npm run build
```

### Test Production Build

```bash
npm run start
```

---

## 🚀 Deploy to Vercel

### Option 1: Using Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

### Option 2: Using GitHub

1. Push code to GitHub
2. Go to [https://vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"
6. Add environment variables in Project Settings
7. Done! Your site is live

---

## 🎨 Adding Placeholder Images

### For Development

Create `public/images/` folder with:
```
public/images/
├── properties/
│   ├── property-1.jpg (1200x800px recommended)
│   ├── property-2.jpg
│   └── property-3.jpg
├── team/
│   ├── agent-1.jpg (500x500px)
│   └── agent-2.jpg
└── hero-bg.jpg (1920x1080px)
```

### Using Placeholder Services

Replace image paths with:
```
https://images.unsplash.com/photo-...
https://via.placeholder.com/1200x800
```

---

## ✅ Performance Optimization Checklist

- [ ] Optimize images (use WebP format)
- [ ] Enable image compression
- [ ] Setup CDN for static assets
- [ ] Minify CSS/JS (automatic with Next.js)
- [ ] Enable caching headers
- [ ] Setup monitoring (Vercel Analytics)
- [ ] Test Core Web Vitals
- [ ] Setup SEO meta tags
- [ ] Add sitemap.xml
- [ ] Add robots.txt

---

## 🔒 Security Best Practices

- [ ] Never commit `.env.local`
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS (automatic on Vercel)
- [ ] Setup CORS headers
- [ ] Validate all form inputs
- [ ] Sanitize user-generated content
- [ ] Setup rate limiting on APIs
- [ ] Use security headers (Vercel handles most)

---

## 📱 Testing

### Responsive Design Testing

```bash
# Use Chrome DevTools or:
npm install -g serve
npm run build
serve -s out
```

### Cross-Browser Testing

Test on:
- Chrome/Edge (Chromium)
- Firefox
- Safari
- Mobile browsers (iOS/Android)

---

## 🆘 Troubleshooting

### Port Already in Use

```bash
# On macOS/Linux
lsof -i :3000
kill -9 <PID>

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies Issue

```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
npm run lint
npm run type-check
```

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vercel Documentation](https://vercel.com/docs)

---

## 🎉 You're All Set!

Your real estate website is ready to launch. Follow the deployment instructions above to get your site live.

**Questions?** Check the documentation or create an issue on GitHub.
