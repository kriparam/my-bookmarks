import { z } from "zod";
import { DEFAULT_SETTINGS, type ApplicationSettings, type Bookmark, type Category } from "../../types";

const isoDate = z.string().refine((v) => !Number.isNaN(new Date(v).getTime()), "Invalid date");

export const safeUrl = z
  .string()
  .trim()
  .min(1, "URL is required")
  .refine((v) => {
    try {
      const u = new URL(v);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  }, "Enter a valid http(s) URL");

export const bookmarkSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(1, "Title is required").max(200),
  url: safeUrl,
  description: z.string().max(2000).optional(),
  categoryId: z.string().min(1),
  tags: z.array(z.string().trim().min(1)).max(30),
  iconUrl: z.string().optional(),
  isFavorite: z.boolean(),
  createdAt: isoDate,
  updatedAt: isoDate,
  lastVisitedAt: isoDate.optional(),
}) satisfies z.ZodType<Bookmark>;

export const categorySchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1, "Name is required").max(80),
  description: z.string().max(500).optional(),
  icon: z.string().min(1),
  color: z.string().min(1),
  createdAt: isoDate,
  updatedAt: isoDate,
}) satisfies z.ZodType<Category>;

export const settingsSchema = z.object({
  theme: z.enum(["dark", "light", "system"]),
  defaultView: z.string().startsWith("/"),
  density: z.enum(["comfortable", "compact"]),
  showDescriptions: z.boolean(),
}) satisfies z.ZodType<ApplicationSettings>;

export const bookmarksSchema = z.array(bookmarkSchema);
export const categoriesSchema = z.array(categorySchema);

/**
     * Import validation is intentionally looser on `url`: unsafe or malformed
     * URLs are filtered out per-item during import planning rather than
     * rejecting the whole backup file.
     */
export const importBookmarkSchema = bookmarkSchema.extend({
  url: z.string().min(1),
});

export const backupSchema = z.object({
  version: z.number().int().positive(),
  exportedAt: isoDate,
  bookmarks: z.array(importBookmarkSchema),
  categories: categoriesSchema,
  settings: settingsSchema,
});

export function parseSettings(raw: unknown): ApplicationSettings {
  const result = settingsSchema.safeParse(raw);
  return result.success ? result.data : { ...DEFAULT_SETTINGS };
}

export type BackupData = z.infer<typeof backupSchema>;
