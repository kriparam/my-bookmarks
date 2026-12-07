import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, CornerDownLeft } from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { filterAndSortBookmarks } from "../../services/searchService";
import { faviconUrl } from "../../utils/helpers";

export function CommandPalette() {
  const open = useUIStore((s) => s.searchOpen);
  const setOpen = useUIStore((s) => s.setSearchOpen);
  const bookmarks = useDataStore((s) => s.bookmarks);
  const categories = useDataStore((s) => s.categories);
  const visitBookmark = useDataStore((s) => s.visitBookmark);
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(
    () => filterAndSortBookmarks(bookmarks, categories, { query, sort: "name-asc" }).slice(0, 12),
    [bookmarks, categories, query]
  );

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => setActiveIndex(0), [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useUIStore.getState().searchOpen);
      }
      if (e.key === "Escape" && useUIStore.getState().searchOpen) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  if (!open) return null;

  const catMap = new Map(categories.map((c) => [c.id, c.name]));

  const openResult = (index: number) => {
    const b = results[index];
    if (!b) return;
    visitBookmark(b.id);
    window.open(b.url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results.length > 0) openResult(activeIndex);
      else if (query.trim()) {
        navigate(`/bookmarks?q=${encodeURIComponent(query.trim())}`);
        setOpen(false);
      }
    }
  };

  useEffect(() => {
    const el = listRef.current?.children[activeIndex] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[15vh]">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-700 dark:bg-zinc-900 animate-slide-up">
        <div className="flex items-center gap-2 border-b border-zinc-200 px-4 dark:border-zinc-800">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Search bookmarks…"
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
            aria-label="Search bookmarks"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-activedescendant={results[activeIndex] ? `palette-item-${results[activeIndex].id}` : undefined}
          />
          <kbd className="rounded border border-zinc-300 px-1.5 py-0.5 text-[10px] text-zinc-500 dark:border-zinc-700">ESC</kbd>
        </div>

        <div ref={listRef} id="palette-results" role="listbox" className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-3 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
              {query.trim()
                ? `No results for "${query}". Press Enter to search all bookmarks.`
                : "Type to search across titles, URLs, descriptions, categories and tags."}
            </div>
          ) : (
            results.map((b, i) => {
              const favicon = b.iconUrl || faviconUrl(b.url);
              return (
                <button
                  key={b.id}
                  id={`palette-item-${b.id}`}
                  role="option"
                  aria-selected={i === activeIndex}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => openResult(i)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left ${
                    i === activeIndex ? "bg-zinc-100 dark:bg-zinc-800" : ""
                  }`}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                    {favicon ? (
                      <img src={favicon} alt="" className="h-4 w-4 object-contain" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                    ) : (
                      b.title.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{b.title}</div>
                    <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {catMap.get(b.categoryId) ?? "Uncategorized"} · {b.url}
                    </div>
                  </div>
                  {i === activeIndex && <CornerDownLeft className="h-3.5 w-3.5 text-zinc-400" />}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-zinc-200 px-4 py-2 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <span>↑↓ navigate</span>
          <span>↵ open in new tab</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
