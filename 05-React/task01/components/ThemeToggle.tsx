"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import {
  applyTheme,
  getResolvedTheme,
  handleThemeStorageEvent,
  PREFERENCES_EVENT,
  syncPreferencesFromStorage,
  type Theme,
} from "@/lib/preferences";

function subscribe(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const onStorage = (event: StorageEvent) => {
    if (handleThemeStorageEvent(event)) {
      onStoreChange();
    }
  };
  mediaQuery.addEventListener("change", onStoreChange);
  window.addEventListener(PREFERENCES_EVENT, onStoreChange);
  window.addEventListener("storage", onStorage);

  return () => {
    mediaQuery.removeEventListener("change", onStoreChange);
    window.removeEventListener(PREFERENCES_EVENT, onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerSnapshot(): Theme {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribe,
    getResolvedTheme,
    getServerSnapshot,
  );

  // Re-apply stored preferences if React Strict Mode resets <html> attributes in dev.
  useLayoutEffect(() => {
    syncPreferencesFromStorage();
  }, []);

  const isDark = theme === "dark";
  const label = isDark ? "Ativar tema claro" : "Ativar tema escuro";

  function handleToggle() {
    applyTheme(isDark ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-line-strong bg-surface text-ink hover:bg-surface-hover"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="theme-icon-moon h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="theme-icon-sun h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    </button>
  );
}
