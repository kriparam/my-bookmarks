import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { BookmarkGrid } from "../../components/bookmarks/BookmarkGrid";
import { BookmarkToolbar } from "../../components/bookmarks/BookmarkToolbar";
import { EmptyState } from "../../components/common/EmptyState";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../../constants/icons";
import { filterAndSortBookmarks, type BookmarkFilter } from "../../services/searchService";
import { cx } from "../../utils/helpers";

export function CategoryDetailPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const categories = useDataStore((s) => s.categories);
  const bookmarks = useDataStore((s) => s.bookmarks);
  const density = useDataStore((s) => s.settings.density);
  const openCategoryModal = useUIStore((s) => s.openCategoryModal);
  const setDeleteCategoryTarget = useUIStore((s) => s.setDeleteCategoryTarget);
  const [filter, setFilter] = useState<BookmarkFilter>({ sort: "name-asc" });

  const category = categories.find((c) => c.id === categoryId);
  const effectiveFilter: BookmarkFilter = { ...filter, categoryId: category?.id };

  const results = useMemo(
    () =>
      category
        ? filterAndSortBookmarks(bookmarks, categories, effectiveFilter)
        : [],
    [bookmarks, categories, category, effectiveFilter]
  );

  if (!category) {
    return (
      <EmptyState
        title="Category not found"
        description="This category may have been deleted."
        action={
          <Link
            to="/categories"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Back to categories
          </Link>
        }
      />
    );
  }

  const Icon = CATEGORY_ICONS[category.icon] ?? CATEGORY_ICONS.folder;
  const color = CATEGORY_COLORS[category.color] ?? CATEGORY_COLORS.slate;
  const total = bookmarks.filter((b) => b.categoryId === category.id).length;

  return (
    <div>
      <Link
        to="/categories"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
      >
        <ArrowLeft className="h-4 w-4" /> All categories
      </Link>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-3">
          <div className={cx("flex h-12 w-12 items-center justify-center rounded-xl", color.soft, color.badge)}>
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold">{category.name}</h2>
            {category.description && (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{category.description}</p>
            )}
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              {total} bookmark{total === 1 ? "" : "s"}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => openCategoryModal(category)}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <Pencil className="h-3.5 w-3.5" /> Edit
          </button>
          {category.id !== "cat-uncategorized" && (
            <button
              onClick={() => setDeleteCategoryTarget(category)}
              className="flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10"
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          )}
        </div>
      </div>

      <BookmarkToolbar
        bookmarks={bookmarks}
        categories={categories}
        filter={effectiveFilter}
        onFilterChange={(patch) => setFilter((f) => ({ ...f, ...patch }))}
        resultCount={results.length}
        totalCount={total}
      />

      {results.length === 0 ? (
        <EmptyState
          title="No bookmarks in this category"
          description="Add a bookmark and assign it to this category."
        />
      ) : (
        <BookmarkGrid bookmarks={results} categories={categories} compact={density === "compact"} />
      )}
    </div>
  );
}
