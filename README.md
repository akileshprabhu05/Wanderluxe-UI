# ✈️ Wanderluxe — AI-Powered Luxury Travel Platform (UI)

> **Wanderluxe** is a state-of-the-art, ultra-luxury travel discovery and resort booking platform built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Zustand**. It offers AI-curated destination discovery, immersive cultural tour timelines, interactive traveler story publishing, custom glassmorphism UI controls, and a simulated Razorpay payment checkout workflow.

---

## 🌟 Key Features & Highlights

### 🏰 1. Luxury Resorts & Villas (`/resorts`)
- **Interactive Stays Catalog:** Real-time check-in/check-out date pickers, guest selectors, amenity breakdowns, and live availability badges.
- **Resort Details Modal (`ResortDetailModal.tsx`):** Photo gallery carousel, room choice cards (*Deluxe Suite*, *Overwater Villa*, *Penthouse*), and room-specific amenity lists.
- **Razorpay Checkout Simulation (`BookingModal.tsx`):** Guest information form, price calculation breakdown with taxes, SSL security badge, and instant Razorpay payment toast notifications.

### 📍 2. Destination Discovery & Pin Map (`/destinations`)
- **Curated Catalog:** Search by destination name, country, continent, or tag with real-time URL query parameter synchronization (`/destinations?search=...&category=...`).
- **Interactive Pin Map:** Stylized world map view with interactive pins displaying pricing, ratings, and preview popups on hover/click.
- **Destination Detail Modal (`DestinationDetailModal.tsx`):** High-res photo gallery, climate stats, duration guides, and highlight checklists.

### 🏔️ 3. Adventure Experiences (`/experiences`)
- **Adventures Catalog:** Filter by category (*Beach*, *Mountain*, *Safari*, *Cultural*, *Luxury*) and difficulty rating (*Easy*, *Moderate*, *Challenging*, *Expert*).
- **Experience Detail Modal (`ExperienceDetailModal.tsx`):** Included perks, safety highlights, and instant booking triggers.

### 🏛️ 4. Cultural Immersions (`/culture`)
- **Living History & Host Bios:** Detailed itinerary timelines, local guide credentials, and group size limit indicators.
- **Culture Detail Modal (`CultureDetailModal.tsx`):** Step-by-step itinerary view and tour reservation modal.

### 📸 5. Traveler Community & Story Publishing (`/community`)
- **Travel Stories Feed:** Like counter toggles, live comment discussion threads, and traveler badges.
- **Story Detail Modal (`StoryDetailModal.tsx`):** Read full travelogues and submit comments in real time.
- **Create Story Modal (`CreateStoryModal.tsx`):** Publish new travel stories with location tagging and image uploads.

### 🔍 6. Global Search & Authentication
- **Global Search Modal (`GlobalSearchModal.tsx`):** Cross-catalog search filtering across destinations, resorts, and adventures with pre-filled search query auto-transfer.
- **Authentication Modal (`AuthModal.tsx`):** Sign In / Register tabs powered by Zustand auth state management with mock JWT token generation.
- **Custom Glassmorphism Controls (`components/ui`):** Modern popover `DatePicker` (`date-fns`) and animated `SelectDropdown`.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15.1 (App Router) |
| **Language** | TypeScript 5 (Strict Mode) |
| **Styling** | Vanilla CSS + Tailwind CSS v4 |
| **Animations** | `motion/react` (Framer Motion) |
| **Icons** | `lucide-react` |
| **State Management** | `zustand` (`useAuthStore`, `useBookingStore`) |
| **Date Utilities** | `date-fns` |
| **Toasts** | `sonner` |
| **Backend DTO Contracts** | TypeScript interfaces matching Spring Boot DTOs (`lib/api/types.ts`) |

---

## ⚡ Quick Start

### 1. Installation
```bash
# Clone the repository
git clone https://github.com/your-username/Wanderluxe-UI.git

# Navigate into the project folder
cd Wanderluxe-UI

# Install dependencies
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Test
```bash
npm run build
npm run start
```

---

## 📂 Project Structure

```text
Wanderluxe-UI
├── app/                        # Next.js 15 App Router Routes (17 static routes)
│   ├── page.tsx                # Homepage (/)
│   ├── destinations/page.tsx   # Destinations Catalog (/destinations)
│   ├── experiences/page.tsx    # Experiences Catalog (/experiences)
│   ├── resorts/page.tsx        # Luxury Resorts (/resorts)
│   ├── culture/page.tsx        # Cultural Tours (/culture)
│   ├── community/page.tsx      # Community Stories (/community)
│   ├── about/page.tsx          # About Us (/about)
│   ├── contact/page.tsx        # Contact Us (/contact)
│   ├── careers/page.tsx        # Careers (/careers)
│   ├── press/page.tsx          # Press (/press)
│   ├── partners/page.tsx       # Partners (/partners)
│   ├── privacy/page.tsx        # Privacy Policy (/privacy)
│   ├── terms/page.tsx          # Terms of Service (/terms)
│   └── cookies/page.tsx        # Cookie Policy (/cookies)
│
├── components/                 # React UI Components
│   ├── figma/                  # Image error fallback wrapper (ImageWithFallback.tsx)
│   ├── home/                   # Main Homepage Composition (HomePage.tsx)
│   ├── layout/                 # Site Shell & Page Hero (SiteShell.tsx, PageHero.tsx)
│   ├── modals/                 # 9 Interactive Modals (Auth, Booking, Search, Story, Detail modals)
│   ├── pages/                  # Full View Page Components (DestinationsPage, ResortsPage...)
│   ├── sections/               # Reusable Landing Sections (HeroSection, NavigationBar...)
│   └── ui/                     # Custom UI Controls (DatePicker.tsx, SelectDropdown.tsx)
│
├── constants/                  # Single Source of Truth Navigation Links (navigation.ts)
├── data/                       # Typed Travel Data Modules (destinations, resorts, culture, community)
├── lib/api/                    # Spring Boot DTO Type Definitions (types.ts)
└── store/                      # Zustand Global Stores (useAuthStore.ts, useBookingStore.ts)
```

---

## 🔗 Planned Backend Stack Integration

The frontend architecture is engineered to integrate seamlessly with the following backend ecosystem:
- **Backend Framework:** Java Spring Boot (REST APIs)
- **Database:** PostgreSQL
- **Cache:** Redis
- **Authentication:** JWT (JSON Web Tokens)
- **Payment Gateway:** Razorpay API (`/api/payments/create-order`, `/api/payments/verify`)

All payload data contracts are already typed in [`lib/api/types.ts`](lib/api/types.ts).

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
