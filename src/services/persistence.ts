import type { ApplicationSettings, Bookmark, Category } from "../types";
import { DEFAULT_SETTINGS } from "../types";
import { buildSeedBookmarks } from "../data/seedBookmarks";
import { buildSeedCategories } from "../data/seedCategories";
import { UNCATEGORIZED_ID } from "../constants/icons";
import {
  SCHEMA_VERSION,
  clearAllStorage,
  loadCollection,
  loadRawBackup,
  saveBackup,
  saveCollection,
  writeSchemaVersion,
  STORAGE_KEYS,
} from "./storage/storage";
import {
  backupSchema,
  bookmarksSchema,
  categoriesSchema,
  parseSettings,
} from "./storage/schemas";

export interface PersistedState {
  bookmarks: Bookmark[];
  categories: Category[];
  settings: ApplicationSettings;
  /** Where the data came from — useful for diagnostics and tests. */
  source: "storage" | "backup" | "seed";
}

/** Ensures data integrity invariants before handing state to the app. */
export function normalizeState(
  bookmarks: Bookmark[],
  categories: Category[],
  settings: ApplicationSettings
): PersistedState {
  const categoryIds = new Set(categories.map((c) => c.id));
  const hasUncategorized = categoryIds.has(UNCATEGORIZED_ID);
  const cats = hasUncategorized
    ? categories
    : [
        {
          id: UNCATEGORIZED_ID,
          name: "Uncategorized",
          description: "Bookmarks that do not belong to a specific category",
          icon: "folder",
          color: "slate",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        ...categories,
      ];
  const validIds = new Set(cats.map((c) => c.id));
  const bms = bookmarks.map((b) =>
    validIds.has(b.categoryId) ? b : { ...b, categoryId: UNCATEGORIZED_ID }
  );
  return { bookmarks: bms, categories: cats, settings, source: "storage" };
}

function seedState(): PersistedState {
  return {
    bookmarks: buildSeedBookmarks(),
    categories: buildSeedCategories(),
    settings: { ...DEFAULT_SETTINGS },
    source: "seed",
  };
}

/**
 * Loads persisted state. Order of recovery:
 *   1. Primary keys (validated with Zod)
 *   2. Backup snapshot key
 *   3. Fresh seed data (first run or unrecoverable corruption)
 * Never throws.
 */
export function loadPersistedState(): PersistedState {
  const bookmarks = loadCollection<Bookmark[]>(STORAGE_KEYS.bookmarks, bookmarksSchema);
  const categories = loadCollection<Category[]>(STORAGE_KEYS.categories, categoriesSchema);
  const settingsRaw = loadSettingsRaw();

  const allPresent =
    bookmarks.status === "ok" && categories.status === "ok" && settingsRaw !== null;

  if (allPresent) {
    return normalizeState(
      bookmarks.data!,
      categories.data!,
      parseSettings(settingsRaw)
    );
  }

  // Primary data missing or corrupt — try the backup snapshot.
  const backupRaw = loadRawBackup();
  if (backupRaw !== null) {
    const parsed = backupSchema.safeParse(backupRaw);
    if (parsed.success) {
      return normalizeState(
        parsed.data.bookmarks,
        parsed.data.categories,
        parsed.data.settings
      );
    }
  }

  // Mixed missing/corrupt without a usable backup: if the user clearly had
  // data before (some keys exist), still prefer whatever valid pieces exist.
  if (bookmarks.status === "ok" || categories.status === "ok") {
    const seed = seedState();
    return normalizeState(
      bookmarks.status === "ok" ? bookmarks.data! : seed.bookmarks,
      categories.status === "ok" ? categories.data! : seed.categories,
      settingsRaw ? parseSettings(settingsRaw) : seed.settings
    );
  }

  return seedState();
}

function loadSettingsRaw(): unknown | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.settings);
    if (raw === null) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/** Persists the full state and refreshes the backup snapshot. */
export function persistState(state: {
  bookmarks: Bookmark[];
  categories: Category[];
  settings: ApplicationSettings;
}): { ok: boolean; error?: string } {
  try {
    const snapshot = {
      version: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      bookmarks: state.bookmarks,
      categories: state.categories,
      settings: state.settings,
    };
    const okBookmarks = saveCollection(STORAGE_KEYS.bookmarks, state.bookmarks);
    const okCategories = saveCollection(STORAGE_KEYS.categories, state.categories);
    const okSettings = saveCollection(STORAGE_KEYS.settings, state.settings);
    saveBackup(snapshot);
    writeSchemaVersion(SCHEMA_VERSION);
    if (!okBookmarks || !okCategories || !okSettings) {
      return { ok: false, error: "Storage quota exceeded — changes may not persist." };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Persistence failed" };
  }
}

export function wipeStorage(): void {
  clearAllStorage();
}
