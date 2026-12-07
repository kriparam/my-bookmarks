import { useMemo, useState } from "react";
import { Heart, Plus } from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { BookmarkToolbar } from "../../components/bookmarks/BookmarkToolbar";
import { BookmarkGrid } from "../../components/bookmarks/BookmarkGrid";
import { EmptyState } from "../../components/common/EmptyState";
import { filterAndSortBookmarks, type BookmarkFilter } from "../../services/searchService";

export function FavoritesPage() {
  const bookmarks = useDataStore((s) => s.bookmarks);
  const categories = useDataStore((s) => s.categories);
  const density = useDataStore((s) => s.settings.density);
  const openBookmarkModal = useUIStore((s) => s.openBookmarkModal);
  const [filter, setFilter] = useState<BookmarkFilter>({ favoritesOnly: true, sort: "name-asc" });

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
        onFilterChange={(patch) => setFilter((f) => ({ ...f, ...patch, favoritesOnly: true }))}
        resultCount={results.length}
        totalCount={bookmarks.filter((b) => b.isFavorite).length}
      />
      {results.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-7 w-7" />}
          title="No favorites yet"
          description="Star any bookmark to add it here for quick access."
          action={
            <button
              onClick={() => openBookmarkModal("new")}
              className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <Plus className="h-4 w-4" /> Add Bookmark
            </button>
          }
        />
      ) : (
        <BookmarkGrid bookmarks={results} categories={categories} compact={density === "compact"} />
      )}
    </div>
  );
}
