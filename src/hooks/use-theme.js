import { useSyncExternalStore } from "react";

const STORAGE_KEY = "theme";
const root = typeof document !== "undefined" ? document.documentElement : null;

const readStored = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

if (root) {
  root.classList.toggle("light", readStored() !== "dark");
}

// Every component using the hook watches the <html> class, so several
// toggles (desktop + mobile) always stay in sync.
const subscribe = (callback) => {
  const observer = new MutationObserver(callback);
  observer.observe(root, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
};

const getSnapshot = () => root.classList.contains("dark");

export const useTheme = () => {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, () => true);

  const toggle = () => {
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      /* storage unavailable, ignore */
    }
  };

  return { isDark, toggle };
};