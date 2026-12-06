import { useSyncExternalStore } from "react";

// The initial theme is set by the inline script in index.html before the
// first paint (saved choice, else the OS setting). This hook keeps React in
// sync with it and saves the visitor's choice when they toggle.
const STORAGE_KEY = "theme";
const root = typeof document !== "undefined" ? document.documentElement : null;

const readStored = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

// Until the visitor picks a theme themselves, follow OS changes live.
if (typeof window !== "undefined" && window.matchMedia) {
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!readStored()) root.classList.toggle("dark", e.matches);
    });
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
  const isDark = useSyncExternalStore(subscribe, getSnapshot, () => false);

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
