import { beforeEach, describe, expect, it } from "vitest";
import {
  loadPersistedState,
  normalizeState,
  persistState,
} from "../services/persistence";
import { STORAGE_KEYS } from "../services/storage/storage";
import { buildSeedBookmarks } from "../data/seedBookmarks";
import { buildSeedCategories } from "../data/seedCategories";
import { UNCATEGORIZED_ID } from "../constants/icons";
import { DEFAULT_SETTINGS, type Bookmark } from "../types";

beforeEach(() => {
  localStorage.clear();
});

describe("persistence", () => {
  it("seeds data on first run", () => {
    const state = loadPersistedState();
    expect(state.source).toBe("seed");
    expect(state.bookmarks.length).toBeGreaterThan(90);
    expect(state.categories.length).toBe(12); // 11 + Uncategorized
    expect(state.settings).toEqual(DEFAULT_SETTINGS);
  });

  it("restores data after persist (simulated refresh)", () => {
    const bookmarks = buildSeedBookmarks().slice(0, 5);
    const categories = buildSeedCategories();
    persistState({ bookmarks, categories, settings: DEFAULT_SETTINGS });

    const state = loadPersistedState();
    expect(state.source).toBe("storage");
    expect(state.bookmarks).toHaveLength(5);
    expect(state.bookmarks[0].id).toBe(bookmarks[0].id);
  });

  it("handles corrupted bookmarks JSON via backup", () => {
    const bookmarks = buildSeedBookmarks().slice(0, 3);
    const categories = buildSeedCategories();
    persistState({ bookmarks, categories, settings: DEFAULT_SETTINGS });

    // Corrupt the primary key; backup snapshot should recover it.
    localStorage.setItem(STORAGE_KEYS.bookmarks, "{not valid json!!!");
    const state = loadPersistedState();
    expect(state.bookmarks).toHaveLength(3);
  });

  it("falls back to seed when storage is unrecoverable", () => {
    localStorage.setItem(STORAGE_KEYS.bookmarks, "{bad");
    localStorage.setItem(STORAGE_KEYS.categories, "{bad");
    localStorage.setItem(STORAGE_KEYS.settings, "{bad");
    const state = loadPersistedState();
    expect(state.source).toBe("seed");
    expect(state.bookmarks.length).toBeGreaterThan(90);
  });

  it("never restores deleted seed records", () => {
    const bookmarks = buildSeedBookmarks().slice(0, 10);
    persistState({ bookmarks, categories: buildSeedCategories(), settings: DEFAULT_SETTINGS });
    const state = loadPersistedState();
    // Only the 10 persisted records come back — no reseeding.
    expect(state.bookmarks).toHaveLength(10);
  });

  it("remaps bookmarks with dangling categoryId to Uncategorized", () => {
    const orphan: Bookmark = {
      id: "x1",
      title: "Orphan",
      url: "https://orphan.example.com",
      categoryId: "cat-deleted",
      tags: [],
      isFavorite: false,
      createdAt: "2024-01-01T00:00:00Z",
      updatedAt: "2024-01-01T00:00:00Z",
    };
    const state = normalizeState([orphan], buildSeedCategories(), DEFAULT_SETTINGS);
    expect(state.bookmarks[0].categoryId).toBe(UNCATEGORIZED_ID);
  });

  it("ensures Uncategorized category always exists", () => {
    const cats = buildSeedCategories().filter((c) => c.id !== UNCATEGORIZED_ID);
    const state = normalizeState([], cats, DEFAULT_SETTINGS);
    expect(state.categories.some((c) => c.id === UNCATEGORIZED_ID)).toBe(true);
  });
});
