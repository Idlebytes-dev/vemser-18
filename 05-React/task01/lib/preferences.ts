export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "guia-tema";
export const PREFERENCES_EVENT = "guia-preferencias-alteradas";

export function isValidTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

export function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage unavailable: keep the choice active for the current visit.
  }
}

export function getResolvedTheme(): Theme {
  if (typeof document === "undefined") {
    return "light";
  }

  const explicit = document.documentElement.getAttribute("data-theme");
  if (isValidTheme(explicit)) {
    return explicit;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function syncThemeFromStorage(): void {
  const stored = readStoredTheme();
  if (stored && document.documentElement.getAttribute("data-theme") !== stored) {
    document.documentElement.setAttribute("data-theme", stored);
    window.dispatchEvent(new Event(PREFERENCES_EVENT));
  }
}

export function handleThemeStorageEvent(event: StorageEvent): boolean {
  if (event.key !== THEME_STORAGE_KEY && event.key !== null) {
    return false;
  }

  const next = isValidTheme(event.newValue) ? event.newValue : readStoredTheme();
  if (next) {
    document.documentElement.setAttribute("data-theme", next);
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  return true;
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
  writeStoredTheme(theme);
  window.dispatchEvent(new Event(PREFERENCES_EVENT));
}

export const PREFERENCES_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})();`;
