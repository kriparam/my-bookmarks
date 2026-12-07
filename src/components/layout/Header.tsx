import { useNavigate } from "react-router-dom";
import { Menu, Moon, Plus, Search, Sun, Monitor } from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { cx } from "../../utils/helpers";

interface HeaderProps {
  title: string;
  onOpenMobileNav: () => void;
}

export function Header({ title, onOpenMobileNav }: HeaderProps) {
  const navigate = useNavigate();
  const settings = useDataStore((s) => s.settings);
  const updateSettings = useDataStore((s) => s.updateSettings);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const openBookmarkModal = useUIStore((s) => s.openBookmarkModal);

  const cycleTheme = () => {
    const order = ["dark", "light", "system"] as const;
    const next = order[(order.indexOf(settings.theme) + 1) % order.length];
    updateSettings({ theme: next });
  };

  const ThemeIcon =
    settings.theme === "light" ? Sun : settings.theme === "system" ? Monitor : Moon;

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-zinc-200 bg-white/80 px-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <button
        onClick={onOpenMobileNav}
        className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 lg:hidden dark:hover:bg-zinc-800"
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </button>

      <h1 className="min-w-0 flex-1 truncate text-base font-semibold sm:text-lg">{title}</h1>

      <button
        onClick={() => setSearchOpen(true)}
        className={cx(
          "hidden items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm text-zinc-500",
          "hover:border-zinc-300 hover:text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 sm:flex",
          "w-56 lg:w-72"
        )}
        aria-label="Search bookmarks"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search…</span>
        <kbd className="rounded border border-zinc-300 px-1 text-[10px] dark:border-zinc-700">Ctrl K</kbd>
      </button>

      <button
        onClick={() => setSearchOpen(true)}
        className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 sm:hidden dark:hover:bg-zinc-800"
        aria-label="Search bookmarks"
      >
        <Search className="h-5 w-5" />
      </button>

      <button
        onClick={cycleTheme}
        className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
        aria-label={`Theme: ${settings.theme}. Click to change.`}
        title={`Theme: ${settings.theme}`}
      >
        <ThemeIcon className="h-5 w-5" />
      </button>

      <button
        onClick={() => {
          openBookmarkModal("new");
          navigate("/bookmarks");
        }}
        className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        <Plus className="h-4 w-4" />
        <span className="hidden sm:inline">Add Bookmark</span>
      </button>
    </header>
  );
}
