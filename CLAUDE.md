# Temple Verse — Claude Code Guide

> **IMPORTANT:** Always read this file before making any change to the codebase.

## Project Overview

**Temple Verse** is a Next.js 16 web app for discovering sacred temples of India. Users can search and filter temples by state, district, popularity, timing, and star rating.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui (located in `components/ui/`)
- **Icons:** lucide-react
- **React:** 19

## Project Structure

```
app/
  page.tsx          # Root page — composes all components
  layout.tsx        # App layout
  globals.css       # Global styles

components/
  SearchBar.tsx     # Search input in the header
  FilterPanel.tsx   # Filter bar (state, district, popularity, timing, rating)
  TempleGrid.tsx    # Grid of TempleCard components
  TempleCard.tsx    # Individual temple card
  TempleDetail.tsx  # Modal dialog for temple details
  ui/               # shadcn/ui primitives (badge, card, dialog, input, select, slider)

data/
  temples.ts        # Static array of Temple objects (source of truth)

hooks/
  useTempleFilter.ts  # All filtering logic; exports FilterState type

lib/
  types.ts          # Temple interface
  constants.ts      # popularityConfig (badge color map)
  utils.ts          # cn() utility
```

## Data Model

```ts
interface Temple {
  id: string
  name: string
  location: string
  state: string
  district: string
  openingTimings: string
  googleMapsLink: string
  rating: number          // 1–5
  popularity: "High" | "Medium" | "Low"
}
```

Temple data lives entirely in `data/temples.ts` — there is no backend or API.

## Filtering Logic

All filtering is in `hooks/useTempleFilter.ts`:
- `search` — matches name, location, state, district (case-insensitive)
- `state` — exact match; changing state resets district
- `district` — exact match; only shown for temples in selected state
- `minRating` — temple.rating >= minRating
- `popularity` — exact match ("High" | "Medium" | "Low")
- `timing` — "All Day" matches timings containing "24"; "Morning" excludes those

## Conventions

- All components use `"use client"` directive.
- Component props are typed via inline interfaces in each file.
- Tailwind classes follow an orange/amber/stone color palette (no blue/purple tones).
- Avoid adding new dependencies unless absolutely necessary.
- Do not create new files for one-off utilities — add to existing `lib/` files.
- Keep data additions/changes in `data/temples.ts` only.

## Dev Commands

```bash
npm run dev     # Start dev server
npm run build   # Production build
npm run start   # Start production server
```
