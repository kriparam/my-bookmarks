import { useEffect, useState } from "react";
import { Modal } from "../common/Modal";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { CATEGORY_COLORS, CATEGORY_ICON_KEYS, CATEGORY_ICONS } from "../../constants/icons";
import { cx } from "../../utils/helpers";
import type { CategoryDraft } from "../../types";

export function CategoryModal() {
  const target = useUIStore((s) => s.categoryModal);
  const close = () => useUIStore.getState().openCategoryModal(null);
  const categories = useDataStore((s) => s.categories);
  const saveCategory = useDataStore((s) => s.saveCategory);

  const editing = target !== null && target !== "new" ? target : null;
  const open = target !== null;

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("folder");
  const [color, setColor] = useState("slate");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setName(editing?.name ?? "");
    setDescription(editing?.description ?? "");
    setIcon(editing?.icon ?? "folder");
    setColor(editing?.color ?? "slate");
    setError("");
  }, [open, editing]);

  const submit = () => {
    if (!name.trim()) {
      setError("Category name is required.");
      return;
    }
    const dup = categories.some(
      (c) =>
        c.id !== editing?.id && c.name.trim().toLowerCase() === name.trim().toLowerCase()
    );
    if (dup) {
      setError("A category with this name already exists.");
      return;
    }
    const draft: CategoryDraft = {
      name: name.trim(),
      description: description.trim() || undefined,
      icon,
      color,
    };
    const result = saveCategory(editing?.id ?? null, draft);
    if (result.ok) close();
  };

  const inputCls =
    "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

  return (
    <Modal
      open={open}
      onClose={close}
      title={editing ? "Edit Category" : "New Category"}
      footer={
        <>
          <button
            onClick={close}
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {editing ? "Save changes" : "Create category"}
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400" htmlFor="cat-name">
            Name
          </label>
          <input
            id="cat-name"
            className={inputCls}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Dev Tools"
          />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400" htmlFor="cat-desc">
            Description
          </label>
          <input
            id="cat-desc"
            className={inputCls}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description"
          />
        </div>

        <div>
          <span className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">Icon</span>
          <div className="grid grid-cols-6 gap-2">
            {CATEGORY_ICON_KEYS.map((key) => {
              const Icon = CATEGORY_ICONS[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setIcon(key)}
                  aria-label={`Icon ${key}`}
                  aria-pressed={icon === key}
                  className={cx(
                    "flex h-10 items-center justify-center rounded-lg border transition-colors",
                    icon === key
                      ? "border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                      : "border-zinc-200 text-zinc-500 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">Color</span>
          <div className="flex flex-wrap gap-2">
            {Object.values(CATEGORY_COLORS).map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setColor(c.key)}
                aria-label={`Color ${c.label}`}
                aria-pressed={color === c.key}
                className={cx(
                  "h-7 w-7 rounded-full border-2 transition-transform",
                  c.dot,
                  color === c.key
                    ? "scale-110 border-zinc-800 dark:border-zinc-200"
                    : "border-transparent hover:scale-105"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
