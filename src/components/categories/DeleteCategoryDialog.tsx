import { useEffect, useState } from "react";
import { Modal } from "../common/Modal";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { cx } from "../../utils/helpers";
import type { DeleteCategoryMode } from "../../services/categoryService";

export function DeleteCategoryDialog() {
  const target = useUIStore((s) => s.deleteCategoryTarget);
  const close = () => useUIStore.getState().setDeleteCategoryTarget(null);
  const categories = useDataStore((s) => s.categories);
  const bookmarks = useDataStore((s) => s.bookmarks);
  const removeCategory = useDataStore((s) => s.removeCategory);

  const [mode, setMode] = useState<DeleteCategoryMode>("move-to-uncategorized");

  useEffect(() => {
    if (target) setMode("move-to-uncategorized");
  }, [target]);

  const open = target !== null;
  const count = target ? bookmarks.filter((b) => b.categoryId === target.id).length : 0;
  const uncategorized = categories.find((c) => c.id === "cat-uncategorized");

  const optionCls = (selected: boolean) =>
    cx(
      "flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition-colors",
      selected
        ? "border-red-500/60 bg-red-500/5"
        : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600"
    );

  return (
    <Modal
      open={open}
      onClose={close}
      title="Delete category"
      footer={
        <>
          <button
            onClick={close}
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (target) removeCategory(target.id, mode);
              close();
            }}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Delete category
          </button>
        </>
      }
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Delete <span className="font-semibold">{target?.name}</span>? It contains{" "}
        <span className="font-semibold">{count}</span> bookmark{count === 1 ? "" : "s"}.
        Choose what happens to them:
      </p>

      <div className="mt-4 space-y-2">
        <label className={optionCls(mode === "move-to-uncategorized")}>
          <input
            type="radio"
            name="delete-mode"
            checked={mode === "move-to-uncategorized"}
            onChange={() => setMode("move-to-uncategorized")}
            className="mt-0.5 h-4 w-4 accent-red-600"
          />
          <span>
            <span className="block font-medium text-zinc-800 dark:text-zinc-200">
              Move bookmarks to {uncategorized?.name ?? "Uncategorized"}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Keeps all {count} bookmark{count === 1 ? "" : "s"} — recommended.
            </span>
          </span>
        </label>

        <label className={optionCls(mode === "delete-bookmarks")}>
          <input
            type="radio"
            name="delete-mode"
            checked={mode === "delete-bookmarks"}
            onChange={() => setMode("delete-bookmarks")}
            className="mt-0.5 h-4 w-4 accent-red-600"
          />
          <span>
            <span className="block font-medium text-red-600 dark:text-red-400">
              Delete category and all its bookmarks
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Permanently removes the category and {count} bookmark{count === 1 ? "" : "s"}.
            </span>
          </span>
        </label>
      </div>
    </Modal>
  );
}
