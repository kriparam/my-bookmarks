import type { Bookmark, Category } from "../../types";
import type { BookmarkFilter, SortKey } from "../../services/searchService";
import { getAllTags } from "../../services/searchService";
import { cx } from "../../utils/helpers";
import { Search, X } from "lucide-react";

interface BookmarkToolbarProps {
  bookmarks: Bookmark[];
  categories: Category[];
  filter: BookmarkFilter;
  onFilterChange: (patch: Partial<BookmarkFilter>) => void;
  resultCount?: number;
  totalCount?: number;
}

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "recently-updated", label: "Recently updated" },
];

const selectCls =
  "rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-sm text-zinc-700 outline-none focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300";

export function BookmarkToolbar({
  bookmarks,
  categories,
  filter,
  onFilterChange,
  resultCount,
  totalCount,
}: BookmarkToolbarProps) {
  const tags = getAllTags(bookmarks);
  const hasFilters = Boolean(
    filter.query?.trim() || filter.categoryId || filter.favoritesOnly || filter.tag
  );

  return (
    <div className="mb-4 space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={filter.query ?? ""}
            onChange={(e) => onFilterChange({ query: e.target.value })}
            placeholder="Search name, URL, description, category, tags…"
            aria-label="Search bookmarks"
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-8 text-sm outline-none focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
          {filter.query && (
            <button
              onClick={() => onFilterChange({ query: "" })}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by category"
            className={selectCls}
            value={filter.categoryId ?? ""}
            onChange={(e) => onFilterChange({ categoryId: e.target.value || undefined })}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select
            aria-label="Filter by tag"
            className={selectCls}
            value={filter.tag ?? ""}
            onChange={(e) => onFilterChange({ tag: e.target.value || undefined })}
          >
            <option value="">All tags</option>
            {tags.map((t) => (
              <option key={t} value={t}>#{t}</option>
            ))}
          </select>

          <select
            aria-label="Sort bookmarks"
            className={selectCls}
            value={filter.sort ?? "newest"}
            onChange={(e) => onFilterChange({ sort: e.target.value as SortKey })}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          <button
            onClick={() => onFilterChange({ favoritesOnly: !filter.favoritesOnly })}
            aria-pressed={Boolean(filter.favoritesOnly)}
            className={cx(
              "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
              filter.favoritesOnly
                ? "border-amber-400 bg-amber-50 text-amber-700 dark:border-amber-500/50 dark:bg-amber-500/10 dark:text-amber-400"
                : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
            )}
          >
            ★ Favorites
          </button>

          {hasFilters && (
            <button
              onClick={() => onFilterChange({ query: "", categoryId: undefined, favoritesOnly: false, tag: undefined })}
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {resultCount !== undefined && totalCount !== undefined && (
        <div className="text-xs text-zinc-500 dark:text-zinc-400">
          Showing {resultCount} of {totalCount} bookmark{totalCount === 1 ? "" : "s"}
        </div>
      )}
    </div>
  );
}
