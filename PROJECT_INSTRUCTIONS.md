# Wanderluxe — Project Instructions & Context

> **Purpose:** Feed this file into new AI sessions so the assistant understands the full application scope, architecture, design system, and work completed so far. Keep this file updated when major features or structure change.

---

## 1. Project Overview

**Wanderluxe** is a luxury tourism / travel platform web application. It presents curated destinations, premium experiences, luxury resorts, cultural immersions, and a traveler community — with an AI travel assistant UI.

| Field | Value |
|---|---|
| **Brand name** | Wanderluxe |
| **Domain concept** | Luxury travel discovery & booking (frontend demo) |
| **Original source** | Figma Make export (Vite + React single-page app) |
| **Current stack** | Next.js 15 App Router + TypeScript + Tailwind CSS v4 |
| **UI style** | Premium, cinematic, glassmorphism, gradient accents, motion animations |
| **Backend** | None — all data is static TypeScript modules; AI chat is mock UI only |

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15.5.x (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 via `@tailwindcss/postcss` |
| Animations | `motion/react` (Framer Motion successor) |
| Icons | `lucide-react` |
| Images | Unsplash + pravatar.cc via `<img>` + `ImageWithFallback` |
| State (local) | React `useState` / `useCallback` in client components |
| Package manager | npm |

### Key scripts

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Serve production build
```

### Config files

| File | Role |
|---|---|
| `next.config.ts` | Remote image patterns (unsplash, pravatar) |
| `tsconfig.json` | Path alias `@/*` → project root |
| `postcss.config.mjs` | Tailwind PostCSS plugin |
| `app/globals.css` | Imports `src/styles/index.css` |
| `src/styles/` | Fonts, Tailwind source, theme CSS variables |

---

## 3. Architecture

### High-level pattern

```
app/                    → Next.js routes (thin page wrappers + metadata)
components/
  home/                 → Homepage composition
  pages/                → Full dedicated route pages (rich UI)
  sections/             → Reusable landing-page sections
  layout/               → SiteShell, PageHero
  figma/                → ImageWithFallback utility
data/                   → Static typed content (destinations, experiences, etc.)
constants/              → Navigation links, shared config
src/styles/             → Global CSS, Tailwind v4, design tokens
```

### Client vs Server components

- **`app/**/page.tsx`** — Server components; export `metadata`; import client page views.
- **`components/**`** — Almost all are `"use client"` (motion, interactivity, hooks).
- **`SiteShell`** — Client wrapper providing navbar, footer, AI assistant modal state.

### Path alias

```ts
import X from "@/components/..."
import Y from "@/data/..."
```

---

## 4. Routes & Pages

| Route | File | Page component | Description |
|---|---|---|---|
| `/` | `app/page.tsx` | `HomePage` | Landing page with all sections |
| `/destinations` | `app/destinations/page.tsx` | `DestinationsPage` | Full destination catalog + detail modals |
| `/experiences` | `app/experiences/page.tsx` | `ExperiencesPage` | Adventure experiences catalog + detail modals |
| `/resorts` | `app/resorts/page.tsx` | `ResortsPage` | Luxury resorts with booking widget |
| `/culture` | `app/culture/page.tsx` | `CulturePage` | Cultural immersion experiences |
| `/community` | `app/community/page.tsx` | `CommunityPage` | Traveler stories & community stats |

Navigation is defined in `constants/navigation.ts` and used by `NavigationBar` and `PremiumFooter`.

---

## 5. Application Features (by area)

### 5.1 Global shell (`SiteShell`)

- Fixed **NavigationBar** with scroll-aware styling
- **PremiumFooter** with newsletter, links, social icons
- **AI Assistant** modal (mock chat — no real API)

### 5.2 NavigationBar

- Logo → `/`
- Links: Destinations, Experiences, Resorts, Culture, Community
- Active route highlighting via `usePathname()`
- Transparent on homepage hero; solid white on scroll / inner pages
- Mobile hamburger menu
- AI Assistant button, Search icon, User icon (Search/User are UI-only placeholders)

### 5.3 Homepage sections (`/`)

| Section | Component | Content |
|---|---|---|
| Hero | `HeroSection` | Full-screen hero, search bar, quick filters |
| Destinations preview | `DestinationsSection` | 6 destination cards; CTA → `/destinations` |
| Experiences preview | `ExperiencesSection` | 6 experience cards |
| Resorts preview | `LuxuryResorts` | Booking widget + 3 resort cards |
| Culture preview | `CultureSection` | 4 cultural experience cards |
| Community preview | `CommunitySection` | 4 story cards; CTA → `/community` |

### 5.4 Destinations page (`/destinations`) — **most feature-rich**

- Premium `PageHero` with stats
- **Search** by name, country, category, tags
- **Category pills** (All, Beach Escape, Mountain Retreat, etc.)
- **Advanced filters panel:** price range, min rating, continents, tags
- **Sort:** recommended, price, rating, name
- **Wishlist** (heart toggle, local state)
- **Destination detail modal:** gallery carousel, long description, highlights, travel info, enquiry form
- **Signature collections** cards with collection modal
- Data: **10 destinations** with rich fields (gallery, tags, continent, etc.)

### 5.5 Experiences page (`/experiences`) — **most feature-rich**

- Dark-themed premium layout
- **Search**, type filters, advanced filters (price, rating, difficulty)
- **Sort** options
- **Wishlist**
- **Experience detail modal:** gallery, includes, highlights, difficulty badge, booking CTA
- **Why Book With Us** section
- Data: **11 experiences** with full metadata

### 5.6 Resorts page (`/resorts`)

- Booking search widget (check-in, check-out, guests)
- Resort cards with availability badges, amenities, pricing
- Amenities showcase stats section
- Data: **3 resorts**

### 5.7 Culture page (`/culture`)

- Cultural experience cards (horizontal layout on desktop)
- Heritage pillars section (Authentic Connections, Living History, Community Impact)
- Data: **4 cultural experiences**

### 5.8 Community page (`/community`)

- Community stats (members, stories, countries, likes)
- Traveler story cards (avatar, image, likes, comments, caption)
- **Share Your Story** CTA section
- Data: **4 stories**

### 5.9 AI Assistant (mock)

- Modal overlay triggered from navbar
- Suggested prompts (Maldives, Italy trip, budget destinations)
- Mock responses — **not connected to any LLM API**
- Located in `components/sections/AIAssistant.tsx`

---

## 6. Data Layer (`data/`)

All content is static TypeScript. **No API, database, or CMS.**

### `data/destinations.ts`

```ts
type Destination = {
  id: string;
  name: string;
  country: string;
  continent: string;
  category: string;
  image: string;
  gallery: string[];
  rating: number;
  reviews: string;
  price: string;
  pricePerNight: number;
  description: string;
  longDescription: string;
  highlights: string[];
  bestTime: string;
  duration: string;
  climate: string;
  language: string;
  currency: string;
  tags: string[];
}
```

Also exports `destinationCategories`.

### `data/experiences.ts`

```ts
type Experience = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  icon: LucideIcon;
  price: string;
  priceValue: number;
  duration: string;
  rating: number;
  reviewCount: string;
  type: string;
  location: string;
  country: string;
  groupSize: string;
  difficulty: "Easy" | "Moderate" | "Challenging" | "Expert";
  includes: string[];
  highlights: string[];
  tags: string[];
  availability: string;
  featured?: boolean;
}
```

Also exports `experienceTypes`.

### Other data files

| File | Type | Count |
|---|---|---|
| `data/resorts.ts` | `Resort` | 3 items |
| `data/culture.ts` | `CulturalExperience` | 4 items |
| `data/community.ts` | `Story` | 4 items |
| `data/pageContent.ts` | `destinationHighlights` | 3 collection cards |

**Rule:** Add new travel content to `data/` files, not inline in components.

---

## 7. Design System

### Brand colors (CSS variables in `src/styles/theme.css`)

| Token | Hex | Usage |
|---|---|---|
| Ocean blue (primary) | `#0d3b66` | Nav accents, buttons, headings |
| Teal accent | `#2a9d8f` | Gradients, secondary accents |
| Sunset orange | `#f4a261` | Highlights, badges, eyebrow text |
| Warm accent | `#e76f51` | CTA gradients, hover states |
| Sand beige | `#f5f1ed` | Section backgrounds, inputs |
| Deep black | `#0a0a0a` | Text, dark sections |
| Muted gray | `#666666` | Secondary text |

### Gradients (used throughout)

- **Luxury:** `from-[#0d3b66] to-[#2a9d8f]`
- **Sunset:** `from-[#f4a261] to-[#e76f51]`

### Typography

- **Font:** Inter (Google Fonts) via `src/styles/fonts.css`
- Headings: medium weight, large responsive sizes (`text-4xl` → `text-7xl` on hero)

### UI patterns

- Rounded corners: `rounded-2xl`, `rounded-3xl`, `rounded-full`
- Cards: shadow-lg, hover lift (`whileHover={{ y: -8 }}`)
- Glassmorphism: `bg-white/10 backdrop-blur-xl border border-white/20`
- Image hover zoom: `scale-110` on hover
- Section spacing: `py-24 px-4`
- Max content width: `max-w-7xl mx-auto`

### Animations (`motion/react`)

- Page hero: slow Ken Burns zoom on background
- Scroll reveal: `whileInView` with `viewport={{ once: true }}`
- Staggered card entrance: `delay: index * 0.1`
- Nav: slide down on mount; underline on hover

---

## 8. Key Components Reference

| Component | Path | Role |
|---|---|---|
| `SiteShell` | `components/layout/SiteShell.tsx` | Page wrapper (nav + footer + AI) |
| `PageHero` | `components/layout/PageHero.tsx` | Reusable route hero with stats |
| `NavigationBar` | `components/sections/NavigationBar.tsx` | Fixed top navigation |
| `PremiumFooter` | `components/sections/PremiumFooter.tsx` | Site footer |
| `AIAssistant` | `components/sections/AIAssistant.tsx` | Mock AI chat modal |
| `ImageWithFallback` | `components/figma/ImageWithFallback.tsx` | `<img>` with error fallback |
| `HomePage` | `components/home/HomePage.tsx` | Homepage section composition |
| `DestinationsPage` | `components/pages/DestinationsPage.tsx` | Full destinations experience |
| `ExperiencesPage` | `components/pages/ExperiencesPage.tsx` | Full experiences experience |

---

## 9. Work Completed (Session History)

### Phase 1 — Vite → Next.js migration

- Converted Figma Make Vite + React SPA to **Next.js 15 App Router**
- Added TypeScript, Tailwind v4, PostCSS setup
- Organized folder structure (`app/`, `components/`, `data/`, `constants/`)
- Extracted hardcoded arrays into typed `data/` modules
- Created reusable section components from monolithic `App.tsx`
- Removed legacy Vite files (`vite.config.ts`, `index.html`, `src/main.tsx`, old `src/app/`)

### Phase 2 — Dedicated route pages

- Added 5 navbar routes with premium `PageHero` + full page content
- Created `SiteShell`, `PageHero`, `constants/navigation.ts`
- Wired navbar/footer links with Next.js `Link` + active states
- Added mobile navigation menu
- Added per-route `metadata` (SEO titles/descriptions)

### Phase 3 — Enriched catalog pages

- Expanded `destinations` and `experiences` data models (id, gallery, tags, long descriptions, etc.)
- Built advanced **DestinationsPage** (~1300 lines): search, filters, sort, wishlist, detail modal, enquiry form, collections
- Built advanced **ExperiencesPage** (~1100 lines): search, filters, sort, wishlist, detail modal, difficulty badges

### Phase 4 — Stability fixes

- Restored accidentally deleted `src/styles/` files (fonts, tailwind, theme, index)
- Fixed 500 errors caused by stale dev server + corrupted `.next` cache
- Verified all 6 routes build and return 200

---

## 10. Conventions & Rules for Contributors / AI

1. **Preserve the luxury UI** — match existing colors, gradients, spacing, and motion patterns.
2. **Data lives in `data/`** — never hardcode large arrays inside components.
3. **Thin route files** — `app/*/page.tsx` only imports page component + exports metadata.
4. **Client components** — add `"use client"` when using hooks, motion, or browser APIs.
5. **Use `@/` imports** — consistent with `tsconfig.json` paths.
6. **Images** — use `ImageWithFallback` for external URLs; add hostnames to `next.config.ts` if new domains.
7. **Navigation links** — update `constants/navigation.ts` (single source of truth).
8. **Do not delete** `src/styles/` — required by `app/globals.css`.
9. **Minimize scope** — focused diffs; match existing code style.
10. **No real backend yet** — forms, AI chat, booking, and search are UI-only unless explicitly requested.

---

## 11. Not Implemented (Future Work)

These are UI placeholders or obvious next steps:

- [ ] Real AI assistant (OpenAI / API integration)
- [ ] User authentication & profiles
- [ ] Real booking / payment flow
- [ ] Dedicated detail routes (e.g. `/destinations/[slug]`) — currently uses modals
- [ ] Search page (navbar search icon)
- [ ] CMS or database for content
- [ ] `next/image` optimization (currently uses `<img>` via `ImageWithFallback`)
- [ ] i18n / multi-language
- [ ] Dark mode toggle (CSS variables exist but no toggle)
- [ ] Company/Legal footer pages (About, Privacy, etc.)

---

## 12. Troubleshooting

### 500 / blank page after file deletion

```powershell
# Stop all node processes, clear cache, rebuild
Remove-Item -Recurse -Force .next
npm run build
npm run dev
```

### Port 3000 already in use

Another stale Next.js process may be running. Kill it or use the port shown in terminal (e.g. 3001).

### Missing styles

Ensure these files exist:

```
src/styles/index.css
src/styles/fonts.css
src/styles/tailwind.css
src/styles/theme.css
```

### Build passes but styles broken

Check `app/globals.css` contains:

```css
@import "../src/styles/index.css";
```

Check `src/styles/tailwind.css` `@source` scans project files:

```css
@source '../../**/*.{js,ts,jsx,tsx}';
```

---

## 13. Critical Files — Do Not Delete

```
app/layout.tsx
app/globals.css
app/page.tsx
src/styles/index.css
src/styles/tailwind.css
src/styles/theme.css
src/styles/fonts.css
constants/navigation.ts
components/layout/SiteShell.tsx
next.config.ts
tsconfig.json
postcss.config.mjs
package.json
```

---

## 14. How to Use This File in New AI Sessions

Paste or attach this file at the start of a new chat with a prompt like:

```
Read PROJECT_INSTRUCTIONS.md for full project context.
This is the Wanderluxe luxury travel platform (Next.js 15 + TypeScript + Tailwind).
Follow the conventions in section 10. Preserve the existing UI design system.
Task: [your request here]
```

For focused tasks, reference specific sections:

- **Adding a route** → Sections 3, 4, 10
- **Adding travel content** → Section 6
- **UI/styling changes** → Section 7
- **Debugging** → Section 12
- **Understanding what's built** → Sections 5, 9, 11

---

## 15. File Tree (current)

```
app/
  layout.tsx
  globals.css
  page.tsx
  destinations/page.tsx
  experiences/page.tsx
  resorts/page.tsx
  culture/page.tsx
  community/page.tsx

components/
  figma/ImageWithFallback.tsx
  home/HomePage.tsx
  layout/SiteShell.tsx
  layout/PageHero.tsx
  pages/DestinationsPage.tsx
  pages/ExperiencesPage.tsx
  pages/ResortsPage.tsx
  pages/CulturePage.tsx
  pages/CommunityPage.tsx
  sections/NavigationBar.tsx
  sections/PremiumFooter.tsx
  sections/HeroSection.tsx
  sections/DestinationsSection.tsx
  sections/ExperiencesSection.tsx
  sections/LuxuryResorts.tsx
  sections/CultureSection.tsx
  sections/CommunitySection.tsx
  sections/AIAssistant.tsx

constants/navigation.ts

data/
  destinations.ts
  experiences.ts
  resorts.ts
  culture.ts
  community.ts
  pageContent.ts

src/styles/
  index.css
  fonts.css
  tailwind.css
  theme.css
```

---

*Last updated: May 2026 — reflects Next.js 15 App Router migration, 6 routes, enriched catalog pages, and stability fixes.*
