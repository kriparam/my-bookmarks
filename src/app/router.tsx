import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { BookmarksPage } from "../features/bookmarks/BookmarksPage";
import { FavoritesPage } from "../features/favorites/FavoritesPage";
import { RecentPage } from "../features/recent/RecentPage";
import { CategoriesPage } from "../features/categories/CategoriesPage";
import { CategoryDetailPage } from "../features/categories/CategoryDetailPage";
import { SettingsPage } from "../features/settings/SettingsPage";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <DashboardPage /> },
      { path: "/bookmarks", element: <BookmarksPage /> },
      { path: "/favorites", element: <FavoritesPage /> },
      { path: "/recent", element: <RecentPage /> },
      { path: "/categories", element: <CategoriesPage /> },
      { path: "/categories/:categoryId", element: <CategoryDetailPage /> },
      { path: "/settings", element: <SettingsPage /> },
      { path: "*", element: <DashboardPage /> },
    ],
  },
]);
