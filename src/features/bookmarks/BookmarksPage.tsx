import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BookmarkX, Plus } from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { BookmarkToolbar } from "../../components/bookmarks/BookmarkToolbar";
import { BookmarkGrid } from "../../components/bookmarks/BookmarkGrid";
import { EmptyState } from "../../components/common/EmptyState";
import { filterAndSortBookmarks, type BookmarkFilter } from "../../services/searchService";

export function BookmarksPage() {
  const bookmarks = useDataStore((s) => s.bookmarks);
  const categories = useDataStore((s) => s.categories);
  const density = useDataStore((s) => s.settings.density);
  const openBookmarkModal = useUIStore((s) => s.openBookmarkModal);
  const [searchParams, setSearchParams] = useSearchParams();

  const [filter, setFilter] = useState<BookmarkFilter>(() => ({
    query: searchParams.get("q") ?? "",
    sort: "newest",
  }));

  const patchFilter = (patch: Partial<BookmarkFilter>) => {
    const next = { ...filter, ...patch };
    setFilter(next);
    if (patch.query !== undefined) {
      setSearchParams(next.query?.trim() ? { q: next.query.trim() } : {}, { replace: true });
    }
  };

  const results = useMemo(
    () => filterAndSortBookmarks(bookmarks, categories, filter),
    [bookmarks, categories, filter]
  );

  return (
    <div>
      <BookmarkToolbar
        bookmarks={bookmarks}
        categories={categories}
        filter={filter}
        onFilterChange={patchFilter}
        resultCount={results.length}
        totalCount={bookmarks.length}
      />
      {results.length === 0 ? (
        <EmptyState
          icon={<BookmarkX className="h-7 w-7" />}
          title={bookmarks.length === 0 ? "No bookmarks yet" : "No matching bookmarks"}
          description={
            bookmarks.length === 0
              ? "Add your first bookmark to get started."
              : "Try adjusting your search or filters."
          }
          action={
            bookmarks.length === 0 ? (
              <button
                onClick={() => openBookmarkModal("new")}
                className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <Plus className="h-4 w-4" /> Add Bookmark
              </button>
            ) : undefined
          }
        />
      ) : (
        <BookmarkGrid bookmarks={results} categories={categories} compact={density === "compact"} />
      )}
    </div>
  );
}
