# Real Estate Agency Website - Project Structure

## 📁 Complete Folder Structure

```
real-estate-agency/
├── public/
│   ├── images/
│   │   ├── properties/
│   │   │   ├── property-1.jpg
│   │   │   ├── property-2.jpg
│   │   │   └── property-3.jpg
│   │   ├── team/
│   │   │   ├── agent-1.jpg
│   │   │   └── agent-2.jpg
│   │   ├── hero-bg.jpg
│   │   └── logo.svg
│   └── icons/
│       ├── bed.svg
│       ├── bath.svg
│       └── area.svg
│
├── src/
│   ├── app/
│   │   ├── layout.tsx (Root Layout)
│   │   ├── page.tsx (Home Page)
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── (pages)/
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── listings/page.tsx
│   │   │   ├── listings/[id]/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── pricing/page.tsx
│   │   │   └── admin/
│   │   │       ├── layout.tsx
│   │   │       ├── page.tsx
│   │   │       ├── properties/page.tsx
│   │   │       └── team/page.tsx
│   │   └── api/
│   │       ├── properties/
│   │       │   ├── route.ts
│   │       │   └── [id]/route.ts
│   │       ├── contact/route.ts
│   │       ├── auth/
│   │       │   └── [...nextauth]/route.ts
│   │       └── listings/route.ts
│   │
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── PropertyCard.tsx
│   │   ├── PropertyFilter.tsx
│   │   ├── ContactForm.tsx
│   │   ├── TeamCard.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTA.tsx
│   │   └── LoadingSpinner.tsx
│   │
│   ├── hooks/
│   │   ├── useLanguage.ts
│   │   ├── useProperties.ts
│   │   └── useAnimation.ts
│   │
│   ├── lib/
│   │   ├── supabase.ts
│   │   ├── firebase.ts (alternative)
│   │   ├── constants.ts
│   │   └── utilities.ts
│   │
│   ├── types/
│   │   ├── index.ts
│   │   ├── property.ts
│   │   └── agent.ts
│   │
│   ├── context/
│   │   ├── LanguageContext.tsx
│   │   └── AuthContext.tsx
│   │
│   └── styles/
│       └── animations.css
│
├── .env.local (Git ignored)
├── .env.example
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── package.json
├── README.md
└── .gitignore
```

## 📋 Key Files Description

### Configuration Files
- **tailwind.config.ts**: Dark grey & gold color theme
- **tsconfig.json**: TypeScript configuration
- **next.config.ts**: Next.js optimization settings
- **package.json**: Dependencies and scripts

### Core Components
- **Navigation.tsx**: Responsive navbar with language switcher
- **Hero.tsx**: Eye-catching homepage hero section
- **PropertyCard.tsx**: Reusable property listing card
- **ContactForm.tsx**: Multi-purpose contact form
- **LanguageSwitcher.tsx**: TR/EN/AR language toggle

### Pages
- **Home**: Hero + Featured Properties + CTA
- **About**: Agency story, mission, team profiles
- **Services**: Buying, selling, renting services
- **Listings**: Advanced search/filter with pagination
- **Contact**: Contact form + team contacts + map
- **Admin**: Dashboard for managing properties

### API Routes
- **GET /api/properties**: Fetch all properties
- **GET /api/properties/[id]**: Fetch single property
- **POST /api/properties**: Create property (admin)
- **POST /api/contact**: Send contact email
- **GET/POST /api/auth**: Authentication endpoints

## 🎨 Color Palette
- **Primary**: Dark Grey (#1F2937)
- **Secondary**: Off-White (#F9FAFB)
- **Accent**: Gold (#D4AF37)
- **Text**: Dark Grey (#111827)
- **Borders**: Light Grey (#E5E7EB)

## 📦 Dependencies

### Required
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "tailwindcss": "^3.0.0",
    "typescript": "^5.0.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "autoprefixer": "^10",
    "postcss": "^8"
  }
}
```

### Optional (Recommended)
```json
{
  "@supabase/supabase-js": "^2.0.0",
  "firebase": "^10.0.0",
  "next-auth": "^4.0.0",
  "framer-motion": "^10.0.0",
  "react-hook-form": "^7.0.0",
  "zod": "^3.0.0",
  "next-intl": "^2.0.0",
  "zustand": "^4.0.0"
}
```

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment Variables**
   ```bash
   cp .env.example .env.local
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   ```
   http://localhost:3000
   ```

## 🌐 Deployment
- Platform: Vercel (Recommended for Next.js)
- Database: Supabase or Firebase
- CDN: Vercel Edge Network
- Domain: Connect custom domain in Vercel dashboard

## 📱 Responsive Breakpoints
- Mobile: 375px - 640px (sm)
- Tablet: 640px - 1024px (md)
- Desktop: 1024px+ (lg)

## ⚡ Performance Targets
- Lighthouse Score: 90+
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s
- Cumulative Layout Shift: <0.1
