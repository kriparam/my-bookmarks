import { describe, expect, it } from "vitest";
import type { Bookmark, Category } from "../types";
import {
  filterAndSortBookmarks,
  getAllTags,
  getRecentBookmarks,
  getRecentlyVisited,
} from "../services/searchService";

const categories: Category[] = [
  { id: "cat-dev", name: "Developer Tools", icon: "code", color: "blue", createdAt: "", updatedAt: "" },
  { id: "cat-ai", name: "AI & ML", icon: "brain", color: "fuchsia", createdAt: "", updatedAt: "" },
];

const bookmarks: Bookmark[] = [
  {
    id: "b1", title: "GitHub", url: "https://github.com", description: "Code hosting",
    categoryId: "cat-dev", tags: ["git", "dev"], isFavorite: true,
    createdAt: "2024-01-01T00:00:00Z", updatedAt: "2024-01-05T00:00:00Z",
    lastVisitedAt: "2024-02-01T00:00:00Z",
  },
  {
    id: "b2", title: "Hugging Face", url: "https://huggingface.co", description: "ML models hub",
    categoryId: "cat-ai", tags: ["ml", "models"], isFavorite: false,
    createdAt: "2024-03-01T00:00:00Z", updatedAt: "2024-03-02T00:00:00Z",
  },
  {
    id: "b3", title: "FreeCodeCamp", url: "https://freecodecamp.org", description: "Learn to code",
    categoryId: "cat-dev", tags: ["courses"], isFavorite: false,
    createdAt: "2024-02-01T00:00:00Z", updatedAt: "2024-02-01T00:00:00Z",
    lastVisitedAt: "2024-01-15T00:00:00Z",
  },
];

describe("searchService", () => {
  it("searches by title", () => {
    const res = filterAndSortBookmarks(bookmarks, categories, { query: "github" });
    expect(res.map((b) => b.id)).toEqual(["b1"]);
  });

  it("searches by URL", () => {
    const res = filterAndSortBookmarks(bookmarks, categories, { query: "huggingface.co" });
    expect(res.map((b) => b.id)).toEqual(["b2"]);
  });

  it("searches by description", () => {
    const res = filterAndSortBookmarks(bookmarks, categories, { query: "models hub" });
    expect(res.map((b) => b.id)).toEqual(["b2"]);
  });

  it("searches by category name", () => {
    const res = filterAndSortBookmarks(bookmarks, categories, { query: "developer tools" });
    expect(res).toHaveLength(2);
  });

  it("searches by tag", () => {
    const res = filterAndSortBookmarks(bookmarks, categories, { query: "courses" });
    expect(res.map((b) => b.id)).toEqual(["b3"]);
    const byTag = filterAndSortBookmarks(bookmarks, categories, { tag: "ml" });
    expect(byTag.map((b) => b.id)).toEqual(["b2"]);
  });

  it("is case-insensitive", () => {
    const res = filterAndSortBookmarks(bookmarks, categories, { query: "GITHUB" });
    expect(res).toHaveLength(1);
  });

  it("filters by category", () => {
    const res = filterAndSortBookmarks(bookmarks, categories, { categoryId: "cat-dev" });
    expect(res).toHaveLength(2);
  });

  it("filters favorites only", () => {
    const res = filterAndSortBookmarks(bookmarks, categories, { favoritesOnly: true });
    expect(res.map((b) => b.id)).toEqual(["b1"]);
  });

  it("combines search + filter + sort", () => {
    const res = filterAndSortBookmarks(bookmarks, categories, {
      query: "code",
      categoryId: "cat-dev",
      sort: "name-desc",
    });
    expect(res.map((b) => b.id)).toEqual(["b1", "b3"]);
  });

  it("sorts by name ascending/descending and newest", () => {
    expect(filterAndSortBookmarks(bookmarks, categories, { sort: "name-asc" })[0].title).toBe("FreeCodeCamp");
    expect(filterAndSortBookmarks(bookmarks, categories, { sort: "name-desc" })[0].title).toBe("Hugging Face");
    expect(filterAndSortBookmarks(bookmarks, categories, { sort: "newest" })[0].id).toBe("b2");
    expect(filterAndSortBookmarks(bookmarks, categories, { sort: "oldest" })[0].id).toBe("b1");
    expect(filterAndSortBookmarks(bookmarks, categories, { sort: "recently-updated" })[0].id).toBe("b2");
  });

  it("collects all tags", () => {
    expect(getAllTags(bookmarks)).toEqual(["courses", "dev", "git", "ml", "models"]);
  });

  it("gets recent and visited bookmarks", () => {
    expect(getRecentBookmarks(bookmarks, 2).map((b) => b.id)).toEqual(["b2", "b3"]);
    expect(getRecentlyVisited(bookmarks).map((b) => b.id)).toEqual(["b1", "b3"]);
  });
});
