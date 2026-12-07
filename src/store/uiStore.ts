import { create } from "zustand";
import type { Bookmark, Category } from "../types";
import type { ModalTarget, CategoryModalTarget } from "./dataStore";

interface Toast {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

interface ToastState {
  toasts: Toast[];
  push: (message: string, type?: Toast["type"]) => void;
  dismiss: (id: number) => void;
}

let toastId = 0;

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message, type = "success") => {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 4000);
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

interface UIState {
  sidebarCollapsed: boolean;
  mobileNavOpen: boolean;
  searchOpen: boolean;
  bookmarkModal: ModalTarget;
  categoryModal: CategoryModalTarget;
  deleteBookmarkTarget: Bookmark | null;
  deleteCategoryTarget: Category | null;

  toggleSidebar: () => void;
  setSidebarCollapsed: (v: boolean) => void;
  setMobileNavOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  openBookmarkModal: (target: ModalTarget) => void;
  openCategoryModal: (target: CategoryModalTarget) => void;
  setDeleteBookmarkTarget: (b: Bookmark | null) => void;
  setDeleteCategoryTarget: (c: Category | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  mobileNavOpen: false,
  searchOpen: false,
  bookmarkModal: null,
  categoryModal: null,
  deleteBookmarkTarget: null,
  deleteCategoryTarget: null,

  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
  setMobileNavOpen: (v) => set({ mobileNavOpen: v }),
  setSearchOpen: (v) => set({ searchOpen: v }),
  openBookmarkModal: (target) => set({ bookmarkModal: target }),
  openCategoryModal: (target) => set({ categoryModal: target }),
  setDeleteBookmarkTarget: (b) => set({ deleteBookmarkTarget: b }),
  setDeleteCategoryTarget: (c) => set({ deleteCategoryTarget: c }),
}));
