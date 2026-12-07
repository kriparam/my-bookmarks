import { Link } from "react-router-dom";
import {
  Bookmark,
  FolderOpen,
  Heart,
  Plus,
  Sparkles,
} from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { CategoryCard } from "../../components/categories/CategoryCard";
import { BookmarkGrid } from "../../components/bookmarks/BookmarkGrid";
import { EmptyState } from "../../components/common/EmptyState";
import { getRecentBookmarks } from "../../services/searchService";
import { cx } from "../../utils/helpers";

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  accent: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className={cx("flex h-10 w-10 items-center justify-center rounded-xl", accent)}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-2xl font-bold tabular-nums">{value}</div>
        <div className="text-xs text-zinc-500 dark:text-zinc-400">{label}</div>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const bookmarks = useDataStore((s) => s.bookmarks);
  const categories = useDataStore((s) => s.categories);
  const density = useDataStore((s) => s.settings.density);
  const openBookmarkModal = useUIStore((s) => s.openBookmarkModal);
  const openCategoryModal = useUIStore((s) => s.openCategoryModal);

  const favorites = bookmarks.filter((b) => b.isFavorite);
  const recent = getRecentBookmarks(bookmarks, 8);
  const visibleCategories = categories.filter((c) => c.id !== "cat-uncategorized");
  const counts = new Map<string, number>();
  bookmarks.forEach((b) => counts.set(b.categoryId, (counts.get(b.categoryId) ?? 0) + 1));

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{greeting}</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {bookmarks.length} bookmark{bookmarks.length === 1 ? "" : "s"} across{" "}
            {visibleCategories.length} categor{visibleCategories.length === 1 ? "y" : "ies"} — pick up
            where you left off.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => openCategoryModal("new")}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <FolderOpen className="h-4 w-4" /> New Category
          </button>
          <button
            onClick={() => openBookmarkModal("new")}
            className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <Plus className="h-4 w-4" /> Add Bookmark
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={Bookmark} label="Total bookmarks" value={bookmarks.length} accent="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" />
        <StatCard icon={FolderOpen} label="Categories" value={visibleCategories.length} accent="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" />
        <StatCard icon={Heart} label="Favorites" value={favorites.length} accent="bg-amber-500/10 text-amber-600 dark:text-amber-400" />
        <StatCard icon={Sparkles} label="Recently added" value={recent.length} accent="bg-violet-500/10 text-violet-600 dark:text-violet-400" />
      </div>

      {/* Quick access — favorites */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Quick Access — Favorites
          </h3>
          <Link to="/favorites" className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400">
            View all
          </Link>
        </div>
        {favorites.length === 0 ? (
          <EmptyState
            icon={<Heart className="h-7 w-7" />}
            title="No favorites yet"
            description="Star a bookmark to pin it here for quick access."
            action={
              <Link
                to="/bookmarks"
                className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Browse bookmarks
              </Link>
            }
          />
        ) : (
          <BookmarkGrid bookmarks={favorites.slice(0, 8)} categories={categories} compact={density === "compact"} />
        )}
      </section>

      {/* Categories */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Categories
          </h3>
          <Link to="/categories" className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400">
            Manage all
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleCategories.map((c) => (
            <CategoryCard key={c.id} category={c} count={counts.get(c.id) ?? 0} />
          ))}
        </div>
      </section>

      {/* Recently added */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Recently Added
          </h3>
          <Link to="/recent" className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400">
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <EmptyState
            icon={<Bookmark className="h-7 w-7" />}
            title="Nothing here yet"
            description="Bookmarks you add will show up here."
          />
        ) : (
          <BookmarkGrid bookmarks={recent} categories={categories} compact={density === "compact"} />
        )}
      </section>
    </div>
  );
}

