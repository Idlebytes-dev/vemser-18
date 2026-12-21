export type Theme = "light" | "dark";

export const TEXT_SCALE_LEVELS = [100, 125, 150, 175, 200] as const;
export type TextScaleLevel = (typeof TEXT_SCALE_LEVELS)[number];

export const THEME_STORAGE_KEY = "guia-tema";
export const TEXT_SCALE_STORAGE_KEY = "guia-tamanho-texto";
export const CONTRAST_STORAGE_KEY = "guia-alto-contraste";
export const MOTION_STORAGE_KEY = "guia-reduzir-movimento";

export const PREFERENCES_EVENT = "guia-preferencias-alteradas";
export const HEADER_DISCLOSURE_EVENT = "guia-cabecalho-painel";

export function isValidTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

export function isValidTextScale(value: number): value is TextScaleLevel {
  return (TEXT_SCALE_LEVELS as readonly number[]).includes(value);
}

function safeReadStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWriteStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage unavailable: keep the choice active for the current visit.
  }
}

function safeRemoveStorage(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage unavailable: keep the choice active for the current visit.
  }
}

export function readStoredTheme(): Theme | null {
  const stored = safeReadStorage(THEME_STORAGE_KEY);
  return isValidTheme(stored) ? stored : null;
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

export function getTextScale(): TextScaleLevel {
  if (typeof document === "undefined") {
    return 100;
  }

  const raw = document.documentElement.style.getPropertyValue("--text-scale");
  const parsed = Math.round((parseFloat(raw) || 1) * 100);
  return isValidTextScale(parsed) ? parsed : 100;
}

export function getHighContrast(): boolean {
  if (typeof document === "undefined") {
    return false;
  }

  return document.documentElement.getAttribute("data-contrast") === "high";
}

export function getReduceMotion(): boolean {
  if (typeof document === "undefined") {
    return false;
  }

  return document.documentElement.getAttribute("data-motion") === "reduce";
}

export function getSystemReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function syncPreferencesFromStorage(): void {
  const root = document.documentElement;
  let changed = false;

  const storedTheme = readStoredTheme();
  if (storedTheme && root.getAttribute("data-theme") !== storedTheme) {
    root.setAttribute("data-theme", storedTheme);
    changed = true;
  }

  const storedScale = Number(safeReadStorage(TEXT_SCALE_STORAGE_KEY));
  if (isValidTextScale(storedScale) && storedScale !== 100) {
    const scaleValue = String(storedScale / 100);
    if (root.style.getPropertyValue("--text-scale") !== scaleValue) {
      root.style.setProperty("--text-scale", scaleValue);
      changed = true;
    }
  }

  if (
    safeReadStorage(CONTRAST_STORAGE_KEY) === "high" &&
    root.getAttribute("data-contrast") !== "high"
  ) {
    root.setAttribute("data-contrast", "high");
    changed = true;
  }

  if (
    safeReadStorage(MOTION_STORAGE_KEY) === "reduce" &&
    root.getAttribute("data-motion") !== "reduce"
  ) {
    root.setAttribute("data-motion", "reduce");
    changed = true;
  }

  if (changed) {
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

export function handlePreferencesStorageEvent(event: StorageEvent): boolean {
  const root = document.documentElement;
  const key = event.key;

  if (
    key !== null &&
    key !== THEME_STORAGE_KEY &&
    key !== TEXT_SCALE_STORAGE_KEY &&
    key !== CONTRAST_STORAGE_KEY &&
    key !== MOTION_STORAGE_KEY
  ) {
    return false;
  }

  if (key === null || key === THEME_STORAGE_KEY) {
    const nextTheme = readStoredTheme();
    if (nextTheme) root.setAttribute("data-theme", nextTheme);
    else root.removeAttribute("data-theme");
  }

  if (key === null || key === TEXT_SCALE_STORAGE_KEY) {
    const nextScale = Number(safeReadStorage(TEXT_SCALE_STORAGE_KEY));
    if (isValidTextScale(nextScale) && nextScale !== 100) {
      root.style.setProperty("--text-scale", String(nextScale / 100));
    } else {
      root.style.removeProperty("--text-scale");
    }
  }

  if (key === null || key === CONTRAST_STORAGE_KEY) {
    if (safeReadStorage(CONTRAST_STORAGE_KEY) === "high") {
      root.setAttribute("data-contrast", "high");
    } else {
      root.removeAttribute("data-contrast");
    }
  }

  if (key === null || key === MOTION_STORAGE_KEY) {
    if (safeReadStorage(MOTION_STORAGE_KEY) === "reduce") {
      root.setAttribute("data-motion", "reduce");
    } else {
      root.removeAttribute("data-motion");
    }
  }

  return true;
}

let themeTransitionTimer: number | undefined;

export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  const reducedMotion = getReduceMotion() || getSystemReducedMotion();

  if (!reducedMotion) {
    root.setAttribute("data-theme-transition", "true");
    window.clearTimeout(themeTransitionTimer);
    themeTransitionTimer = window.setTimeout(() => {
      root.removeAttribute("data-theme-transition");
    }, 220);
  }

  root.setAttribute("data-theme", theme);
  safeWriteStorage(THEME_STORAGE_KEY, theme);
  window.dispatchEvent(new Event(PREFERENCES_EVENT));
}

export function applyTextScale(level: TextScaleLevel): void {
  const root = document.documentElement;
  if (level === 100) {
    root.style.removeProperty("--text-scale");
    safeRemoveStorage(TEXT_SCALE_STORAGE_KEY);
  } else {
    root.style.setProperty("--text-scale", String(level / 100));
    safeWriteStorage(TEXT_SCALE_STORAGE_KEY, String(level));
  }
  window.dispatchEvent(new Event(PREFERENCES_EVENT));
}

export function applyHighContrast(enabled: boolean): void {
  const root = document.documentElement;
  if (enabled) {
    root.setAttribute("data-contrast", "high");
    safeWriteStorage(CONTRAST_STORAGE_KEY, "high");
  } else {
    root.removeAttribute("data-contrast");
    safeRemoveStorage(CONTRAST_STORAGE_KEY);
  }
  window.dispatchEvent(new Event(PREFERENCES_EVENT));
}

export function applyReduceMotion(enabled: boolean): void {
  const root = document.documentElement;
  if (enabled) {
    root.setAttribute("data-motion", "reduce");
    safeWriteStorage(MOTION_STORAGE_KEY, "reduce");
  } else {
    root.removeAttribute("data-motion");
    safeRemoveStorage(MOTION_STORAGE_KEY);
  }
  window.dispatchEvent(new Event(PREFERENCES_EVENT));
}

export function resetAccessibilityPreferences(): void {
  const root = document.documentElement;
  root.style.removeProperty("--text-scale");
  root.removeAttribute("data-contrast");
  root.removeAttribute("data-motion");
  safeRemoveStorage(TEXT_SCALE_STORAGE_KEY);
  safeRemoveStorage(CONTRAST_STORAGE_KEY);
  safeRemoveStorage(MOTION_STORAGE_KEY);
  window.dispatchEvent(new Event(PREFERENCES_EVENT));
}

export function notifyHeaderDisclosure(source: "menu" | "accessibility"): void {
  window.dispatchEvent(
    new CustomEvent(HEADER_DISCLOSURE_EVENT, { detail: source }),
  );
}

export const PREFERENCES_INIT_SCRIPT = `(function(r){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")r.setAttribute("data-theme",t);var s=Number(localStorage.getItem("${TEXT_SCALE_STORAGE_KEY}"));if(s===125||s===150||s===175||s===200)r.style.setProperty("--text-scale",String(s/100));if(localStorage.getItem("${CONTRAST_STORAGE_KEY}")==="high")r.setAttribute("data-contrast","high");if(localStorage.getItem("${MOTION_STORAGE_KEY}")==="reduce")r.setAttribute("data-motion","reduce");}catch(e){}})(document.documentElement);`;
