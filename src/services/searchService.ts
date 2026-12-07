import type { Bookmark, Category } from "../types";
import { normalizeUrl } from "../utils/helpers";

export type SortKey =
  | "name-asc"
  | "name-desc"
  | "newest"
  | "oldest"
  | "recently-updated";

export interface BookmarkFilter {
  query?: string;
  categoryId?: string;
  favoritesOnly?: boolean;
  tag?: string;
  sort?: SortKey;
}

const SORTERS: Record<SortKey, (a: Bookmark, b: Bookmark) => number> = {
  "name-asc": (a, b) => a.title.localeCompare(b.title),
  "name-desc": (a, b) => b.title.localeCompare(a.title),
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
  "recently-updated": (a, b) => b.updatedAt.localeCompare(a.updatedAt),
};

export function categoryNameMap(categories: Category[]): Map<string, string> {
  return new Map(categories.map((c) => [c.id, c.name]));
}

function matchesQuery(
  bookmark: Bookmark,
  query: string,
  catNames: Map<string, string>
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const categoryName = catNames.get(bookmark.categoryId) ?? "";
  const haystack = [
    bookmark.title,
    bookmark.url,
    bookmark.description ?? "",
    categoryName,
    ...bookmark.tags,
  ]
    .join("\n")
    .toLowerCase();
  // Also match on the normalized domain for convenience.
  const domain = normalizeUrl(bookmark.url);
  return haystack.includes(q) || domain.includes(q);
}

export function filterAndSortBookmarks(
  bookmarks: Bookmark[],
  categories: Category[],
  filter: BookmarkFilter = {}
): Bookmark[] {
  const catNames = categoryNameMap(categories);
  const tag = filter.tag?.trim().toLowerCase();
  const result = bookmarks.filter((b) => {
    if (filter.categoryId && b.categoryId !== filter.categoryId) return false;
    if (filter.favoritesOnly && !b.isFavorite) return false;
    if (tag && !b.tags.some((t) => t.toLowerCase() === tag)) return false;
    if (!matchesQuery(b, filter.query ?? "", catNames)) return false;
    return true;
  });
  const sort = SORTERS[filter.sort ?? "newest"];
  return [...result].sort(sort);
}

export function getAllTags(bookmarks: Bookmark[]): string[] {
  const set = new Set<string>();
  bookmarks.forEach((b) => b.tags.forEach((t) => set.add(t.toLowerCase())));
  return Array.from(set).sort();
}

export function getRecentBookmarks(bookmarks: Bookmark[], limit = 8): Bookmark[] {
  return [...bookmarks]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export function getRecentlyVisited(bookmarks: Bookmark[], limit = 8): Bookmark[] {
  return bookmarks
    .filter((b) => b.lastVisitedAt)
    .sort((a, b) => (b.lastVisitedAt ?? "").localeCompare(a.lastVisitedAt ?? ""))
    .slice(0, limit);
}
