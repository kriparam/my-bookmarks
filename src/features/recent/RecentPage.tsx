import { useMemo } from "react";
import { Clock, History } from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { BookmarkGrid } from "../../components/bookmarks/BookmarkGrid";
import { EmptyState } from "../../components/common/EmptyState";
import { getRecentBookmarks, getRecentlyVisited } from "../../services/searchService";

export function RecentPage() {
  const bookmarks = useDataStore((s) => s.bookmarks);
  const categories = useDataStore((s) => s.categories);
  const density = useDataStore((s) => s.settings.density);

  const recent = useMemo(() => getRecentBookmarks(bookmarks, 24), [bookmarks]);
  const visited = useMemo(() => getRecentlyVisited(bookmarks, 12), [bookmarks]);

  return (
    <div className="space-y-8">
      <section>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Recently Added
        </h3>
        {recent.length === 0 ? (
          <EmptyState
            icon={<Clock className="h-7 w-7" />}
            title="Nothing added yet"
            description="Your newest bookmarks will appear here."
          />
        ) : (
          <BookmarkGrid bookmarks={recent} categories={categories} compact={density === "compact"} />
        )}
      </section>

      <section>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Recently Visited
        </h3>
        {visited.length === 0 ? (
          <EmptyState
            icon={<History className="h-7 w-7" />}
            title="No visits yet"
            description="Open a bookmark to start tracking your recently visited sites."
          />
        ) : (
          <BookmarkGrid bookmarks={visited} categories={categories} compact={density === "compact"} />
        )}
      </section>
    </div>
  );
}
