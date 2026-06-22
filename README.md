# Haske Ilimi Academy - Marketing Website

A production-ready marketing website for Haske Ilimi Academy, an educational institution in Kano, Nigeria, specializing in personalized instruction from Primary 1 to SS3 with exceptional WAEC and NECO exam preparation.

## 🎯 Features

- **Single-page application** with smooth anchor-scroll navigation
- **Warm academic design** with burgundy, gold, and forest green color scheme
- **Responsive layout** optimized for mobile, tablet, and desktop
- **Scroll-triggered animations** using IntersectionObserver
- **Accessible** with semantic HTML, proper contrast ratios, and keyboard navigation
- **Six comprehensive sections:**
  - Hero with value proposition and key stats
  - Programs & Subjects breakdown (Primary, JS, SS)
  - Why Choose Us (4 key differentiators)
  - Student Success Stories with testimonials
  - Transparent Pricing & Class Schedule
  - Contact & Enrollment form

## 🚀 Tech Stack

- **Framework:** Vite + React 18 + TypeScript
- **Styling:** Tailwind CSS with custom design system
- **Icons:** Lucide React
- **Fonts:** Crimson Pro (headings) + Source Sans 3 (body)
- **Build:** Static site optimized for Vercel deployment

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 🎨 Design System

### Color Palette
- **Primary:** #8B2635 (deep burgundy) - Academic authority
- **Secondary:** #C17817 (warm gold) - Achievement accent
- **Accent:** #1B5E3F (forest green) - CTA buttons
- **Background:** #FAF7F2 (warm ivory)
- **Surface:** #F0EBE3 (cream)
- **Text:** #1A1614 (near-black)
- **Text Muted:** #6B5D57 (warm gray)
- **Border:** #D9CFC4 (soft taupe)

### Typography
- **Headings:** Crimson Pro (600/700 weight)
- **Body:** Source Sans 3 (400/600 weight)
- **Scale:** Mobile-first with responsive breakpoints

### Spacing
- Section padding: py-16 md:py-24
- Container: max-w-6xl mx-auto px-6 md:px-8
- Card radius: rounded-2xl
- Button radius: rounded-full

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx              # Fixed navigation with mobile menu
│   ├── HeroSection.tsx         # Hero with value prop & stats
│   ├── ProgramsSection.tsx     # Academic programs overview
│   ├── WhyUsSection.tsx        # Four key differentiators
│   ├── SuccessSection.tsx      # Results & testimonials
│   ├── PricingSection.tsx      # Pricing plans & schedule
│   ├── ContactSection.tsx      # Contact info & enrollment form
│   └── Footer.tsx              # Footer with links & social
├── lib/
│   └── siteContent.ts          # All copy and data (single source)
├── App.tsx                     # Main component composition
├── index.css                   # Global styles & design tokens
└── main.tsx                    # Application entry point
```

## 🎯 Key Implementation Details

### Scroll Animations
Uses IntersectionObserver with `data-reveal` attributes for staggered fade-up animations. No external animation libraries required.

### Responsive Navigation
Mobile hamburger menu with smooth transitions. Desktop navigation with anchor links to page sections.

### Form Handling
Contact form with validation. Currently shows alert on submit - integrate with backend or form service as needed.

### Performance
- Optimized images with proper sizing
- Minimal dependencies
- Lazy reveal animations only when in viewport
- Smooth scroll behavior

## 📝 Content Management

All site content is centralized in `src/lib/siteContent.ts`. Update copy, contact information, pricing, and testimonials there without touching component code.

## 🌐 Deployment

Optimized for Vercel deployment:
1. Connect repository to Vercel
2. Build command: `npm run build`
3. Output directory: `dist`
4. Framework preset: Vite

## 📞 Contact Information

Update contact details in `src/lib/siteContent.ts`:
- Phone: 080-2345-6789
- Email: info@haskeilimi.edu.ng
- Address: Kano Municipal, Kano State, Nigeria

## 📄 License

© 2024 Haske Ilimi Academy. All rights reserved.

---

Built with care for educational excellence in Nigeria.
