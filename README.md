# MyBookmarks

A personal bookmark management dashboard — a centralized, offline-first web app for organizing websites, developer tools, job portals, AI/ML resources, learning platforms, and other online services.

## Features

- **Dashboard** — summary stats, favorites quick-access, category cards, recently added
- **Bookmark CRUD** — add/edit/delete with modal forms, duplicate-URL detection, favorites, copy URL, duplicate, visit tracking
- **Category management** — create/edit/delete with custom icons & colors; safe deletion (move bookmarks to Uncategorized or delete them explicitly)
- **Search & filters** — instant case-insensitive search across titles, URLs, descriptions, categories, and tags; category/tag/favorites filters; 5 sort orders; `Ctrl+K` command palette
- **Persistence** — localStorage with Zod validation, schema versioning, automatic backups, and corruption recovery
- **Import/Export** — full JSON backup with schema validation, duplicate detection, preview, and skip/overwrite resolution
- **Settings** — dark/light/system theme, default view, card density, description visibility, clear-data with confirmation
- **Responsive** — collapsible desktop sidebar, mobile drawer, adaptive grids
- **Seed data** — 11 categories and ~100 platforms, inserted only on first run; user deletions are never restored

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Routing | React Router 7 |
| State | Zustand |
| Validation | Zod 4 |
| Persistence | localStorage |
| Tests | Vitest + React Testing Library + Playwright |

## Prerequisites

- Node.js 20+ and npm

## Getting Started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Type-check + production build (`dist/`) |
| `npm run preview` | Preview the production build |
| `npm test` | Run unit & component tests (Vitest) |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run lint` | Lint with oxlint |

## Usage

- **Add a bookmark**: click *Add Bookmark* (header or dashboard), fill the form. Only `http(s)` URLs are accepted.
- **Search**: type in the header search or press `Ctrl+K` for the command palette; `Esc` closes overlays.
- **Open a site**: click the external-link icon — opens in a new tab and records a visit.
- **Backup**: Settings → Export backup downloads a JSON file; Import backup validates, previews, and lets you choose how duplicates are handled.
- **Reset**: Settings → Clear all data restores the seed data.

## Project Structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) for details. Tests live in `src/test/` (unit/component) and `e2e/` (Playwright).

## Known Limitations

- Frontend-only: data lives in the browser's localStorage (per-browser, not synced).
- Favicons are fetched via Google's favicon service with a letter-avatar fallback.
- Very large libraries may hit localStorage quota (~5 MB); the app warns on persistence failures.
