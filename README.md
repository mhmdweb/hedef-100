# RealEstate Agency Website

A modern, production-ready real estate agency website built with Next.js, React, TypeScript, and Tailwind CSS.

## ✨ Features

### 🎨 Design
- **Modern UI/UX** with dark grey and gold color scheme
- **Fully Responsive** - Mobile first design
- **Smooth Animations** - Fade-ins, slide-ups, scale effects
- **Professional Typography** - Poppins & Sora fonts
- **Accessibility** - WCAG compliant

### 🏠 Real Estate Features
- **Property Listings** - Browse, filter, and search properties
- **Advanced Filters** - Price, beds, baths, area, location, type
- **Property Details** - Gallery, features, agent info, contact
- **Featured Properties** - Showcase premium listings
- **Agent Profiles** - Team members with specialties and ratings
- **Contact Forms** - Multiple contact options
- **Search Functionality** - Find properties by location

### 🌍 Multi-Language Support
- **English** (en)
- **Turkish** (tr)
- **Arabic** (ar)
- RTL support for Arabic
- Easy to add more languages

### 💼 Business Features
- **Admin Dashboard** - Manage properties and team
- **Email Notifications** - Contact form submissions
- **Authentication** - Secure login for agents
- **User Roles** - Admin, Agent, Client
- **Property Management** - Add, edit, delete listings
- **Analytics** - Track user interactions

### ⚡ Technical Excellence
- **Next.js 14** - Latest React framework
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **API Routes** - Backend without separate server
- **Database Ready** - Supabase/Firebase integration
- **SEO Optimized** - Meta tags, structured data
- **Performance** - Lighthouse 90+ scores

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17+
- npm or yarn

### Installation

```bash
# 1. Clone or extract the project
cd real-estate-agency

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env.local
# Edit .env.local with your actual values

# 4. Run development server
npm run dev

# 5. Open browser
# http://localhost:3000
```

## 📁 Project Structure

```
real-estate-agency/
├── public/              # Static files & images
├── src/
│   ├── app/            # Pages & API routes
│   ├── components/     # Reusable components
│   ├── hooks/          # Custom React hooks
│   ├── context/        # Context providers
│   ├── lib/            # Utility functions & configs
│   ├── types/          # TypeScript types
│   └── styles/         # Global styles
├── package.json
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for detailed structure.

## 🎨 Color Scheme

```
Primary Dark:   #1F2937 (Professional grey)
Primary Light:  #F9FAFB (Clean white)
Accent Gold:    #D4AF37 (Luxury gold)
Text Primary:   #111827 (Dark grey)
Text Secondary: #6B7280 (Medium grey)
```

## 📱 Responsive Design

- **Mobile**: 0-640px
- **Tablet**: 640-1024px
- **Desktop**: 1024px+

Uses Tailwind CSS breakpoints: `sm:`, `md:`, `lg:`

## 🔧 Configuration

### Tailwind CSS
Edit `tailwind.config.ts` to customize:
- Colors
- Spacing
- Typography
- Breakpoints
- Custom animations

### Next.js
Edit `next.config.ts` to configure:
- Image optimization
- Redirects & rewrites
- Security headers
- Environment variables

## 📚 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero & featured properties |
| About | `/about` | Agency information & team |
| Services | `/services` | Service offerings |
| Listings | `/listings` | All properties with filters |
| Property Details | `/listings/[id]` | Single property details |
| Contact | `/contact` | Contact form & information |
| Admin | `/admin` | Dashboard (auth required) |

## 🔌 API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | Get all properties |
| GET | `/api/properties/[id]` | Get single property |
| POST | `/api/properties` | Create property (admin) |
| POST | `/api/contact` | Submit contact form |

## 🌐 Multi-Language

### Using Translations

```typescript
import { useLanguage } from '@/hooks/useLanguage'

export default function Component() {
  const { t, language } = useLanguage()
  
  return <h1>{t('home.heroTitle')}</h1>
}
```

### Adding Language

1. Update `src/lib/translations.ts`
2. Update `LanguageSwitcher.tsx` component
3. Add RTL support if needed

## 🔐 Security

- Environment variables for secrets
- Input validation with Zod
- CSRF protection (Next.js built-in)
- Rate limiting on APIs
- Secure headers via Vercel

## 📊 Database

### Supabase (Recommended)

```sql
-- Create tables (run in Supabase SQL editor)
CREATE TABLE properties (...)
CREATE TABLE agents (...)
CREATE TABLE contact_messages (...)
```

### Firebase (Alternative)

Use Firebase client SDK for real-time data.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# 1. Push to GitHub
git push origin main

# 2. Import in Vercel
# - Go to vercel.com
# - Connect GitHub repo
# - Set environment variables
# - Deploy

# Done! Your site is live
```

### Custom Deployment

```bash
# Build
npm run build

# Start
npm start
```

## ⚙️ Environment Variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

See `.env.example` for all available variables.

## 📈 Performance

- **Image Optimization**: WebP, AVIF, responsive
- **Code Splitting**: Automatic with Next.js
- **Caching**: ISR and HTTP caching
- **Compression**: Gzip/Brotli by default
- **CDN**: Vercel Edge Network

**Target Scores:**
- Lighthouse: 90+
- Core Web Vitals: All green
- Mobile Performance: Excellent

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npm run type-check

# Build test
npm run build
```

## 📖 Documentation

- [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md) - Step-by-step setup guide
- [COMPREHENSIVE_GUIDE.md](./COMPREHENSIVE_GUIDE.md) - Detailed technical documentation
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Folder structure & file descriptions

## 🔗 External Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs)
- [Supabase Docs](https://supabase.com/docs)

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Support

Need help? 

1. Check the documentation
2. Search existing issues
3. Create a new issue with details

## 🎉 Getting Started Tips

1. **Customize Colors** - Update Tailwind config for your brand
2. **Add Images** - Replace placeholder images with real property photos
3. **Setup Database** - Follow database setup in SETUP_INSTRUCTIONS
4. **Configure Email** - Connect SendGrid or your email service
5. **Deploy** - Push to Vercel for instant deployment
6. **Monitor** - Setup analytics & error tracking

---

**Happy Building! 🚀**

Questions? Check the documentation or create an issue.
