# Quick Reference Guide

## 🚀 Essential Commands

### Development
```bash
npm run dev          # Start dev server (port 3000)
npm run build        # Create production build
npm run start        # Run production build
npm run lint         # Check code quality
npm run type-check   # Check TypeScript
```

### Database
```bash
# Supabase migrations (if using)
npm run db:migrate
npm run db:seed
```

## 📁 File Locations

| What | Where |
|------|-------|
| Pages | `src/app/(pages)/*/page.tsx` |
| Components | `src/components/*.tsx` |
| Styles | `src/app/globals.css` |
| Types | `src/types/index.ts` |
| API Routes | `src/app/api/*/route.ts` |
| Translations | `src/lib/translations.ts` |
| Configuration | `tailwind.config.ts`, `next.config.ts` |

## 🎨 Common CSS Classes

```jsx
// Buttons
<button className="btn btn-primary">Primary</button>
<button className="btn btn-secondary">Gold</button>
<button className="btn btn-outline">Outline</button>

// Cards
<div className="card">Content</div>
<div className="card-premium">Premium Card</div>

// Sections
<section className="section-padding">
  <div className="container-max">Content</div>
</section>

// Animations
<div className="animate-fadeInUp">Content</div>
<div className="animate-slideUp">Content</div>
<div className="animate-scaleIn">Content</div>
```

## 🔤 Using Translations

```typescript
// Import hook
import { useLanguage } from '@/hooks/useLanguage'

// Use in component
const { t, language, setLanguage } = useLanguage()

// Get translations
<h1>{t('home.heroTitle')}</h1>
<p>{t('services.buy')}</p>

// Translation structure: category.item
// Examples: 'nav.home', 'contact.email', 'common.loading'
```

## 📱 Responsive Classes

```jsx
// Different sizes for different screens
<div className="text-base md:text-lg lg:text-2xl">
  Responsive text
</div>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  Responsive grid
</div>

<div className="hidden md:flex">
  Hidden on mobile, visible on tablet+
</div>

// Breakpoints: sm: (640px), md: (768px), lg: (1024px), xl: (1280px)
```

## 🔄 API Usage

```typescript
// Fetch properties
async function getProperties() {
  const response = await fetch('/api/properties?featured=true&limit=6')
  const { data } = await response.json()
  return data
}

// Submit form
async function submitContact(data) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return response.json()
}
```

## 🎯 Component Patterns

### Functional Component
```typescript
'use client'
import { useLanguage } from '@/hooks/useLanguage'

export default function MyComponent() {
  const { t } = useLanguage()
  
  return (
    <div>
      <h1>{t('some.translation')}</h1>
    </div>
  )
}
```

### With Props
```typescript
interface MyComponentProps {
  title: string
  onClick?: () => void
}

export default function MyComponent({ title, onClick }: MyComponentProps) {
  return <button onClick={onClick}>{title}</button>
}
```

### With State
```typescript
'use client'
import { useState } from 'react'

export default function MyComponent() {
  const [count, setCount] = useState(0)
  
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  )
}
```

## 🗄️ TypeScript Interfaces

```typescript
// Property
interface Property {
  id: string
  title: string
  price: number
  bedrooms: number
  bathrooms: number
  area: number
  location: string
  city: string
  featured: boolean
  mainImage: string
  amenities: string[]
  agent: Agent
  createdAt: Date
}

// Agent
interface Agent {
  id: string
  name: string
  email: string
  phone: string
  image: string
  bio: string
  experience: number
  verified: boolean
}
```

## ✅ Accessibility

```jsx
// Use semantic HTML
<header>
<nav>
<main>
<section>
<article>
<footer>

// Add alt text to images
<Image alt="Property description" src="..." />

// Add labels to forms
<label htmlFor="email">Email</label>
<input id="email" type="email" />

// Use proper heading hierarchy
<h1>Page Title</h1>
<h2>Section Title</h2>
<h3>Subsection</h3>

// ARIA labels when needed
<button aria-label="Close menu">×</button>
```

## 🔐 Environment Setup

```bash
# 1. Copy example
cp .env.example .env.local

# 2. Fill in values
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# 3. Restart dev server
npm run dev
```

## 🐛 Debugging

```typescript
// Console logs
console.log('Value:', value)
console.error('Error:', error)
console.warn('Warning:', warning)

// Browser DevTools
// F12 or Cmd+Option+I

// Network tab
// See API requests/responses

// Performance tab
// Check page load time

// Lighthouse
// Run audit (Right-click → Inspect → Lighthouse)
```

## 📊 Common Tailwind Patterns

```jsx
// Spacing
p-4        // Padding all sides (16px)
px-4       // Padding left/right
py-4       // Padding top/bottom
mt-4       // Margin top
mb-4       // Margin bottom
gap-4      // Space between children

// Colors
text-primary-900    // Dark text
bg-accent-gold      // Gold background
border-gray-200     // Light border
hover:text-accent-gold  // Hover effect

// Sizes
w-full     // Width 100%
h-64       // Height 256px
max-w-7xl  // Max width 80rem

// Display
flex       // Flexbox
grid       // Grid layout
hidden     // Display none
inline     // Display inline

// Effects
shadow-lg  // Box shadow
rounded-lg // Border radius
opacity-50 // 50% opacity
scale-110  // Scale 110%
```

## 🚢 Deployment Checklist

- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors: `npm run type-check`
- [ ] Environment variables set
- [ ] Database configured
- [ ] Email service setup
- [ ] API keys valid
- [ ] Images optimized
- [ ] Meta tags updated
- [ ] 404 page created
- [ ] Mobile responsive
- [ ] Forms tested
- [ ] Links working

## 💾 Git Commands

```bash
# Clone
git clone <url>
cd real-estate-agency

# Create branch
git checkout -b feature/my-feature

# Commit
git add .
git commit -m "Add feature"

# Push
git push origin feature/my-feature

# Create PR
# Go to GitHub and create pull request
```

## 📞 Getting Help

1. **Check Docs** - README.md, SETUP_INSTRUCTIONS.md
2. **Search Issues** - GitHub issues
3. **Check Logs** - Browser console, server logs
4. **Ask Questions** - Create issue with details
5. **Community** - Next.js Discord, React forums

## 🎯 Performance Tips

```typescript
// Lazy load components
const AdminPanel = dynamic(() => import('@/components/AdminPanel'))

// Memoize expensive computations
const memoizedValue = useMemo(() => computeValue(dep), [dep])

// Optimize images
<Image
  src="image.jpg"
  alt="desc"
  width={1200}
  height={800}
  placeholder="blur"
  priority={true}
/>

// Use next/link for navigation
<Link href="/page">Navigate</Link>
```

## 🔗 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Supabase](https://supabase.com)
- [Vercel Docs](https://vercel.com/docs)

---

## 💡 Pro Tips

1. **Use TypeScript** - Catch errors early
2. **Keep Components Small** - Single responsibility
3. **Reuse Components** - DRY principle
4. **Optimize Images** - Use next/image
5. **Test Responsiveness** - Mobile first
6. **Monitor Performance** - Lighthouse scores
7. **Secure Secrets** - Use .env.local
8. **Document Code** - Comments & README
9. **Version Control** - Commit often
10. **Deploy Early** - Test in production

---

**Last Updated**: 2024
**Version**: 1.0.0
