# MyBookmarks — Architecture

## Overview

MyBookmarks is a frontend-only SPA. All state lives in a single Zustand store hydrated from localStorage on startup. Domain logic is kept in pure service functions so a future REST API can replace the storage layer without touching UI components.

```
UI components ──► Zustand stores ──► domain services ──► persistence layer ──► localStorage
                     │                    │
                     │                    └── Zod schemas (validation)
                     └── toast/UI state
```

## Directory Layout

```
src/
  app/            router.tsx, GlobalOverlays.tsx (modals, palette, toasts)
  components/
    layout/       Sidebar, Header, AppLayout
    common/       Modal, ConfirmDialog, Toaster, EmptyState, CommandPalette
    bookmarks/    BookmarkCard, BookmarkGrid, BookmarkModal, BookmarkToolbar
    categories/   CategoryCard, CategoryModal, DeleteCategoryDialog
  features/       page components per route (dashboard, bookmarks, favorites,
                  recent, categories, settings)
  hooks/          useTheme
  services/
    storage/      storage.ts (keys, load/save, backup), schemas.ts (Zod)
    persistence.ts load/persist orchestration + seed fallback
    bookmarkService.ts, categoryService.ts, searchService.ts, importExportService.ts
  data/           seedCategories.ts, seedBookmarks.ts
  store/          dataStore.ts (domain state), uiStore.ts (UI + toasts)
  types/          shared TypeScript models
  utils/          helpers (ids, urls, dates, favicon)
  constants/      icons.ts (icon & color registries, Uncategorized id)
  test/           Vitest setup + specs
e2e/              Playwright specs
```

## Data Models

Defined in `src/types/index.ts` and enforced at runtime by `src/services/storage/schemas.ts` (Zod):

- `Bookmark` — id, title, url, description?, categoryId, tags[], iconUrl?, isFavorite, createdAt, updatedAt, lastVisitedAt?
- `Category` — id, name, description?, icon, color, createdAt, updatedAt
- `ApplicationSettings` — theme (dark/light/system), defaultView, density, showDescriptions
- `AppBackup` — versioned export envelope { version, exportedAt, bookmarks, categories, settings }

IDs are `crypto.randomUUID()`-based with a fallback; timestamps are ISO 8601.

## State Management

Two Zustand stores:

- `useDataStore` — bookmarks, categories, settings. Every mutation calls a domain service, updates state, then `persistState()`.
- `useUIStore` — sidebar collapse, mobile drawer, search palette, modal targets, delete targets.
- `useToastStore` — transient notifications.

## Storage Design

Keys (see `STORAGE_KEYS`):

| Key | Content |
|---|---|
| `mybookmarks_bookmarks` | JSON array of bookmarks |
| `mybookmarks_categories` | JSON array of categories |
| `mybookmarks_settings` | JSON settings object |
| `mybookmarks_schema_version` | integer schema version |
| `mybookmarks_backup` | last-good full snapshot |
| `mybookmarks_*__prev` | per-key previous value (recovery) |

`loadPersistedState()` recovery order:

1. Primary keys — each validated with Zod.
2. Backup snapshot — validated against `backupSchema`.
3. Partial valid pieces merged over a fresh seed.
4. Seed data (first run or unrecoverable corruption).

`normalizeState()` guarantees invariants: an `Uncategorized` category always exists and every bookmark's `categoryId` resolves.

`persistState()` writes all keys plus a fresh backup snapshot and handles quota failures by reporting an error toast.

## Seed Data

`src/data/seed*.ts` builds records programmatically with stable IDs (`bm-<slug>-<n>`, `cat-*`). Seeds are written only when storage is empty — refreshes never restore deleted records because the store only loads what's persisted.

## Import/Export Flow

1. **Export** serializes `{version, exportedAt, bookmarks, categories, settings}` to a downloaded JSON file.
2. **Import** reads the file → `JSON.parse` → `backupSchema` validation (loose URL check so bad entries are skipped per-item, not fatal) → `planImport()` computes duplicates (normalized URL + categoryId for bookmarks; case-insensitive name for categories) → preview modal shows counts → user picks *skip* or *overwrite* → `applyImport()` merges (imported categories first so references resolve; orphan `categoryId`s remap to Uncategorized) → persist.

## Future API Integration

The UI never touches `localStorage` directly — only `services/persistence.ts` does. To add a backend:

1. Implement `loadPersistedState`/`persistState` equivalents against REST endpoints (or add an `ApiClient` behind the same signatures).
2. Keep domain services (`bookmarkService`, `categoryService`, `searchService`) unchanged — they operate on plain data.
3. The Zod schemas already define the wire format; `AppBackup` doubles as an API DTO.
