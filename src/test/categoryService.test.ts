import { describe, expect, it } from "vitest";
import type { Bookmark, Category } from "../types";
import {
  createCategory,
  deleteCategory,
  isDuplicateCategoryName,
  updateCategory,
} from "../services/categoryService";
import { UNCATEGORIZED_ID } from "../constants/icons";

const categories: Category[] = [
  { id: UNCATEGORIZED_ID, name: "Uncategorized", icon: "folder", color: "slate", createdAt: "", updatedAt: "" },
  { id: "cat-a", name: "Dev", icon: "code", color: "blue", createdAt: "", updatedAt: "" },
];

const bookmarks: Bookmark[] = [
  { id: "b1", title: "A", url: "https://a.com", categoryId: "cat-a", tags: [], isFavorite: false, createdAt: "", updatedAt: "" },
  { id: "b2", title: "B", url: "https://b.com", categoryId: "cat-a", tags: [], isFavorite: false, createdAt: "", updatedAt: "" },
  { id: "b3", title: "C", url: "https://c.com", categoryId: "cat-x", tags: [], isFavorite: false, createdAt: "", updatedAt: "" },
];

describe("categoryService", () => {
  it("creates a category", () => {
    const res = createCategory({ name: "AI", icon: "brain", color: "fuchsia" }, categories);
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.category.name).toBe("AI");
  });

  it("rejects duplicate names case-insensitively", () => {
    expect(isDuplicateCategoryName(categories, "dev")).toBe(true);
    const res = createCategory({ name: "DEV", icon: "folder", color: "slate" }, categories);
    expect(res.ok).toBe(false);
  });

  it("updates a category", () => {
    const res = updateCategory("cat-a", { name: "Developer", icon: "code", color: "indigo" }, categories);
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.category.name).toBe("Developer");
  });

  it("prevents renaming to another category's name", () => {
    const res = updateCategory("cat-a", { name: "Uncategorized", icon: "code", color: "blue" }, categories);
    expect(res.ok).toBe(false);
  });

  it("deletes category and moves bookmarks to Uncategorized", () => {
    const res = deleteCategory("cat-a", "move-to-uncategorized", categories, bookmarks);
    expect("error" in res).toBe(false);
    if (!("error" in res)) {
      expect(res.categories.find((c) => c.id === "cat-a")).toBeUndefined();
      expect(res.bookmarks.filter((b) => b.categoryId === UNCATEGORIZED_ID)).toHaveLength(2);
      expect(res.movedBookmarks).toBe(2);
      expect(res.deletedBookmarks).toBe(0);
    }
  });

  it("deletes category and its bookmarks", () => {
    const res = deleteCategory("cat-a", "delete-bookmarks", categories, bookmarks);
    expect("error" in res).toBe(false);
    if (!("error" in res)) {
      expect(res.bookmarks).toHaveLength(1);
      expect(res.bookmarks[0].id).toBe("b3");
      expect(res.deletedBookmarks).toBe(2);
    }
  });

  it("refuses to delete Uncategorized", () => {
    const res = deleteCategory(UNCATEGORIZED_ID, "delete-bookmarks", categories, bookmarks);
    expect("error" in res).toBe(true);
  });
});
