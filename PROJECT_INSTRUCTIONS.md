# Wanderluxe — Project Instructions & Context

> **Purpose:** Feed this file into new AI sessions so the assistant understands the full application scope, architecture, design system, and work completed so far. Keep this file updated when major features or structure change.

---

## 1. Project Overview

**Wanderluxe** is an ultra-luxury tourism / travel platform web application. It presents curated destinations, premium experiences, luxury resorts, cultural immersions, a traveler community, custom glassmorphic UI components, interactive modals, and an AI travel assistant UI.

| Field | Value |
|---|---|
| **Brand name** | Wanderluxe |
| **Domain concept** | Luxury travel discovery, villa reservation & community platform |
| **Original source** | Figma Make export (Vite + React single-page app) |
| **Current stack** | Next.js 15.1.0 App Router + TypeScript + Tailwind CSS v4 + Zustand |
| **UI style** | Premium, cinematic, glassmorphism, gradient accents, custom date pickers, motion animations |
| **Backend Target** | Planned Spring Boot + PostgreSQL + Redis + JWT + Razorpay integration |

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15.1.x (App Router) |
| Language | TypeScript (Strict) |
| Styling | Tailwind CSS v4 via `@tailwindcss/postcss` |
| Animations | `motion/react` (Framer Motion successor) |
| Icons | `lucide-react` |
| State Management | Zustand (`useAuthStore`, `useBookingStore`) |
| Date Utilities | `date-fns` |
| Toasts | `sonner` |
| Images | Unsplash + pravatar.cc via `<img>` + `ImageWithFallback` |
| Package manager | npm |

### Key scripts

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build (verifies all static pages)
npm run start    # Serve production build
```

---

## 3. Architecture

### High-level pattern

```
app/                    → Next.js 15 routes (17 static routes, page metadata, Suspense wrappers)
components/
  home/                 → Homepage composition (HomePage.tsx)
  pages/                → Full dedicated route pages (DestinationsPage, ResortsPage, CulturePage...)
  sections/             → Reusable landing-page sections (HeroSection, NavigationBar, PremiumFooter...)
  modals/               → 9 interactive modals (Auth, Booking, Search, Detail modals...)
  ui/                   → Custom glassmorphic controls (DatePicker.tsx, SelectDropdown.tsx)
  layout/               → SiteShell, PageHero
  figma/                → ImageWithFallback utility
data/                   → Static typed content (destinations, experiences, resorts, culture, community)
lib/api/                → Spring Boot REST DTO interfaces (types.ts)
store/                  → Zustand global stores (useAuthStore.ts, useBookingStore.ts)
constants/              → Navigation links, shared config (navigation.ts)
src/styles/             → Global CSS, Tailwind v4, design tokens
```

---

## 4. Routes & Pages (17 Total Routes)

| Route | File | Description |
|---|---|---|
| `/` | `app/page.tsx` | Main landing page with all preview sections & search bar |
| `/destinations` | `app/destinations/page.tsx` | Full destinations catalog + pin map + detail modal + URL params |
| `/experiences` | `app/experiences/page.tsx` | Adventure experiences catalog + detail modal |
| `/resorts` | `app/resorts/page.tsx` | Luxury resorts with booking widget & Razorpay checkout |
| `/culture` | `app/culture/page.tsx` | Cultural experiences + host bios + itinerary timeline |
| `/community` | `app/community/page.tsx` | Traveler story feed + story reader + publish modal |
| `/about` | `app/about/page.tsx` | Company About Us page |
| `/contact` | `app/contact/page.tsx` | Contact & Concierge inquiry page |
| `/careers` | `app/careers/page.tsx` | Careers & Openings page |
| `/press` | `app/press/page.tsx` | Press & Media Kit page |
| `/partners` | `app/partners/page.tsx` | Hotel & Travel Partner page |
| `/privacy` | `app/privacy/page.tsx` | Privacy Policy legal page |
| `/terms` | `app/terms/page.tsx` | Terms of Service legal page |
| `/cookies` | `app/cookies/page.tsx` | Cookie Policy legal page |

---

## 5. Modals & Interactive Overlays (`components/modals/`)

1. **`AuthModal.tsx`**: Sign In & Register tabs powered by Zustand `useAuthStore` with mock JWT tokens and user profile drawer.
2. **`BookingModal.tsx`**: Guest booking form, room type choices, price calculations with taxes, SSL security badge, and Razorpay checkout simulation with Sonner toasts.
3. **`DestinationDetailModal.tsx`**: High-res photo gallery carousel, climate stats, duration guide, and highlight checklist.
4. **`ExperienceDetailModal.tsx`**: Included perks, safety highlights, difficulty rating, and instant booking trigger.
5. **`ResortDetailModal.tsx`**: Room types (*Deluxe Suite*, *Overwater Villa*, *Penthouse*), amenity breakdown, live check-in date filters, and reservation trigger.
6. **`CultureDetailModal.tsx`**: Step-by-step itinerary timeline, host credentials, group limit badges, and tour booking trigger.
7. **`StoryDetailModal.tsx`**: Story travelogue reader, live like counter toggle, and comment discussion thread.
8. **`CreateStoryModal.tsx`**: Publish new traveler stories with location tagging and image uploads.
9. **`GlobalSearchModal.tsx`**: Cross-catalog instant search with pre-filled query auto-transfer from the Hero search bar.

---

## 6. Custom UI System (`components/ui/`)

- **`DatePicker.tsx`**: Modern glassmorphic popover calendar powered by `date-fns`. Displays formatted dates (*Jul 28, 2026*) with a single gold Lucide `Calendar` icon and smooth Framer Motion popover animations.
- **`SelectDropdown.tsx`**: Custom glassmorphic select dropdown replacing raw HTML `<select>` elements with smooth motion menus, Lucide icons (`Users`, `DollarSign`, `Compass`), and active checkmark indicators.

---

## 7. Global State & API Layer (`store/` & `lib/api/`)

- **`store/useAuthStore.ts`**: Zustand store managing authentication state (`user`, `isAuthenticated`, `token`, `login`, `logout`, `openAuthModal`).
- **`store/useBookingStore.ts`**: Zustand store managing reservation parameters (`bookingDetails`, `openBookingModal`, `closeBookingModal`).
- **`lib/api/types.ts`**: TypeScript DTO interfaces matching planned Spring Boot backend endpoints (`UserProfile`, `AuthResponse`, `BookingDetails`, `BookingRequest`, `RazorpayOrder`, `PaymentVerificationRequest`).

---

## 8. Summary of Major Work Completed

### Phase 1 — Vite → Next.js 15 Migration
- Converted Figma Make SPA to Next.js 15 App Router.
- Setup TypeScript, Tailwind CSS v4, PostCSS, and `@/*` path aliases.

### Phase 2 — Dedicated Pages & Global Shell
- Added primary navbar routes (`/destinations`, `/experiences`, `/resorts`, `/culture`, `/community`).
- Created `SiteShell`, `PageHero`, `constants/navigation.ts`.
- Added company routes (`/about`, `/contact`, `/careers`, `/press`, `/partners`) and legal routes (`/privacy`, `/terms`, `/cookies`).

### Phase 3 — Modals & Interactive Overlays
- Created 9 comprehensive detail, booking, search, story, and auth modals mounted globally in `SiteShell`.
- Wired all 6 homepage sections (`HeroSection`, `DestinationsSection`, `ExperiencesSection`, `LuxuryResorts`, `CultureSection`, `CommunitySection`) so every card and button opens the appropriate modal.

### Phase 4 — Custom UI & Direct Navigation
- Built custom `DatePicker` (`date-fns`) and `SelectDropdown` UI components.
- Configured Hero search bar to perform direct URL parameter navigation (`/destinations?search=...&category=...`) without pop-up modals.
- Fixed duplicate calendar SVG indicators on date pickers.
- Wrapped `DestinationsPage` in React `Suspense` for Next.js 15 `useSearchParams()` static build compatibility.

---

## 9. Conventions & Rules

1. **Preserve the Luxury Aesthetic**: Use HSL tailored colors (`#0d3b66`, `#2a9d8f`, `#f4a261`, `#e76f51`), smooth glassmorphism, and Framer Motion transitions.
2. **Data Lives in `data/`**: Keep catalog content modular and typed.
3. **Thin Route Files**: `app/*/page.tsx` exports metadata and imports client page components wrapped in `Suspense`.
4. **Imports**: Use `@/` path alias.
5. **No Broken Links**: Maintain `constants/navigation.ts` as the single source of truth for navigation paths.
