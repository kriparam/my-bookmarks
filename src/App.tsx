import { RouterProvider } from "react-router-dom";
import { router } from "./app/router";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  useTheme();
  return <RouterProvider router={router} />;
}
