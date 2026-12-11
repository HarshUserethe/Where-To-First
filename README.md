# Where To First

A location explorer for Vrindavan and nearby areas. Browse nearby places, see opening hours and distances from your location, and manage the location dataset.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Plain CSS (existing styles preserved)
- lucide-react icons
- MongoDB Atlas
- Mongoose
- Zod

## Getting Started

### Prerequisites

- Node.js 20.9 or newer (22+ recommended)
- npm
- A MongoDB Atlas account and cluster

### Install

```bash
npm install
```

### Environment Setup

Copy the example environment file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Fill in `MONGODB_URI` in `.env.local`. Never commit `.env.local`; it is already excluded by `.gitignore`.

### MongoDB Atlas Setup

1. Create a free cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user under **Database Access**.
3. Add your current IP address under **Network Access**. For deployed environments, add the deployment provider's outbound IPs.
4. Open the cluster and choose **Connect** > **Drivers**.
5. Copy the connection string and replace `<password>` with the database user's password. Add a database name before the query string, for example:

   ```text
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/where-to-first?retryWrites=true&w=majority
   ```

6. URL-encode special characters in the password before placing it in the URI.
7. Set the value in `.env.local`:

   ```dotenv
   MONGODB_URI=mongodb+srv://...
   ```

`AUTH_SECRET` and `NEXTAUTH_URL` are reserved for the authentication phase and are not used by the current build. When authentication is implemented, generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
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
| `/api/health` | Application and MongoDB connectivity health check |

Unknown URLs render the shared not-found page.

## Health Check

The health endpoint is available at:

```text
GET /api/health
```

A healthy response returns HTTP `200`:

```json
{
  "ok": true,
  "data": {
    "status": "ok",
    "database": "connected",
    "checkedAt": "2026-01-01T00:00:00.000Z"
  }
}
```

If MongoDB is unavailable, the endpoint returns HTTP `503` with `status: "degraded"` and `database: "disconnected"`. It never returns connection strings, credentials, hostnames, or driver errors.

Example:

```bash
curl http://localhost:3000/api/health
```

## Project Structure

```text
src/
├─ app/
│  ├─ (dashboard)/
│  │  ├─ layout.tsx           # Dashboard app shell
│  │  ├─ loading.tsx          # Shared route loading state
│  │  ├─ error.tsx            # Shared route error state
│  │  ├─ page.tsx             # "/" route
│  │  └─ manage/
│  │     └─ page.tsx          # "/manage" route
│  ├─ api/
│  │  └─ health/
│  │     └─ route.ts          # GET /api/health
│  ├─ layout.tsx              # Root layout, metadata, global styles
│  ├─ not-found.tsx           # Shared 404 page
│  └─ globals.css             # Global styles and layout shell
├─ components/
│  ├─ layout/
│  │  ├─ AppShell.tsx         # Container + header composition
│  │  └─ SiteHeader.tsx       # Client header with route links
│  └─ shared/
│     ├─ ErrorState.tsx       # Reusable error state
│     ├─ LoadingState.tsx     # Reusable loading state
│     └─ states.css
├─ features/
│  ├─ location/
│  │  └─ lib/
│  │     └─ distance.ts       # Haversine distance calculation
│  └─ places/
│     ├─ components/
│     │  ├─ Dashboard.tsx     # Location management view
│     │  ├─ Dashboard.css
│     │  ├─ LocationsList.tsx # Nearby locations view
│     │  └─ LocationsList.css
│     └─ lib/
│        └─ opening-hours.ts  # Opening-hours check
├─ lib/
│  ├─ api/
│  │  ├─ handle-route-error.ts
│  │  └─ response.ts
│  ├─ db/
│  │  └─ mongoose.ts          # Cached MongoDB connection
│  ├─ errors/
│  │  └─ app-error.ts
│  ├─ validations/
│  │  └─ common.ts            # Zod helpers and ObjectId validation
│  ├─ env.ts                  # Validated server environment
│  └─ logger.ts               # Server-side logging
├─ services/
│  └─ health.service.ts
├─ types/
│  ├─ api.ts
│  └─ location.ts
└─ data/
   └─ locations.json          # Active location dataset
```

The `features/`, `models/`, and `hooks/` areas will grow as authentication, trips, places, and budget features are implemented. Empty placeholder folders are intentionally not created.

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string. Server-only. |
| `AUTH_SECRET` | No (reserved) | Authentication secret for the future auth phase. Server-only. |
| `NEXTAUTH_URL` | No (reserved) | Application URL for the future auth phase. |

Rules:

- Never commit `.env.local`.
- Never expose server secrets through `NEXT_PUBLIC_` variables.
- Add only browser-safe values with the `NEXT_PUBLIC_` prefix.
- Required environment variables are validated on first server use with a meaningful error.

## Data

Location records currently live in `src/data/locations.json`. The `/manage` page edits the dataset in memory and can export the current list as `locations.json`. Edits are not persisted to a server. MongoDB integration is prepared at the connection layer; place, trip, and user models are intentionally not implemented yet.

## Architecture Notes

- Server Components are the default. Client Components are used only for interactive views and the header.
- The App Router owns routing and composition; feature code lives under `src/features`.
- Database and environment configuration are server-only.
- The Mongoose connection is cached globally to reuse connections and survive development hot reloads.
- API routes return consistent `{ ok, data }` or `{ ok, error }` responses.
- Errors are centralized and mapped to safe public messages.

## Production

```bash
npm run build
npm run start
```

Set `MONGODB_URI` in the production environment before starting the server.
