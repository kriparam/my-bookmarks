import { Plus } from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { CategoryCard } from "../../components/categories/CategoryCard";
import { EmptyState } from "../../components/common/EmptyState";
import { LayoutGrid } from "lucide-react";

export function CategoriesPage() {
  const categories = useDataStore((s) => s.categories);
  const bookmarks = useDataStore((s) => s.bookmarks);
  const openCategoryModal = useUIStore((s) => s.openCategoryModal);

  const counts = new Map<string, number>();
  bookmarks.forEach((b) => counts.set(b.categoryId, (counts.get(b.categoryId) ?? 0) + 1));

  const visible = categories.filter((c) => c.id !== "cat-uncategorized");

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {visible.length} categor{visible.length === 1 ? "y" : "ies"} — click a card to browse its bookmarks.
        </p>
        <button
          onClick={() => openCategoryModal("new")}
          className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          <Plus className="h-4 w-4" /> New Category
        </button>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={<LayoutGrid className="h-7 w-7" />}
          title="No categories yet"
          description="Create a category to organize your bookmarks."
          action={
            <button
              onClick={() => openCategoryModal("new")}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Create category
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((c) => (
            <CategoryCard key={c.id} category={c} count={counts.get(c.id) ?? 0} />
          ))}
        </div>
      )}
    </div>
  );
}
