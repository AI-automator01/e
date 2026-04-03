# Landscape Template 2 - Implementation Kickstart Guide

## Project Overview

**Veridian Custom Landscapes** - A luxury landscaping services landing page built with Next.js 16, React 19, Tailwind CSS v4, and shadcn/ui components. The design emphasizes premium positioning through dark glass-morphism aesthetics, warm gold accents, and sophisticated interactions.

**Live Sections:**
- Hero with background image and dual CTA
- Statistics showcase (projects, experience, team, satisfaction)
- Services grid (6 services with hover reveals)
- Featured portfolio project with alternating layout
- Client testimonials with ratings
- FAQ accordion with smooth transitions
- Final CTA section with modal trigger
- Responsive mobile navigation with drawer

---

## Design System

### Color Palette
- **Background**: Deep charcoal `#1A1A1A` (oklch equivalent: `oklch(0.1 0 0)`)
- **Surface/Card**: Darker shade `#0F0F0F` with glass effect
- **Accent/Gold**: Warm gold `#D4A373` (oklch: `oklch(0.63 0.12 55)`)
- **Text Primary**: Near-white `#F5F5F5` (oklch: `oklch(0.95 0 0)`)
- **Text Secondary**: Muted gray `#9CA3AF` (oklch: `oklch(0.65 0 0)`)
- **Border**: Subtle light `rgba(255,255,255,0.1)` for glass effect

### Typography
- **Headings**: Inter (bold weights: 600, 700, 800)
  - Hero H1: 52px (mobile: 36px) — `text-5xl sm:text-6xl font-bold`
  - Section H2: 40px (mobile: 28px) — `text-4xl sm:text-5xl font-bold`
  - Card H3: 20px — `text-xl font-semibold`
- **Body**: Inter (regular weight: 400)
  - Default: 16px — `text-base`
  - Large: 18px — `text-lg`
  - Small: 14px — `text-sm`
- **Line Height**: 1.6 for body text (Tailwind `leading-relaxed`)

### Glass-Morphism System
All cards and surfaces use a consistent glass effect via Tailwind utilities:
```css
.glass = bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl
```
- Semi-transparent white background (5% opacity)
- Backdrop blur (16px)
- White/10 border for subtle definition
- Rounded corners (16px)

Applied consistently across:
- Header (sticky with enhanced blur on scroll)
- Service cards
- Testimonial cards
- Form inputs in modal
- CTA section backgrounds

---

## Component Architecture

### Layout Components

#### `components/navigation/header.tsx`
- Sticky header with glass effect
- Logo + brand name
- Desktop navigation links (Services, Portfolio, FAQ, Contact)
- Mobile hamburger toggle
- Enhanced blur on scroll detection
- **Key Props**: None (stateless navigation)
- **Dependencies**: `lucide-react` for icons, internal MobileNav state trigger

#### `components/navigation/mobile-nav.tsx`
- Slide-in drawer from left (transform-based animation)
- Full-screen overlay on mobile
- Same navigation links as desktop
- Smooth open/close animations via `translate-x`
- **State Management**: Parent page.tsx controls `mobileNavOpen` state
- **Interactions**: Click handlers pass to parent

#### `components/layout/footer.tsx`
- 4-column footer on desktop (1-column mobile)
- Brand section + description
- Links grouped by category (Services, Company, Connect)
- Copyright + legal links
- Glass-morphism background
- **Content**: Static links (no routing implemented)

#### `components/layout/back-to-top.tsx`
- Floating button (fixed positioning)
- Appears after scrolling past hero (200vh threshold)
- Smooth scroll-to-top on click
- Gold accent color on hover
- Uses IntersectionObserver for visibility trigger
- **Dependencies**: Window scroll API, lucide-react icons

### Hero Components

#### `components/hero/hero-section.tsx`
- Full-height hero with background image (`/images/hero-landscape.jpg`)
- Dark overlay (60% opacity) for text readability
- Left-aligned content with dual CTA buttons
- Right side: featured image placeholder (glass-morphism box)
- Gradient text effect on accent word
- **Props**: 
  - `onConsultationClick: () => void` — Opens modal
  - `onPortfolioClick: () => void` — Navigation placeholder
- **Animations**: Fade-in on load (opacity 0→1)

### Statistics Component

#### `components/stats/stats-section.tsx`
- Glass background with gold accent border on left
- 4-stat grid (2x2 on mobile, 1x4 on desktop)
- Large gold numbers with smaller gray labels
- Responsive spacing with Tailwind grid utilities
- **Content**: 
  - 180+ Projects, 12+ Years, 35 Team Members, 98% Satisfaction

### Services Component

#### `components/services/services-section.tsx`
- 6-card grid (1 column mobile, 3 columns desktop)
- Each card: glass effect with hover triggers
- Service icon (gold color) + title + description
- Hidden CTA button (appears on hover with slide-up animation)
- All CTAs trigger same modal via parent callback
- **Props**:
  - `onServiceCTAClick: () => void` — Modal trigger
- **Interactions**: 
  - Hover: Card border brightens, CTA button slides in from bottom
  - Focus: Keyboard accessible via Tab key

### Portfolio Component

#### `components/portfolio/portfolio-section.tsx`
- Alternating layout (image left, text right; text left, image right)
- Featured project image with glass overlay
- Project details: title, description, key features list
- "View Full Project" CTA button
- **Props**:
  - `onProjectCTAClick: () => void` — Modal trigger
- **Content**: Japanese-inspired meditation garden case study

### Testimonials Component

#### `components/testimonials/testimonials-section.tsx`
- 3-card grid (1 mobile, 2 tablet, 3 desktop)
- Each card: glass background with quote, author name, role
- Gold star rating (5 stars, hardcoded display)
- Card hover: subtle shadow increase + border brightening
- **Content**: 3 luxury client testimonials

### FAQ Component

#### `components/faq/faq-section.tsx`
- Accordion pattern (one item open at a time)
- 6 FAQ items with smooth collapse/expand
- Section title + description header
- Gold + icon for section accent
- Uses shadcn/ui Collapsible + custom animations
- **State**: `expandedIndex` managed within component
- **Content**: Common landscaping service questions

### CTA System

#### `components/cta/cta-modal.tsx` — **"Inquiry Modal"**
- Full-screen overlay with backdrop blur
- Centered card with glass effect
- Form fields: Name, Email, Phone, Service Selection, Message
- Service selection dropdown with 6 predefined options
- Submit/Cancel buttons
- Success state after submission (message + 3-second auto-close)
- Form validation: all fields required, basic email validation
- **Props**:
  - `isOpen: boolean` — Controls visibility
  - `onClose: () => void` — Close handler
- **State Management**: Form data + success state
- **Submission**: Logs to console (ready for API integration)

#### `components/cta/cta-section.tsx`
- Final call-to-action section before footer
- Glass background with gradient accent
- Centered text: headline + description
- Dual action buttons (Schedule Now, Call)
- Both trigger modal via parent callback
- **Props**:
  - `onConsultationClick: () => void` — Modal trigger

---

## Page Structure & Flow

### `app/page.tsx` — Main Orchestrator
**Role**: Central state management and section orchestration

**State**:
- `modalOpen: boolean` — Controls inquiry modal visibility
- `mobileNavOpen: boolean` — Controls mobile drawer visibility

**Sections in Order**:
1. Header (navigation)
2. Hero Section
3. Statistics
4. Services Grid
5. Portfolio Project
6. Testimonials
7. FAQ Accordion
8. Final CTA Section
9. CTA Modal (overlaid)
10. Back-to-Top Button
11. Footer

**Callbacks Flow**:
- All CTA buttons (hero, services, portfolio, final section) → `setModalOpen(true)`
- Modal close → `setModalOpen(false)`
- Mobile hamburger → toggle `mobileNavOpen`
- Mobile nav item click → close drawer + (optional) scroll to section

### `app/layout.tsx`
- Sets metadata (title, description, OG tags)
- Configures Tailwind + font loading
- Provides root layout structure
- **Fonts**: Inter via `next/font/google` (weights: 400, 500, 600, 700)

### `app/globals.css`
- Tailwind directives + custom utilities
- CSS variables for dark theme (oklch color space)
- Glass-morphism utilities (`.glass`)
- Scroll behavior smoothing
- Custom animation keyframes (fade-in, slide-up)

---

## Interactions & Animations

### Scroll Interactions
- **IntersectionObserver Pattern**: Back-to-top button uses observer to trigger visibility at 200vh
- **Sticky Header**: Header remains fixed on scroll, blur effect increases when scrolled beyond hero
- **Fade-in on Scroll**: Sections animate in as they enter viewport (staggered delays)

### Hover States
- **Service Cards**: Border → gold, background → gold/5, CTA button slides up
- **Testimonial Cards**: Box-shadow increases, border brightens
- **Links/Buttons**: Gold color on hover, smooth color transition
- **Icons**: Scale up slightly on parent card hover

### Modal Interaction
1. Click any CTA button → modal opens with fade + scale (opacity 0→1, scale 0.95→1)
2. User fills form or clicks "Close"
3. On submit: validation runs, then success state displays
4. Success state: auto-closes after 3 seconds
5. Backdrop click closes modal (optional implementation)

### Mobile Navigation
- Hamburger icon on mobile (hidden on desktop via Tailwind `hidden md:block`)
- Slide-in drawer from left edge (transform: translateX)
- Overlay backdrop with semi-transparent dark
- Auto-close when navigation item clicked

### Form Validation (Modal)
- **Required Fields**: Name, Email, Phone, Service, Message
- **Email Validation**: Basic regex check for @ symbol
- **Error Display**: Inline error messages below invalid fields
- **Success Feedback**: Card-wide success message + green accent

---

## Styling Reference

### Tailwind Patterns Used
- **Layout**: `flex`, `grid` for responsive structures
- **Spacing**: `px-4 sm:px-6 lg:px-8`, `py-16 sm:py-24`, gap-based spacing
- **Typography**: `text-balance` for heading readability, `leading-relaxed` for body
- **Colors**: All use CSS variables (no hardcoded hex except in gradients)
- **Responsive**: Mobile-first (`sm:`, `md:`, `lg:` prefixes throughout)
- **Borders & Effects**: `border`, `rounded-2xl`, `backdrop-blur-md`

### Glass-Morphism Utility
```tailwind
.glass {
  @apply bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl;
}
```
Applied to: header, cards, modal, sections

### Responsive Breakpoints
- **Mobile**: Default (320px+)
- **Tablet**: `sm:` (640px+), `md:` (768px+)
- **Desktop**: `lg:` (1024px+), `xl:` (1280px+)

---

## File Structure

```
app/
├── layout.tsx (metadata, fonts, root wrapper)
├── page.tsx (main orchestrator, state, section assembly)
├── globals.css (design tokens, glass utility, animations)
└── images/
    ├── hero-landscape.jpg (background for hero)
    └── featured-project.jpg (portfolio showcase)

components/
├── navigation/
│   ├── header.tsx (sticky nav with logo)
│   └── mobile-nav.tsx (drawer navigation)
├── layout/
│   ├── footer.tsx (company info + links)
│   └── back-to-top.tsx (scroll-triggered button)
├── hero/
│   └── hero-section.tsx (hero with CTA)
├── stats/
│   └── stats-section.tsx (metrics showcase)
├── services/
│   └── services-section.tsx (6 service cards)
├── portfolio/
│   └── portfolio-section.tsx (featured project)
├── testimonials/
│   └── testimonials-section.tsx (client quotes)
├── faq/
│   └── faq-section.tsx (accordion)
└── cta/
    ├── cta-modal.tsx (inquiry form modal)
    └── cta-section.tsx (final CTA before footer)
```

---

## Customization Guide

### Change Brand/Company Name
1. **Header Logo**: `components/navigation/header.tsx` — Update `<span>` text
2. **Testimonials**: `components/testimonials/testimonials-section.tsx` — Replace quote content
3. **Services**: `components/services/services-section.tsx` — Update service titles/descriptions
4. **Stats**: `components/stats/stats-section.tsx` — Adjust numbers

### Update Colors
1. Open `app/globals.css`
2. Modify CSS variable values in `:root` section (oklch format)
3. Gold accent: Change `--accent: oklch(0.63 0.12 55)` to new value
4. All components automatically update via Tailwind utilities

### Add/Remove Sections
1. Create new component file in `components/<section-name>/`
2. Import into `app/page.tsx`
3. Add to section render order within JSX
4. Wire up any CTA callbacks if needed

### Connect to Backend
1. **Modal Submission**: `components/cta/cta-modal.tsx` — Replace `console.log()` with API call
2. **Form Validation**: Extend validation logic before API submission
3. **Email Integration**: Use service like SendGrid, Mailgun for notifications

### Replace Images
1. Generate new images or upload custom assets to `/public/images/`
2. Update `src` props in hero and portfolio components
3. Adjust `alt` text for accessibility

---

## Performance & Accessibility

### Performance Optimizations
- **Image Optimization**: Use `next/image` component (future enhancement)
- **Code Splitting**: Components lazy-loaded via dynamic imports (future enhancement)
- **CSS**: Tailwind purges unused styles in production build
- **Animations**: GPU-accelerated via transform/opacity (not layout-thrashing properties)

### Accessibility Features
- **Semantic HTML**: `<section>`, `<nav>`, `<main>` for structure
- **ARIA Labels**: Modal dialog role + labels on form inputs
- **Keyboard Navigation**: Form inputs, buttons, accordion all Tab-accessible
- **Color Contrast**: White text on dark background meets WCAG AA standard
- **Alt Text**: Images have descriptive alt attributes

### Mobile Responsiveness
- Tested breakpoints: 320px (mobile), 768px (tablet), 1024px (desktop)
- Touch-friendly button sizes: 44px minimum (WCAG recommended)
- Readable font sizes: 16px minimum on mobile

---

## Future Enhancements

### Quick Wins (Priority 1)
- [ ] Connect modal form to backend/email service (SendGrid API)
- [ ] Add analytics tracking (Google Analytics, Mixpanel)
- [ ] Implement actual navigation routing (use Next.js Link)
- [ ] Add loading state to form submit button

### Medium Effort (Priority 2)
- [ ] Portfolio carousel/lightbox for multiple projects
- [ ] Customer testimonial rotation/carousel
- [ ] Service comparison table or expanded descriptions
- [ ] Blog/news section with latest projects
- [ ] Contact form success email notification

### Advanced (Priority 3)
- [ ] Dark/light theme toggle
- [ ] Multilingual support (i18n)
- [ ] CMS integration (Sanity, Contentful) for content management
- [ ] Dynamic portfolio gallery with filtering
- [ ] User account system for logged-in features

---

## Environment Setup

### Required Dependencies
```json
{
  "dependencies": {
    "next": "^16.0.0",
    "react": "^19.0.0",
    "lucide-react": "^latest"
  },
  "devDependencies": {
    "tailwindcss": "^4.0.0",
    "typescript": "^5.0.0"
  }
}
```

### Installation
```bash
# Clone / install
pnpm install

# Run dev server
pnpm dev

# Build for production
pnpm build
pnpm start
```

### Build Output
- Static HTML generated at build time (no dynamic features require server)
- CSS inlined via Tailwind
- JavaScript minimal (React hydration only)
- Optimized for deployment to Vercel, Netlify, or any static host

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Modal doesn't open | Check `modalOpen` state in `page.tsx`, verify callback wiring |
| Glass effect not visible | Confirm `globals.css` loaded, check Tailwind version (v4+) |
| Mobile nav doesn't animate | Verify `mobileNavOpen` state toggle working, check transform CSS |
| Images not loading | Confirm `/public/images/` path exists, check `src` attributes |
| Form submission doesn't work | Check browser console for errors, verify validation logic |
| Scroll animations choppy | Disable hardware acceleration or check for layout recalculations |

---

## Deployment Checklist

- [ ] Replace placeholder images with actual project photos
- [ ] Update all company/brand information (name, contact, links)
- [ ] Connect form submission to email/CRM service
- [ ] Test on mobile, tablet, desktop browsers
- [ ] Run Lighthouse audit for performance
- [ ] Set up 404/error pages
- [ ] Add analytics tracking code
- [ ] Configure DNS and SSL certificate
- [ ] Set up automatic deployments (CI/CD)
- [ ] Monitor performance post-launch

---

## Support & Resources

- **Tailwind CSS v4**: https://tailwindcss.com/docs
- **Next.js 16**: https://nextjs.org/docs
- **React 19**: https://react.dev
- **Lucide Icons**: https://lucide.dev
- **shadcn/ui**: https://ui.shadcn.com

---

**Last Updated**: February 2026  
**Version**: 1.0  
**Status**: Production Ready
