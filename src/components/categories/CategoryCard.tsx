import { Link } from "react-router-dom";
import { ArrowRight, Pencil, Trash2 } from "lucide-react";
import type { Category } from "../../types";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../../constants/icons";
import { cx } from "../../utils/helpers";

interface CategoryCardProps {
  category: Category;
  count: number;
}

export function CategoryCard({ category, count }: CategoryCardProps) {
  const bookmarks = useDataStore((s) => s.bookmarks);
  const preview = bookmarks
    .filter((b) => b.categoryId === category.id)
    .slice(0, 4);
  const Icon = CATEGORY_ICONS[category.icon] ?? CATEGORY_ICONS.folder;
  const color = CATEGORY_COLORS[category.color] ?? CATEGORY_COLORS.slate;
  const openCategoryModal = useUIStore((s) => s.openCategoryModal);
  const setDeleteCategoryTarget = useUIStore((s) => s.setDeleteCategoryTarget);

  return (
    <div className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-2">
        <div className={cx("flex h-10 w-10 items-center justify-center rounded-xl", color.soft, color.badge)}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          <button
            onClick={() => openCategoryModal(category)}
            aria-label={`Edit ${category.name}`}
            className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          {category.id !== "cat-uncategorized" && (
            <button
              onClick={() => setDeleteCategoryTarget(category)}
              aria-label={`Delete ${category.name}`}
              className="rounded-md p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <Link to={`/categories/${category.id}`} className="mt-3 block">
        <h3 className="text-sm font-semibold text-zinc-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400">
          {category.name}
        </h3>
        {category.description && (
          <p className="mt-1 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
            {category.description}
          </p>
        )}
      </Link>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {count} bookmark{count === 1 ? "" : "s"}
        </span>
        <Link
          to={`/categories/${category.id}`}
          className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          Open <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {preview.length > 0 && (
        <div className="mt-3 space-y-1 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          {preview.map((b) => (
            <div key={b.id} className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className={cx("h-1.5 w-1.5 shrink-0 rounded-full", color.dot)} />
              <span className="truncate">{b.title}</span>
            </div>
          ))}
          {count > preview.length && (
            <div className="text-[11px] text-zinc-400">+{count - preview.length} more</div>
          )}
        </div>
      )}
    </div>
  );
}
