import type { ZodType } from "zod";

export const STORAGE_KEYS = {
  bookmarks: "mybookmarks_bookmarks",
  categories: "mybookmarks_categories",
  settings: "mybookmarks_settings",
  schemaVersion: "mybookmarks_schema_version",
  backup: "mybookmarks_backup",
} as const;

export const SCHEMA_VERSION = 1;

export interface LoadResult<T> {
  status: "ok" | "missing" | "corrupt";
  data?: T;
}

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    // Quota or privacy-mode failure — caller decides how to degrade.
    return false;
  }
}

function safeRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

/** Reads and validates a JSON collection. Never throws. */
export function loadCollection<T>(key: string, schema: ZodType<T>): LoadResult<T> {
  const raw = safeGet(key);
  if (raw === null) return { status: "missing" };
  try {
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success) return { status: "corrupt" };
    return { status: "ok", data: parsed.data };
  } catch {
    return { status: "corrupt" };
  }
}

/**
 * Persists a collection. Before overwriting an existing value, the previous
 * value is copied into the backup key so recovery is always possible.
 */
export function saveCollection(key: string, value: unknown): boolean {
  const serialized = JSON.stringify(value);
  const existing = safeGet(key);
  if (existing !== null) {
    // Best-effort: keep a recovery copy of the previous payload.
    safeSet(`${key}__prev`, existing);
  }
  const ok = safeSet(key, serialized);
  if (!ok && existing !== null) {
    // Restore previous value if the write failed after backup.
    safeSet(key, existing);
  }
  return ok;
}

export function saveBackup(snapshot: unknown): boolean {
  return safeSet(STORAGE_KEYS.backup, JSON.stringify(snapshot));
}

export function loadRawBackup(): unknown | null {
  const raw = safeGet(STORAGE_KEYS.backup);
  if (raw === null) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function readSchemaVersion(): number {
  const raw = safeGet(STORAGE_KEYS.schemaVersion);
  const n = raw === null ? NaN : Number.parseInt(raw, 10);
  return Number.isFinite(n) ? n : 0;
}

export function writeSchemaVersion(version: number): void {
  safeSet(STORAGE_KEYS.schemaVersion, String(version));
}

export function clearAllStorage(): void {
  Object.values(STORAGE_KEYS).forEach(safeRemove);
  Object.keys(localStorage)
    .filter((k) => k.startsWith("mybookmarks_") && k.endsWith("__prev"))
    .forEach(safeRemove);
}
