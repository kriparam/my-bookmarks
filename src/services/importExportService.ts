import type { AppBackup, ApplicationSettings, Bookmark, Category } from "../types";
import { DEFAULT_SETTINGS } from "../types";
import { backupSchema } from "./storage/schemas";
import { normalizeUrl } from "../utils/helpers";

export const BACKUP_VERSION = 1;

export function buildBackup(
  bookmarks: Bookmark[],
  categories: Category[],
  settings: ApplicationSettings
): AppBackup {
  return {
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    bookmarks,
    categories,
    settings,
  };
}

export function backupToJson(backup: AppBackup): string {
  return JSON.stringify(backup, null, 2);
}

export function downloadJson(filename: string, content: string): void {
  const blob = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export type ImportValidation =
  | { ok: true; backup: AppBackup }
  | { ok: false; error: string };

/** Parses and validates a JSON backup file's raw text. */
export function parseImportText(text: string): ImportValidation {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: "The file is not valid JSON." };
  }
  const parsed = backupSchema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return {
      ok: false,
      error: `Invalid backup format${first ? `: ${first.path.join(".")} — ${first.message}` : "."}`,
    };
  }
  return { ok: true, backup: parsed.data as AppBackup };
}

export interface ImportPlan {
  totalBookmarks: number;
  totalCategories: number;
  duplicateBookmarks: number;
  duplicateCategories: number;
  invalidUrlsSkipped: number;
  /** Bookmarks to insert after applying the chosen duplicate mode. */
  bookmarksToAdd: Bookmark[];
  bookmarksToUpdate: Bookmark[];
  categoriesToAdd: Category[];
  settings?: ApplicationSettings;
}

export type DuplicateMode = "skip" | "overwrite";

/**
 * Computes what an import would do without mutating state.
 * Duplicates are detected by normalized URL within the same category for
 * bookmarks and by case-insensitive name for categories.
 */
export function planImport(
  backup: AppBackup,
  existingBookmarks: Bookmark[],
  existingCategories: Category[],
  mode: DuplicateMode = "skip"
): ImportPlan {
  const urlKey = (b: { url: string; categoryId: string }) =>
    `${normalizeUrl(b.url)}::${b.categoryId}`;
  const existingBmKeys = new Set(existingBookmarks.map(urlKey));
  const existingCatNames = new Set(
    existingCategories.map((c) => c.name.trim().toLowerCase())
  );

  const validBookmarks: Bookmark[] = [];
  let invalidUrls = 0;
  const seenInFile = new Set<string>();

  for (const b of backup.bookmarks) {
    try {
      const u = new URL(b.url);
      if (u.protocol !== "http:" && u.protocol !== "https:") {
        invalidUrls++;
        continue;
      }
    } catch {
      invalidUrls++;
      continue;
    }
    const key = urlKey(b);
    if (seenInFile.has(key)) {
      invalidUrls++;
      continue;
    }
    seenInFile.add(key);
    validBookmarks.push(b);
  }

  const duplicateBookmarks = validBookmarks.filter((b) =>
    existingBmKeys.has(urlKey(b))
  ).length;

  const bookmarksToAdd: Bookmark[] = [];
  const bookmarksToUpdate: Bookmark[] = [];
  for (const b of validBookmarks) {
    const isDup = existingBmKeys.has(urlKey(b));
    if (isDup && mode === "skip") continue;
    if (isDup && mode === "overwrite") {
      bookmarksToUpdate.push(b);
      continue;
    }
    bookmarksToAdd.push(b);
  }

  const categoriesToAdd = backup.categories.filter(
    (c) => !existingCatNames.has(c.name.trim().toLowerCase())
  );
  const duplicateCategories = backup.categories.length - categoriesToAdd.length;

  return {
    totalBookmarks: validBookmarks.length,
    totalCategories: backup.categories.length,
    duplicateBookmarks,
    duplicateCategories,
    invalidUrlsSkipped: invalidUrls,
    bookmarksToAdd,
    bookmarksToUpdate,
    categoriesToAdd,
    settings: backup.settings ?? { ...DEFAULT_SETTINGS },
  };
}

export interface ImportResult {
  addedBookmarks: number;
  updatedBookmarks: number;
  addedCategories: number;
}

/**
 * Applies a previously computed plan. Categories are added first so imported
 * bookmarks keep their category references; any bookmark whose categoryId is
 * not present after the merge is remapped to Uncategorized by the caller's
 * normalize step — here we guarantee references by remapping to the first
 * available category if needed.
 */
export function applyImport(
  plan: ImportPlan,
  existingBookmarks: Bookmark[],
  existingCategories: Category[],
  uncategorizedId: string
): { bookmarks: Bookmark[]; categories: Category[]; result: ImportResult } {
  const categories = [...existingCategories, ...plan.categoriesToAdd];
  const categoryIds = new Set(categories.map((c) => c.id));
  const fallbackCategory = categoryIds.has(uncategorizedId)
    ? uncategorizedId
    : categories[0]?.id;

  const remappedAdd = plan.bookmarksToAdd.map((b) =>
    categoryIds.has(b.categoryId) ? b : { ...b, categoryId: fallbackCategory! }
  );
  const remappedUpdate = plan.bookmarksToUpdate.map((b) =>
    categoryIds.has(b.categoryId) ? b : { ...b, categoryId: fallbackCategory! }
  );

  const keyOf = (b: Bookmark) => `${normalizeUrl(b.url)}::${b.categoryId}`;
  const updateKeys = new Set(remappedUpdate.map(keyOf));
  const keptExisting = existingBookmarks.filter(
    (b) => !updateKeys.has(keyOf(b))
  );

  const bookmarks = [...keptExisting, ...remappedAdd, ...remappedUpdate].map(
    (b) => ({
      ...b,
      tags: Array.isArray(b.tags) ? b.tags : [],
      isFavorite: Boolean(b.isFavorite),
    })
  );

  return {
    bookmarks,
    categories,
    result: {
      addedBookmarks: remappedAdd.length,
      updatedBookmarks: remappedUpdate.length,
      addedCategories: plan.categoriesToAdd.length,
    },
  };
}
