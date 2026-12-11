# Where To First

A location explorer for Vrindavan and nearby areas. Browse nearby places, see opening hours and distances from your location, and manage the location dataset.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Plain CSS (existing styles preserved)
- lucide-react icons

## Getting Started

### Prerequisites

- Node.js 20.9 or newer (22+ recommended)
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server (after build) |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

## Routes

| Route | Description |
| --- | --- |
| `/` | Nearby Locations, sorted by distance from your current location |
| `/manage` | Manage Locations, edit the in-memory dataset and export it as JSON |

Unknown URLs render the shared not-found page.

## Project Structure

```text
src/
├─ app/
│  ├─ layout.tsx           # Root layout, metadata, header, global styles
│  ├─ page.tsx             # "/" route
│  ├─ not-found.tsx        # Shared 404 page
│  ├─ globals.css          # Global styles and layout shell
│  └─ manage/
│     └─ page.tsx          # "/manage" route
├─ components/
│  ├─ SiteHeader.tsx       # Client header with route links
│  ├─ LocationsList.tsx    # Client view: geolocation, distances, filters
│  ├─ LocationsList.css
│  ├─ Dashboard.tsx        # Client view: location management
│  ├─ Dashboard.css
│  └─ FilterButtons.tsx    # Preserved placeholder component
├─ data/
│  ├─ locations.json       # Active location dataset
│  ├─ locations-data.json  # Preserved unused dataset
│  └─ locations1.json      # Preserved unused dataset
├─ types/
│  └─ location.ts          # Shared TypeScript types
└─ assets/
   └─ react.svg            # Preserved unused asset
```

## Data

Location records live in `src/data/locations.json`. The `/manage` page edits the dataset in memory and can export the current list as `locations.json`. Edits are not persisted to a server.

## Environment Variables

No environment variables are required.

If configuration is added later:

- Prefix browser-exposed variables with `NEXT_PUBLIC_`.
- Keep server-only secrets unprefixed.
- Do not commit `.env*` files; `.gitignore` already excludes them.

## Production

```bash
npm run build
npm run start
```

## Migration Notes

This project was migrated from React + Vite to the Next.js App Router while preserving the existing UI, styling, and behavior:

- Vite configuration and entry files were replaced by the App Router.
- Components were converted to TypeScript with explicit types.
- Browser-dependent views use Client Components; layouts and route wrappers stay server-rendered.
- The previous in-page tabs now map to real routes (`/` and `/manage`) so navigation and direct refreshes work.
