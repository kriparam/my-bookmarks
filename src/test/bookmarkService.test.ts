import { beforeEach, describe, expect, it } from "vitest";
import type { Bookmark, Category } from "../types";
import {
  createBookmark,
  duplicateBookmark,
  findDuplicate,
  markVisited,
  toggleFavorite,
  updateBookmark,
} from "../services/bookmarkService";
import { isSafeHttpUrl, normalizeUrl } from "../utils/helpers";

const categories: Category[] = [
  { id: "cat-a", name: "A", icon: "folder", color: "slate", createdAt: "", updatedAt: "" },
];
void categories;

const existing: Bookmark[] = [
  {
    id: "b1",
    title: "GitHub",
    url: "https://github.com/",
    categoryId: "cat-a",
    tags: ["dev"],
    isFavorite: false,
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z",
  },
];

const draft = {
  title: "Example",
  url: "https://example.com/",
  categoryId: "cat-a",
  tags: ["test"],
  isFavorite: false,
};

describe("bookmarkService", () => {
  it("creates a bookmark with generated id and timestamps", () => {
    const res = createBookmark(draft, existing);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.bookmark.id).toMatch(/^bm-/);
      expect(res.bookmark.createdAt).toBe(res.bookmark.updatedAt);
      expect(isSafeHttpUrl(res.bookmark.url)).toBe(true);
    }
  });

  it("rejects duplicate URL in the same category", () => {
    const res = createBookmark(
      { ...draft, url: "https://github.com" },
      existing
    );
    expect(res.ok).toBe(false);
  });

  it("allows the same URL in a different category", () => {
    const res = createBookmark(
      { ...draft, url: "https://github.com", categoryId: "cat-b" },
      existing
    );
    expect(res.ok).toBe(true);
  });

  it("normalizes URLs for duplicate detection", () => {
    expect(normalizeUrl("HTTPS://GitHub.com/#readme")).toBe(normalizeUrl("https://github.com"));
  });

  it("updates a bookmark", () => {
    const res = updateBookmark("b1", { ...draft, title: "GitHub Renamed" }, existing);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.bookmark.title).toBe("GitHub Renamed");
      expect(res.bookmark.id).toBe("b1");
    }
  });

  it("prevents update from colliding with another bookmark", () => {
    const two: Bookmark[] = [
      ...existing,
      { ...existing[0], id: "b2", categoryId: "cat-b" },
    ];
    // same URL + same category as b1 → blocked
    const res = updateBookmark("b2", { ...draft, url: "https://github.com", categoryId: "cat-a" }, two);
    expect(res.ok).toBe(false);
  });

  it("toggles favorite", () => {
    const fav = toggleFavorite(existing[0]);
    expect(fav.isFavorite).toBe(true);
    expect(toggleFavorite(fav).isFavorite).toBe(false);
  });

  it("marks visited", () => {
    const v = markVisited(existing[0]);
    expect(v.lastVisitedAt).toBeTruthy();
  });

  it("duplicates a bookmark with a copy title", () => {
    const copy = duplicateBookmark(existing[0], existing);
    expect(copy.id).not.toBe("b1");
    expect(copy.title).toContain("copy");
    expect(copy.isFavorite).toBe(false);
  });

  it("findDuplicate ignores the excluded id", () => {
    expect(findDuplicate(existing, "https://github.com", "cat-a", "b1")).toBeUndefined();
    expect(findDuplicate(existing, "https://github.com", "cat-a")).toBeDefined();
  });
});

describe("URL safety", () => {
  it("rejects javascript: and data: URLs", () => {
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("data:text/html,<h1>x</h1>")).toBe(false);
    expect(isSafeHttpUrl("https://example.com")).toBe(true);
    expect(isSafeHttpUrl("http://example.com")).toBe(true);
    expect(isSafeHttpUrl("not a url")).toBe(false);
  });
});
