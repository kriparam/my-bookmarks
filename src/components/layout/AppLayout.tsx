import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { GlobalOverlays } from "../../app/GlobalOverlays";
import { useUIStore } from "../../store/uiStore";
import { useDataStore } from "../../store/dataStore";
import { cx } from "../../utils/helpers";

const TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/bookmarks": "All Bookmarks",
  "/favorites": "Favorites",
  "/recent": "Recently Added",
  "/categories": "Categories",
  "/settings": "Settings",
};

export function titleForPath(pathname: string): string {
  if (TITLES[pathname]) return TITLES[pathname];
  if (pathname.startsWith("/categories/")) return "Category";
  return "MyBookmarks";
}

export function AppLayout() {
  const location = useLocation();
  const { mobileNavOpen, setMobileNavOpen, sidebarCollapsed } = useUIStore();
  const init = useDataStore((s) => s.init);
  const initialized = useDataStore((s) => s.initialized);

  useEffect(() => {
    init();
  }, [init]);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname, setMobileNavOpen]);

  const title = titleForPath(location.pathname);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop sidebar */}
      <aside
        className={cx(
          "hidden shrink-0 border-r border-zinc-200 bg-white transition-[width] duration-200 dark:border-zinc-800 dark:bg-zinc-950 lg:block",
          sidebarCollapsed ? "w-[68px]" : "w-64"
        )}
      >
        <Sidebar collapsed={sidebarCollapsed} />
      </aside>

      {/* Mobile drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 animate-fade-in"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-72 bg-white shadow-xl animate-slide-in-left dark:bg-zinc-950">
            <Sidebar onNavigate={() => setMobileNavOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Header title={title} onOpenMobileNav={() => setMobileNavOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {!initialized ? (
              <div className="flex h-64 items-center justify-center text-sm text-zinc-500">
                Loading…
              </div>
            ) : (
              <Outlet />
            )}
          </div>
        </main>
      </div>
      <GlobalOverlays />
    </div>
  );
}
