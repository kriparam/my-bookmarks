import type { Bookmark, BookmarkDraft } from "../types";
import { generateId, normalizeUrl } from "../utils/helpers";

export type BookmarkServiceResult =
  | { ok: true; bookmark: Bookmark }
  | { ok: false; error: string };

function now(): string {
  return new Date().toISOString();
}

/** Finds a bookmark with the same normalized URL in the same category. */
export function findDuplicate(
  bookmarks: Bookmark[],
  url: string,
  categoryId: string,
  excludeId?: string
): Bookmark | undefined {
  const target = normalizeUrl(url);
  return bookmarks.find(
    (b) =>
      b.id !== excludeId &&
      b.categoryId === categoryId &&
      normalizeUrl(b.url) === target
  );
}

export function findDuplicateByUrl(
  bookmarks: Bookmark[],
  url: string,
  excludeId?: string
): Bookmark | undefined {
  const target = normalizeUrl(url);
  return bookmarks.find((b) => b.id !== excludeId && normalizeUrl(b.url) === target);
}

export function createBookmark(
  draft: BookmarkDraft,
  existing: Bookmark[]
): BookmarkServiceResult {
  const dup = findDuplicate(existing, draft.url, draft.categoryId);
  if (dup) {
    return {
      ok: false,
      error: `A bookmark with this URL already exists in this category ("${dup.title}").`,
    };
  }
  const ts = now();
  return {
    ok: true,
    bookmark: {
      id: generateId("bm"),
      title: draft.title.trim(),
      url: draft.url.trim(),
      description: draft.description?.trim() || undefined,
      categoryId: draft.categoryId,
      tags: draft.tags,
      iconUrl: draft.iconUrl?.trim() || undefined,
      isFavorite: draft.isFavorite,
      createdAt: ts,
      updatedAt: ts,
    },
  };
}

export function updateBookmark(
  id: string,
  draft: BookmarkDraft,
  existing: Bookmark[]
): BookmarkServiceResult {
  const current = existing.find((b) => b.id === id);
  if (!current) return { ok: false, error: "Bookmark not found." };
  const dup = findDuplicate(existing, draft.url, draft.categoryId, id);
  if (dup) {
    return {
      ok: false,
      error: `A bookmark with this URL already exists in this category ("${dup.title}").`,
    };
  }
  return {
    ok: true,
    bookmark: {
      ...current,
      title: draft.title.trim(),
      url: draft.url.trim(),
      description: draft.description?.trim() || undefined,
      categoryId: draft.categoryId,
      tags: draft.tags,
      iconUrl: draft.iconUrl?.trim() || undefined,
      isFavorite: draft.isFavorite,
      updatedAt: now(),
    },
  };
}

export function toggleFavorite(bookmark: Bookmark): Bookmark {
  return { ...bookmark, isFavorite: !bookmark.isFavorite, updatedAt: now() };
}

export function markVisited(bookmark: Bookmark): Bookmark {
  return { ...bookmark, lastVisitedAt: now() };
}

export function duplicateBookmark(bookmark: Bookmark, existing: Bookmark[]): Bookmark {
  const ts = now();
  let title = `${bookmark.title} (copy)`;
  let suffix = 2;
  const titles = new Set(existing.map((b) => b.title.toLowerCase()));
  while (titles.has(title.toLowerCase())) {
    title = `${bookmark.title} (copy ${suffix++})`;
  }
  return {
    ...bookmark,
    id: generateId("bm"),
    title,
    isFavorite: false,
    createdAt: ts,
    updatedAt: ts,
    lastVisitedAt: undefined,
  };
}
