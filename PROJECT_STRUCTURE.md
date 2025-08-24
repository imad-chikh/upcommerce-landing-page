# UpCommerce Landing Page - Project Structure

## Overview
This is a Next.js 15 landing page for UpCommerce, built with TypeScript, Tailwind CSS, and following modern React best practices.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Home page component
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── layout/           # Layout components (Header, Footer, etc.)
│   ├── sections/         # Page sections (Hero, Pricing, Features, etc.)
│   └── ui/              # UI components (Button, Card, etc.)
├── constants/            # Static data and configuration
│   └── pricing.ts       # Pricing data and FAQ
└── types/               # TypeScript type definitions
    └── index.ts         # Shared interfaces and types
```

## Best Practices Followed

### 1. Component Organization
- **Layout Components**: Reusable layout elements like Header, Footer, Navigation
- **Section Components**: Page-specific sections that can be reused across pages
- **UI Components**: Small, reusable UI elements like buttons, cards, etc.

### 2. Type Safety
- All components use TypeScript interfaces
- Shared types are centralized in `src/types/index.ts`
- Props are properly typed for better development experience

### 3. Data Management
- Static data is separated into constants files
- Easy to modify pricing, features, and other content
- No hardcoded data in components

### 4. Styling
- Tailwind CSS for utility-first styling
- Consistent color scheme and spacing
- Responsive design patterns
- Hover effects and transitions for better UX

### 5. Performance
- Next.js 15 with App Router
- Turbopack for faster development builds
- Optimized images with Next.js Image component
- Client-side interactivity only where needed

## Adding New Sections

### 1. Create the Section Component
```typescript
// src/components/sections/NewSection.tsx
export default function NewSection() {
  return (
    <section id="new-section" className="py-20">
      {/* Your content */}
    </section>
  );
}
```

### 2. Add to Main Page
```typescript
// src/app/page.tsx
import NewSection from '@/components/sections/NewSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <NewSection />
      <PricingSection />
    </main>
  );
}
```

### 3. Add Navigation Link
```typescript
// src/components/layout/Header.tsx
<a href="#new-section" className="...">New Section</a>
```

## Adding New Pages

### 1. Create Page Directory
```
src/app/
├── about/
│   └── page.tsx
├── contact/
│   └── page.tsx
└── pricing/
    └── page.tsx
```

### 2. Create Page Component
```typescript
// src/app/about/page.tsx
import Header from '@/components/layout/Header';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      {/* Page content */}
    </main>
  );
}
```

## Styling Guidelines

### Colors
- Primary: `teal-600` (brand color)
- Secondary: `gray-900` (text)
- Background: `white`, `gray-50`
- Accent: `orange-500` (highlights)

### Spacing
- Section padding: `py-20`
- Container max-width: `max-w-7xl`
- Grid gaps: `gap-8`
- Component padding: `p-6`, `p-8`

### Typography
- Headings: `text-4xl`, `text-2xl`, `text-xl`
- Body text: `text-lg`, `text-base`
- Small text: `text-sm`

## Development Workflow

1. **Create new components** in appropriate directories
2. **Add TypeScript interfaces** for props and data
3. **Use constants** for static data
4. **Follow naming conventions**: PascalCase for components, camelCase for functions
5. **Add proper accessibility** attributes
6. **Test responsive design** on different screen sizes

## Future Enhancements

- Add animations with Framer Motion
- Implement dark mode
- Add form handling with React Hook Form
- Integrate with CMS for content management
- Add analytics tracking
- Implement A/B testing capabilities
- Add internationalization (i18n)
