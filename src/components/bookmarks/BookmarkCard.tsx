import { useState } from "react";
import {
  ExternalLink,
  Star,
  MoreHorizontal,
  Pencil,
  Copy,
  CopyPlus,
  Trash2,
  Globe,
} from "lucide-react";
import type { Bookmark, Category } from "../../types";
import { useDataStore } from "../../store/dataStore";
import { useUIStore, useToastStore } from "../../store/uiStore";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../../constants/icons";
import { cx, faviconUrl, formatRelativeDate } from "../../utils/helpers";

interface BookmarkCardProps {
  bookmark: Bookmark;
  category?: Category;
  compact?: boolean;
}

export function BookmarkCard({ bookmark, category, compact }: BookmarkCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const showDescriptions = useDataStore((s) => s.settings.showDescriptions);
  const toggleFavoriteAction = useDataStore((s) => s.toggleFavoriteAction);
  const visitBookmark = useDataStore((s) => s.visitBookmark);
  const duplicateBookmarkAction = useDataStore((s) => s.duplicateBookmarkAction);
  const openBookmarkModal = useUIStore((s) => s.openBookmarkModal);
  const setDeleteBookmarkTarget = useUIStore((s) => s.setDeleteBookmarkTarget);
  const pushToast = useToastStore((s) => s.push);

  const color = CATEGORY_COLORS[category?.color ?? "slate"] ?? CATEGORY_COLORS.slate;
  const CategoryIcon = category ? (CATEGORY_ICONS[category.icon] ?? Globe) : Globe;
  const favicon = bookmark.iconUrl || faviconUrl(bookmark.url);
  const initial = bookmark.title.charAt(0).toUpperCase();

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(bookmark.url);
      pushToast("URL copied to clipboard");
    } catch {
      pushToast("Could not copy URL", "error");
    }
    setMenuOpen(false);
  };

  const menuItem =
    "flex w-full items-center gap-2 rounded-md px-3 py-1.5 text-left text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800";

  return (
    <div
      className={cx(
        "group relative flex flex-col rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900",
        compact ? "p-3" : "p-4"
      )}
      data-testid="bookmark-card"
    >
      <div className="flex items-start gap-3">
        {/* Favicon */}
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 text-sm font-bold text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
          {favicon && !imgFailed ? (
            <img
              src={favicon}
              alt=""
              className="h-6 w-6 object-contain"
              loading="lazy"
              onError={() => setImgFailed(true)}
            />
          ) : (
            initial
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {bookmark.title}
            </h3>
            <button
              onClick={() => toggleFavoriteAction(bookmark.id)}
              aria-label={bookmark.isFavorite ? "Remove from favorites" : "Add to favorites"}
              aria-pressed={bookmark.isFavorite}
              className={cx(
                "shrink-0 rounded-md p-1 transition-colors",
                bookmark.isFavorite
                  ? "text-amber-500 hover:text-amber-600"
                  : "text-zinc-300 hover:text-amber-500 dark:text-zinc-600"
              )}
            >
              <Star className={cx("h-4 w-4", bookmark.isFavorite && "fill-current")} />
            </button>
          </div>

          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => visitBookmark(bookmark.id)}
            className="mt-0.5 block truncate text-xs text-zinc-500 hover:text-indigo-600 hover:underline dark:text-zinc-400 dark:hover:text-indigo-400"
          >
            {bookmark.url}
          </a>
        </div>
      </div>

      {showDescriptions && bookmark.description && !compact && (
        <p className="mt-2 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
          {bookmark.description}
        </p>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <div className="flex min-w-0 items-center gap-1.5">
          {category && (
            <span
              className={cx(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
                color.badge
              )}
            >
              <CategoryIcon className="h-3 w-3" />
              <span className="max-w-[120px] truncate">{category.name}</span>
            </span>
          )}
          {bookmark.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => visitBookmark(bookmark.id)}
            aria-label={`Open ${bookmark.title}`}
            className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            <ExternalLink className="h-4 w-4" />
          </a>

          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="More actions"
              aria-haspopup="menu"
              className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div
                  role="menu"
                  className="absolute right-0 z-20 mt-1 w-44 overflow-hidden rounded-lg border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <button className={menuItem} onClick={() => { openBookmarkModal(bookmark); setMenuOpen(false); }}>
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button className={menuItem} onClick={copyUrl}>
                    <Copy className="h-3.5 w-3.5" /> Copy URL
                  </button>
                  <button
                    className={menuItem}
                    onClick={() => { duplicateBookmarkAction(bookmark.id); setMenuOpen(false); }}
                  >
                    <CopyPlus className="h-3.5 w-3.5" /> Duplicate
                  </button>
                  <div className="my-1 border-t border-zinc-100 dark:border-zinc-800" />
                  <button
                    className={cx(menuItem, "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10")}
                    onClick={() => { setDeleteBookmarkTarget(bookmark); setMenuOpen(false); }}
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {bookmark.lastVisitedAt && (
        <div className="mt-1 text-[10px] text-zinc-400 dark:text-zinc-500">
          Visited {formatRelativeDate(bookmark.lastVisitedAt)}
        </div>
      )}
    </div>
  );
}
