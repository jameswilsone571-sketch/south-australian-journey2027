# The South Australian Journey — Boutique Luxury Tourism Website

A complete, responsive Next.js website for a proposed five-day boutique touring experience in South Australia.

> **Important:** "The South Australian Journey" is a **provisional demonstration brand**, not the client's confirmed registered business name. Private project contact details are deliberately excluded from all public pages and metadata.

## What is included

- **Original brand identity** — custom emblem (Eyre Peninsula coastline, rising sun, winding journey road and landscape contours), wordmark, 7 logo variations (`public/logo/`), favicon, colour palette, typography and a brand showcase on `/our-story`.
- **9 complete pages** — Home, Our Story, The Journey, Five-Day Itinerary, Destinations, Experiences, Gallery, FAQ and Contact/Enquire.
- **4 working cinematic video montages** (`public/video/`) with poster images, muted autoplay, playsInline, pause/play control and `prefers-reduced-motion` fallback.
- **65 curated destination photographs** (`public/images/`) representing the actual itinerary locations.
- **Interactive illustrative route map** with day highlighting and clickable destination panels.
- **Interactive destination filters, experience galleries, lightbox and video player**.
- **Accessible enquiry form** with validation and honest frontend-only demonstration confirmation (no backend, no data stored/transmitted).
- **SEO metadata** targeting Australian regional tourism searches, without invented reviews, ratings or business credentials.

## Technology

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Lucide icons · self-hosted Playfair Display, Lato and Inter fonts.

## Run locally

```bash
npm install
npm run dev
# or production:
npm run build && npm run start
```

## Easy client updates before launch

| Item | Where to change |
|---|---|
| Confirmed business name, tagline, public contact details | `src/data/site.ts` → `BRAND` |
| Itinerary stops, descriptions, breaks, accommodation | `src/data/site.ts` → `ITINERARY` |
| Destinations & map coordinates | `src/data/site.ts` → `DESTINATIONS`, `ROUTE_POINTS` |
| FAQ answers | `src/data/site.ts` → `FAQS` |
| Photography | Replace files in `public/images/` (keep filenames) |
| Background videos | Replace files in `public/video/` (keep `.mp4` and `-poster.jpg` names) |
| Logo variations | `public/logo/` and `src/components/BrandLogo.tsx` |
| Owner portrait & biography | `/our-story` page (`src/app/our-story/page.tsx`) |

Set `NEXT_PUBLIC_SITE_URL` to the live domain before production deployment so Open Graph image URLs resolve correctly.

## Connect the enquiry form

`src/components/EnquiryForm.tsx` currently validates and displays a demonstration confirmation. Connect a privacy-conscious form endpoint (e.g. server action + email provider) before launch, and add a privacy policy approved by the owner.

## Media provenance

See `public/IMAGE_CREDITS.md`. All imagery is representative pending Karen's original photographs or approved licensed stock; no private client information appears anywhere in the public site.
