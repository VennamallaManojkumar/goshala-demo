# Goshala Hyderabad — Development Context

> **Purpose:** Single source of truth for every design decision, change, and current state of the project.
> **Rule:** Update this file every time a file is edited, added, or removed.

---

## Project Overview

| Property | Value |
|---|---|
| Name | Goshala Hyderabad (Demo) |
| Purpose | Help Hyderabad citizens discover and support nearby cow shelters |
| Type | Static demo — no backend, no real payments |
| Stack | Next.js 16 (App Router) · TypeScript · Tailwind CSS v3 |
| Data | 4 hardcoded goshalas in `data/goshalas.ts` |
| Images | Unsplash CDN (visually verified cow images only) |
| Maps | Google Maps Embed API (iframe, no API key needed) |

---

## Project Structure

```
Goshala/
├── app/
│   ├── globals.css                   # Base styles + heroFadeUp keyframe animations
│   ├── layout.tsx                    # Root layout — Navbar + Footer, Lora + Inter fonts
│   ├── page.tsx                      # Homepage (Hero → Why → Storytelling → Featured → CTA)
│   ├── not-found.tsx                 # 404 page
│   ├── goshalas/
│   │   └── [slug]/
│   │       └── page.tsx              # Dynamic goshala detail page (SSG)
│   └── map/
│       └── page.tsx                  # Interactive map view (client component)
├── components/
│   ├── Navbar.tsx                    # Sticky nav, mobile hamburger
│   ├── Footer.tsx                    # Footer with quick links + demo notice
│   ├── HeroSection.tsx               # Homepage full-screen hero
│   ├── WhySection.tsx                # 4-column "Why This Platform" feature blocks
│   ├── StorytellingSection.tsx       # Homepage storytelling bridge (new)
│   ├── FeaturedSection.tsx           # Goshala grid + search bar + area filter (client)
│   ├── GoshalaCard.tsx               # Individual goshala card component
│   └── CallToAction.tsx              # Homepage bottom CTA section
├── data/
│   └── goshalas.ts                   # Static data for all 4 goshalas (source of truth)
├── public/                           # Empty (all images via Unsplash CDN)
├── DEVELOPMENT.md                    # ← This file
├── next.config.ts                    # Allows images.unsplash.com remote patterns
├── tailwind.config.ts                # Custom earthy color palette
├── postcss.config.js
├── package.json
└── tsconfig.json
```

---

## Color Palette (tailwind.config.ts)

| Token | Hex | Usage |
|---|---|---|
| `cream` | `#FAF6EE` | Page background everywhere |
| `sage-50` | `#F0F5EE` | Section backgrounds, icon backgrounds |
| `sage-100` | `#DCE8D8` | Subtle borders |
| `sage-200` | `#A8C5A0` | Text on dark backgrounds |
| `sage-500` | `#4A7A3E` | Icon strokes |
| `sage-600` | `#3D6535` | Primary buttons, links |
| `sage-700` | `#2E4E26` | Button hover states |
| `earth-100` | `#F0E0C4` | Card borders |
| `earth-600` | `#5E4428` | — |
| `earth-700` | `#422E18` | Footer background |

**Fonts:** Lora (serif, headings) · Inter (sans-serif, body) — loaded via `next/font/google`

---

## Pages & Routes

| Route | Component | Type | Description |
|---|---|---|---|
| `/` | `app/page.tsx` | Static | Homepage |
| `/map` | `app/map/page.tsx` | Static (client) | Interactive map view |
| `/goshalas/sri-gokula-goshala` | `app/goshalas/[slug]/page.tsx` | SSG | Detail page |
| `/goshalas/shanti-gau-seva-trust` | `app/goshalas/[slug]/page.tsx` | SSG | Detail page |
| `/goshalas/kamadhenu-cow-shelter` | `app/goshalas/[slug]/page.tsx` | SSG | Detail page |
| `/goshalas/goseva-foundation` | `app/goshalas/[slug]/page.tsx` | SSG | Detail page |

---

## Goshala Data (`data/goshalas.ts`)

| ID | Name | Area | Slug |
|---|---|---|---|
| 1 | Sri Gokula Goshala | Gachibowli | `sri-gokula-goshala` |
| 2 | Shanti Gau Seva Trust | Kukatpally | `shanti-gau-seva-trust` |
| 3 | Kamadhenu Cow Shelter | Secunderabad | `kamadhenu-cow-shelter` |
| 4 | Goseva Foundation | LB Nagar | `goseva-foundation` |

**Data shape (`Goshala` interface):**
```ts
id, slug, name, area, shortDescription, fullDescription[],
needs[], visitingHours, phone, email,
image, bannerImage, mapEmbedUrl, mapDirectionsUrl
```

---

## Verified Image Registry

> All images visually confirmed by downloading and viewing thumbnails.
> **Rule: Never add an image ID without visual verification.**

| Photo ID | Subject | Used In |
|---|---|---|
| `photo-1570786968713-2f0282093730` | Brown cow grazing at Indian ancient ruins (wide) | Homepage hero |
| `photo-1570042225831-d98fa7577f1e` | Black & white dairy cow in green field | G1 card, G3 banner |
| `photo-1563506699141-fb26cec46dab` | White Indian cow inside a village shelter | G1 banner |
| `photo-1596522868827-678785f7cd45` | Gyr (Indian breed) cow portrait in shed | G2 card |
| `photo-1500595046743-cd271d694d30` | Multiple cows at golden-hour sunset | G2 banner, G3 card |
| `photo-1722372088330-37dc669808d6` | Close-up of young brown calf | G4 card |
| `photo-1678004840464-4aadcfd56927` | Warm-lit empty cow shelter / stable interior | G4 banner |

**Confirmed bad IDs (never reuse):**
- `photo-1516467508483-a7212febe31a` → shows a **pig**
- `photo-1559734840-f9509ee5677f` → shows a **family on a beach**
- `photo-1548248823-ce069b6d2c64` → 404 (does not exist)
- `photo-1585559604959-0c04e67f5e97` → 404
- `photo-1567222816695-f9e0b62fed8c` → 404
- `photo-1585771724684-38269d6639fd` → 404

---

## Feature Inventory

### Homepage (`app/page.tsx`)
- **HeroSection** — full-screen (`min-h-screen`), Unsplash cow image bg, dark overlay, headline "Support the Care They Deserve", two CTAs: "Find Goshalas Near You" (→ `#goshalas`) and "View on Map" (→ `/map`)
- **WhySection** — 4 feature blocks: Discover · Verified · Donation · Transparent; sage-50 background
- **FeaturedSection** (client component) — responsive 4-col grid of `GoshalaCard`s; includes live search bar (filters by name/area/description) + area dropdown filter (`All Areas | Gachibowli | Kukatpally | Secunderabad | LB Nagar`); client-side, no API calls
- **StorytellingSection** — cream bg, `max-w-3xl`, centered; eyebrow "Why Goshalas Matter" + heading "Ancient Care. Modern Need."; 3 prose paragraphs covering cultural significance of goshalas, the modern problem of urban cow abandonment, and how this platform helps; leaf SVG divider; 3-column highlights: 4 Goshalas Listed · Community Driven · Hyderabad Telangana; placed between WhySection and FeaturedSection
- **CallToAction** — earth-700 dark section, two buttons linking to goshalas list and map

### Goshala Detail Page (`app/goshalas/[slug]/page.tsx`) — Server Component (SSG)
**Section 1 — Cinematic Immersive Hero** (`min-h-screen`)
- Full viewport height, cow banner image
- Two-layer gradient overlay (bottom-heavy cinematic + radial vignette)
- Back link (top-left)
- Staggered fade-up animation (4 delay classes: 0 / 0.18s / 0.36s / 0.54s / 0.78s) defined in `globals.css` as `.hero-fade-up`, `.hero-fade-up-1` … `.hero-fade-up-4`
- Eyebrow: "Serving with Compassion in Hyderabad"
- Heading: `{goshala.name}` (dynamic, clamp 2.4rem → 4.5rem)
- Location pill: `{goshala.area} · Hyderabad`
- Emotional subheading (2 lines, universal)
- CTAs: "Support This Goshala" (→ `#content`) · "Explore Their Story" (→ `#story`)
- Scroll indicator (bouncing chevron, → `#story`)

**Section 2 — Storytelling Bridge** (`id="story"`, cream bg, `py-20`, `max-w-3xl`)
- "Their Story" eyebrow + "A Place of Care and Commitment" heading
- 3 emotional paragraphs using `{goshala.name}` dynamically
- Leaf SVG divider with sage-green horizontal rules
- 3-column highlight grid: Rescued Cows · Community Supported · Ongoing Care (SVG icons)

**Section 3 — Main Content Grid** (`id="content"`, 3-column layout)
- Left (2/3): About paragraphs (`fullDescription`) · Needs list (sage bg) · Google Maps embed + Get Directions button
- Right (1/3 sidebar): Visiting Hours · Contact Details (phone + email) · "Support This Goshala" CTA card (call + email buttons, no payment)

### Map View (`app/map/page.tsx`) — Client Component
- Left sidebar: 4 clickable goshala cards (with thumbnail); active card highlights in `sage-600`
- Right: Google Maps iframe (`key={selectedId}` forces re-render on switch) + info card for selected goshala (image, name, area, description, visiting hours, View Details + Get Directions buttons)
- Bottom strip: 4 quick-select area pills

### Navbar (`components/Navbar.tsx`)
- Sticky, `z-50`, white bg
- Logo: cow emoji + "Goshala Hyderabad" in earth-600 serif
- Desktop: Home · Goshalas (`#goshalas`) · Map View · "Support a Goshala" button
- Mobile: hamburger with slide-down menu

### Footer (`components/Footer.tsx`)
- earth-700 background
- 3 columns: Brand description · Quick links · Demo notice
- Demo disclaimer prominently shown

---

## Animations (`app/globals.css`)

```css
@keyframes heroFadeUp {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
}
.hero-fade-up    { animation: heroFadeUp 0.9s ease-out forwards; }
.hero-fade-up-1  { opacity: 0; animation: heroFadeUp 0.9s ease-out 0.18s forwards; }
.hero-fade-up-2  { opacity: 0; animation: heroFadeUp 0.9s ease-out 0.36s forwards; }
.hero-fade-up-3  { opacity: 0; animation: heroFadeUp 0.9s ease-out 0.54s forwards; }
.hero-fade-up-4  { opacity: 0; animation: heroFadeUp 0.9s ease-out 0.78s forwards; }
```
Used only on the goshala detail page hero section.

---

## Change Log

### Session 1 — Initial Build
- Scaffolded complete Next.js 16 project manually (directory name "Goshala" had capitals, blocked create-next-app)
- Created all pages, components, data, and config files
- Set up custom Tailwind earthy palette (cream / sage / earth)
- Implemented homepage (Hero + Why + Featured + CTA)
- Implemented 4 static SSG goshala detail pages
- Implemented interactive map view page (iframe switching via React state)
- Implemented client-side search + area filter on homepage

### Session 2 — Image Audit & Fixes (Round 1)
- Discovered 3 original image IDs were 404 (`photo-1585559604959`, `photo-1567222816695`, `photo-1548248823`)
- Replaced with assumed cow images — but replacements were NOT visually verified

### Session 3 — Goshala Detail Hero Redesign
- Replaced basic banner (fixed height, flat overlay) with:
  - **Section 1:** Cinematic full-viewport hero with staggered fade-up animations, emotional subheading, two CTA buttons, scroll indicator
  - **Section 2:** Storytelling bridge section (prose + 3-column highlights)
- Added `heroFadeUp` keyframe animations to `globals.css`
- Main content grid unchanged, added `id="content"` anchor

### Session 6 — Image Performance & GitHub/Vercel Prep
- **Image format audit:** Confirmed all images use `next/image` — zero raw `<img>` tags in project code
- **All `fill` images have correct `sizes` props** (HeroSection: `100vw`, GoshalaCard: responsive breakpoints, map thumbnails: `56px`/`128px`, detail banner: `100vw`)
- **`next.config.ts` updated:**
  - Added `formats: ["image/avif", "image/webp"]` — browsers get AVIF (25-50% smaller than WebP) with WebP fallback; Next.js + Vercel handle conversion automatically
  - Added `minimumCacheTTL: 2592000` (30 days) — Unsplash URLs are permanent, so optimised images are cached at Vercel edge for 30 days
- **`.gitignore` created** — excludes `node_modules/`, `.next/`, `.vercel`, `.env*`, `.DS_Store`, `.claude/`, editor folders
- How WebP/AVIF works: `next/image` intercepts all image requests via `/_next/image?url=...`, fetches the source, converts to AVIF or WebP (based on browser Accept header), resizes, and serves from CDN cache. No extra work needed — it's automatic on Vercel.

### Session 5 — Homepage Storytelling Bridge
- Added `components/StorytellingSection.tsx` — homepage version of storytelling bridge
- Content focuses on the broader idea (what goshalas are, the urban cow abandonment problem, why this platform exists) — distinct from the detail page version which is about one specific shelter
- Placed between `<WhySection />` and `<FeaturedSection />` in `app/page.tsx`
- Same visual style as detail page bridge: cream bg, `max-w-3xl`, leaf SVG divider, 3-column highlights
- Highlights: 4 Goshalas Listed · Community Driven · Hyderabad Telangana
- Updated `DEVELOPMENT.md` structure and feature inventory

### Session 4 — Full Image Audit (Visual Verification)
- Downloaded all 4 active Unsplash images and viewed each:
  - `photo-1500595046743-cd271d694d30` ✅ cows
  - `photo-1516467508483-a7212febe31a` ❌ **pig** — removed
  - `photo-1559734840-f9509ee5677f` ❌ **family on beach** — removed
  - `photo-1570042225831-d98fa7577f1e` ✅ dairy cow
- Used Unsplash internal search API (`/napi/search/photos?query=cow+cattle+india`) to find real cow photo IDs
- Visually verified 10 candidates; selected 5 new verified cow images
- Replaced all 5 wrong slots (3× pig, 2× beach family) across `HeroSection.tsx` and `data/goshalas.ts`
- **All 7 current image IDs visually confirmed to show cows**

---

## How to Run

```bash
# Development
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm start
```

---

## Design Rules (Do Not Break)

1. **Earthy palette only** — no flashy gradients, no neon, no dark SaaS blues
2. **Serif headings** — all `h1`–`h6` use Lora via CSS rule in `globals.css`
3. **Cow images only** — visually verify every Unsplash ID before using; log it here
4. **No payment integration** — contact buttons use `tel:` and `mailto:` only
5. **Server components by default** — only use `"use client"` when React state/events are needed (currently: `FeaturedSection`, `Navbar`, `map/page.tsx`)
6. **Static data** — all goshala info lives in `data/goshalas.ts`; no backend calls
7. **Smooth scroll** — set via `scroll-behavior: smooth` in `globals.css`
