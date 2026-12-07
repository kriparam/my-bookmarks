import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Bookmark,
  Star,
  Clock,
  LayoutGrid,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  Folder,
  type LucideIcon,
} from "lucide-react";
import { useDataStore } from "../../store/dataStore";
import { useUIStore } from "../../store/uiStore";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../../constants/icons";
import { cx } from "../../utils/helpers";

const NAV_ITEMS: { to: string; label: string; icon: LucideIcon; end?: boolean }[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/bookmarks", label: "All Bookmarks", icon: Bookmark },
  { to: "/favorites", label: "Favorites", icon: Star },
  { to: "/recent", label: "Recently Added", icon: Clock },
  { to: "/categories", label: "Categories", icon: LayoutGrid },
  { to: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function Sidebar({ collapsed = false, onNavigate }: SidebarProps) {
  const categories = useDataStore((s) => s.categories);
  const bookmarks = useDataStore((s) => s.bookmarks);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);

  const counts = new Map<string, number>();
  bookmarks.forEach((b) => counts.set(b.categoryId, (counts.get(b.categoryId) ?? 0) + 1));

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cx(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
      collapsed && "justify-center px-2",
      isActive
        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
    );

  return (
    <div className="flex h-full flex-col">
      <div
        className={cx(
          "flex items-center gap-3 border-b border-zinc-200 px-4 py-4 dark:border-zinc-800",
          collapsed && "justify-center px-2"
        )}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
          <Bookmark className="h-5 w-5" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="truncate text-sm font-bold tracking-tight">MyBookmarks</div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Personal dashboard</div>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={linkClass}
            title={collapsed ? label : undefined}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}

        {!collapsed && (
          <div className="pt-4">
            <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Categories
            </div>
            <div className="space-y-0.5">
              {categories
                .filter((c) => c.id !== "cat-uncategorized")
                .map((c) => {
                  const Icon = CATEGORY_ICONS[c.icon] ?? Folder;
                  const color = CATEGORY_COLORS[c.color] ?? CATEGORY_COLORS.slate;
                  const count = counts.get(c.id) ?? 0;
                  return (
                    <NavLink
                      key={c.id}
                      to={`/categories/${c.id}`}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cx(
                          "flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm transition-colors",
                          isActive
                            ? "bg-zinc-100 font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                            : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-200"
                        )
                      }
                    >
                      <span className={cx("h-2 w-2 shrink-0 rounded-full", color.dot)} />
                      <Icon className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                      <span className="min-w-0 flex-1 truncate">{c.name}</span>
                      <span className="text-[11px] tabular-nums text-zinc-400">{count}</span>
                    </NavLink>
                  );
                })}
            </div>
          </div>
        )}
      </nav>

      <div className="border-t border-zinc-200 p-3 dark:border-zinc-800">
        <button
          onClick={toggleSidebar}
          className={cx(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-200",
            collapsed && "justify-center px-2"
          )}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </div>
  );
}
