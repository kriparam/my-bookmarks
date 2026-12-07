export interface Bookmark {
  id: string;
  title: string;
  url: string;
  description?: string;
  categoryId: string;
  tags: string[];
  iconUrl?: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
  lastVisitedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  icon: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export type ThemePreference = "dark" | "light" | "system";
export type DensityPreference = "comfortable" | "compact";

export interface ApplicationSettings {
  theme: ThemePreference;
  defaultView: string;
  density: DensityPreference;
  showDescriptions: boolean;
}

export const DEFAULT_SETTINGS: ApplicationSettings = {
  theme: "dark",
  defaultView: "/",
  density: "comfortable",
  showDescriptions: true,
};

export interface AppBackup {
  version: number;
  exportedAt: string;
  bookmarks: Bookmark[];
  categories: Category[];
  settings: ApplicationSettings;
}

export interface BookmarkDraft {
  title: string;
  url: string;
  description?: string;
  categoryId: string;
  tags: string[];
  iconUrl?: string;
  isFavorite: boolean;
}

export interface CategoryDraft {
  name: string;
  description?: string;
  icon: string;
  color: string;
}
