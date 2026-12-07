import { useEffect } from "react";
import { useDataStore } from "../store/dataStore";

function systemIsDark(): boolean {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
}

/** Applies the configured theme (dark/light/system) to <html>. */
export function useTheme() {
  const theme = useDataStore((s) => s.settings.theme);

  useEffect(() => {
    const apply = () => {
      const dark = theme === "system" ? systemIsDark() : theme === "dark";
      document.documentElement.classList.toggle("dark", dark);
    };
    apply();
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
}
