import type { Bookmark, Category, CategoryDraft } from "../types";
import { UNCATEGORIZED_ID } from "../constants/icons";
import { CATEGORY_COLORS, CATEGORY_ICON_KEYS } from "../constants/icons";
import { generateId } from "../utils/helpers";

export type CategoryServiceResult =
  | { ok: true; category: Category }
  | { ok: false; error: string };

function now(): string {
  return new Date().toISOString();
}

export function isDuplicateCategoryName(
  categories: Category[],
  name: string,
  excludeId?: string
): boolean {
  const target = name.trim().toLowerCase();
  return categories.some(
    (c) => c.id !== excludeId && c.name.trim().toLowerCase() === target
  );
}

export function createCategory(
  draft: CategoryDraft,
  existing: Category[]
): CategoryServiceResult {
  if (isDuplicateCategoryName(existing, draft.name)) {
    return { ok: false, error: "A category with this name already exists." };
  }
  const ts = now();
  return {
    ok: true,
    category: {
      id: generateId("cat"),
      name: draft.name.trim(),
      description: draft.description?.trim() || undefined,
      icon: CATEGORY_ICON_KEYS.includes(draft.icon) ? draft.icon : "folder",
      color: CATEGORY_COLORS[draft.color] ? draft.color : "slate",
      createdAt: ts,
      updatedAt: ts,
    },
  };
}

export function updateCategory(
  id: string,
  draft: CategoryDraft,
  existing: Category[]
): CategoryServiceResult {
  const current = existing.find((c) => c.id === id);
  if (!current) return { ok: false, error: "Category not found." };
  if (isDuplicateCategoryName(existing, draft.name, id)) {
    return { ok: false, error: "A category with this name already exists." };
  }
  return {
    ok: true,
    category: {
      ...current,
      name: draft.name.trim(),
      description: draft.description?.trim() || undefined,
      icon: CATEGORY_ICON_KEYS.includes(draft.icon) ? draft.icon : current.icon,
      color: CATEGORY_COLORS[draft.color] ? draft.color : current.color,
      updatedAt: now(),
    },
  };
}

export type DeleteCategoryMode = "delete-bookmarks" | "move-to-uncategorized";

export interface DeleteCategoryResult {
  categories: Category[];
  bookmarks: Bookmark[];
  deletedBookmarks: number;
  movedBookmarks: number;
}

export function deleteCategory(
  id: string,
  mode: DeleteCategoryMode,
  categories: Category[],
  bookmarks: Bookmark[]
): DeleteCategoryResult | { error: string } {
  if (id === UNCATEGORIZED_ID) {
    return { error: "The Uncategorized category cannot be deleted." };
  }
  const category = categories.find((c) => c.id === id);
  if (!category) return { error: "Category not found." };

  const affected = bookmarks.filter((b) => b.categoryId === id);
  if (mode === "delete-bookmarks") {
    const ids = new Set(affected.map((b) => b.id));
    return {
      categories: categories.filter((c) => c.id !== id),
      bookmarks: bookmarks.filter((b) => !ids.has(b.id)),
      deletedBookmarks: affected.length,
      movedBookmarks: 0,
    };
  }
  return {
    categories: categories.filter((c) => c.id !== id),
    bookmarks: bookmarks.map((b) =>
      b.categoryId === id ? { ...b, categoryId: UNCATEGORIZED_ID } : b
    ),
    deletedBookmarks: 0,
    movedBookmarks: affected.length,
  };
}
