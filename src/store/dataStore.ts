import { create } from "zustand";
import type {
  AppBackup,
  ApplicationSettings,
  Bookmark,
  BookmarkDraft,
  Category,
  CategoryDraft,
} from "../types";
import { UNCATEGORIZED_ID } from "../constants/icons";
import { loadPersistedState, persistState, wipeStorage } from "../services/persistence";
import {
  createBookmark,
  duplicateBookmark,
  markVisited,
  toggleFavorite,
  updateBookmark,
} from "../services/bookmarkService";
import {
  createCategory,
  deleteCategory as deleteCategoryService,
  updateCategory,
  type DeleteCategoryMode,
} from "../services/categoryService";
import {
  applyImport,
  buildBackup,
  downloadJson,
  planImport,
  type DuplicateMode,
  type ImportPlan,
} from "../services/importExportService";
import { useToastStore } from "./uiStore";

export type ModalTarget = Bookmark | "new" | null;
export type CategoryModalTarget = Category | "new" | null;

interface DataState {
  bookmarks: Bookmark[];
  categories: Category[];
  settings: ApplicationSettings;
  initialized: boolean;
  lastPersistError: string | null;

  init: () => void;

  // Bookmarks
  addBookmark: (draft: BookmarkDraft) => { ok: boolean; error?: string };
  saveBookmark: (id: string | null, draft: BookmarkDraft) => { ok: boolean; error?: string };
  removeBookmark: (id: string) => void;
  toggleFavoriteAction: (id: string) => void;
  visitBookmark: (id: string) => void;
  duplicateBookmarkAction: (id: string) => void;

  // Categories
  addCategory: (draft: CategoryDraft) => { ok: boolean; error?: string };
  saveCategory: (id: string | null, draft: CategoryDraft) => { ok: boolean; error?: string };
  removeCategory: (id: string, mode: DeleteCategoryMode) => { ok: boolean; error?: string; summary?: string };

  // Settings
  updateSettings: (patch: Partial<ApplicationSettings>) => void;

  // Import / export
  exportBackup: () => void;
  previewImport: (backup: AppBackup, mode: DuplicateMode) => ImportPlan;
  confirmImport: (plan: ImportPlan, mode: DuplicateMode) => {
    ok: boolean;
    summary?: string;
    error?: string;
  };
  clearAllData: () => void;
}

function notify(message: string, type: "success" | "error" | "info" = "success") {
  useToastStore.getState().push(message, type);
}

function persist(
  set: (fn: (s: DataState) => Partial<DataState>) => void,
  get: () => DataState
) {
  const { bookmarks, categories, settings } = get();
  const result = persistState({ bookmarks, categories, settings });
  if (!result.ok) {
    set(() => ({ lastPersistError: result.error ?? "Persistence failed" }));
    notify(result.error ?? "Could not save changes.", "error");
  } else {
    set(() => ({ lastPersistError: null }));
  }
}

export const useDataStore = create<DataState>((set, get) => ({
  bookmarks: [],
  categories: [],
  settings: {
    theme: "dark",
    defaultView: "/",
    density: "comfortable",
    showDescriptions: true,
  },
  initialized: false,
  lastPersistError: null,

  init: () => {
    if (get().initialized) return;
    const state = loadPersistedState();
    set({
      bookmarks: state.bookmarks,
      categories: state.categories,
      settings: state.settings,
      initialized: true,
    });
  },

  addBookmark: (draft) => {
    const result = createBookmark(draft, get().bookmarks);
    if (!result.ok) {
      notify(result.error, "error");
      return { ok: false, error: result.error };
    }
    set((s) => ({ bookmarks: [...s.bookmarks, result.bookmark] }));
    persist(set, get);
    notify(`Added "${result.bookmark.title}"`);
    return { ok: true };
  },

  saveBookmark: (id, draft) => {
    if (id === null) return get().addBookmark(draft);
    const result = updateBookmark(id, draft, get().bookmarks);
    if (!result.ok) {
      notify(result.error, "error");
      return { ok: false, error: result.error };
    }
    set((s) => ({
      bookmarks: s.bookmarks.map((b) => (b.id === id ? result.bookmark : b)),
    }));
    persist(set, get);
    notify(`Updated "${result.bookmark.title}"`);
    return { ok: true };
  },

  removeBookmark: (id) => {
    const b = get().bookmarks.find((x) => x.id === id);
    set((s) => ({ bookmarks: s.bookmarks.filter((x) => x.id !== id) }));
    persist(set, get);
    if (b) notify(`Deleted "${b.title}"`, "info");
  },

  toggleFavoriteAction: (id) => {
    set((s) => ({
      bookmarks: s.bookmarks.map((b) => (b.id === id ? toggleFavorite(b) : b)),
    }));
    persist(set, get);
  },

  visitBookmark: (id) => {
    set((s) => ({
      bookmarks: s.bookmarks.map((b) => (b.id === id ? markVisited(b) : b)),
    }));
    persist(set, get);
  },

  duplicateBookmarkAction: (id) => {
    const b = get().bookmarks.find((x) => x.id === id);
    if (!b) return;
    const copy = duplicateBookmark(b, get().bookmarks);
    set((s) => ({ bookmarks: [...s.bookmarks, copy] }));
    persist(set, get);
    notify(`Duplicated "${b.title}"`);
  },

  addCategory: (draft) => {
    const result = createCategory(draft, get().categories);
    if (!result.ok) {
      notify(result.error, "error");
      return { ok: false, error: result.error };
    }
    set((s) => ({ categories: [...s.categories, result.category] }));
    persist(set, get);
    notify(`Created category "${result.category.name}"`);
    return { ok: true };
  },

  saveCategory: (id, draft) => {
    if (id === null) return get().addCategory(draft);
    const result = updateCategory(id, draft, get().categories);
    if (!result.ok) {
      notify(result.error, "error");
      return { ok: false, error: result.error };
    }
    set((s) => ({
      categories: s.categories.map((c) => (c.id === id ? result.category : c)),
    }));
    persist(set, get);
    notify(`Updated category "${result.category.name}"`);
    return { ok: true };
  },

  removeCategory: (id, mode) => {
    const result = deleteCategoryService(id, mode, get().categories, get().bookmarks);
    if ("error" in result) {
      notify(result.error, "error");
      return { ok: false, error: result.error };
    }
    set({ categories: result.categories, bookmarks: result.bookmarks });
    persist(set, get);
    const parts: string[] = [`Deleted category`];
    if (result.deletedBookmarks > 0) parts.push(`${result.deletedBookmarks} bookmark(s) removed`);
    if (result.movedBookmarks > 0)
      parts.push(`${result.movedBookmarks} bookmark(s) moved to Uncategorized`);
    notify(parts.join(" — "), "info");
    return { ok: true, summary: parts.join(" — ") };
  },

  updateSettings: (patch) => {
    set((s) => ({ settings: { ...s.settings, ...patch } }));
    persist(set, get);
  },

  exportBackup: () => {
    const { bookmarks, categories, settings } = get();
    const backup = buildBackup(bookmarks, categories, settings);
    downloadJson(
      `mybookmarks-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(backup, null, 2)
    );
    notify("Backup exported");
  },

  previewImport: (backup, mode) =>
    planImport(backup, get().bookmarks, get().categories, mode),

  confirmImport: (plan, mode) => {
    const { bookmarks, categories, settings } = get();
    void mode;
    const { bookmarks: nextBookmarks, categories: nextCategories, result } =
      applyImport(plan, bookmarks, categories, UNCATEGORIZED_ID);
    set({
      bookmarks: nextBookmarks,
      categories: nextCategories,
      settings: plan.settings ?? settings,
    });
    persist(set, get);
    notify(
      `Import complete — ${result.addedBookmarks} added, ${result.updatedBookmarks} updated, ${result.addedCategories} categories added`
    );
    return {
      ok: true,
      summary: `Added ${result.addedBookmarks} bookmarks, updated ${result.updatedBookmarks}, added ${result.addedCategories} categories.`,
    };
  },

  clearAllData: () => {
    wipeStorage();
    const fresh = loadPersistedState();
    set({
      bookmarks: fresh.bookmarks,
      categories: fresh.categories,
      settings: fresh.settings,
      lastPersistError: null,
    });
    notify("All data cleared and reset to defaults", "info");
  },
}));
