import type { Bookmark, Category } from "../../types";
import { BookmarkCard } from "./BookmarkCard";
import { cx } from "../../utils/helpers";

interface BookmarkGridProps {
  bookmarks: Bookmark[];
  categories: Category[];
  compact?: boolean;
}

export function BookmarkGrid({ bookmarks, categories, compact }: BookmarkGridProps) {
  const catMap = new Map(categories.map((c) => [c.id, c]));
  return (
    <div
      className={cx(
        "grid gap-3 sm:gap-4",
        compact
          ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
          : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      )}
    >
      {bookmarks.map((b) => (
        <BookmarkCard
          key={b.id}
          bookmark={b}
          category={catMap.get(b.categoryId)}
          compact={compact}
        />
      ))}
    </div>
  );
}
