"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  applyHighContrast,
  applyReduceMotion,
  applyTextScale,
  getHighContrast,
  getReduceMotion,
  getSystemReducedMotion,
  getTextScale,
  handlePreferencesStorageEvent,
  HEADER_DISCLOSURE_EVENT,
  notifyHeaderDisclosure,
  PREFERENCES_EVENT,
  resetAccessibilityPreferences,
  syncPreferencesFromStorage,
  TEXT_SCALE_LEVELS,
  type TextScaleLevel,
} from "@/lib/preferences";

function subscribePreferences(onStoreChange: () => void) {
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onStorage = (event: StorageEvent) => {
    if (handlePreferencesStorageEvent(event)) {
      onStoreChange();
    }
  };
  motionQuery.addEventListener("change", onStoreChange);
  window.addEventListener(PREFERENCES_EVENT, onStoreChange);
  window.addEventListener("storage", onStorage);

  return () => {
    motionQuery.removeEventListener("change", onStoreChange);
    window.removeEventListener(PREFERENCES_EVENT, onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerTextScale(): TextScaleLevel {
  return 100;
}

function getServerFalse(): boolean {
  return false;
}

export function AccessibilityPanel() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [announcement, setAnnouncement] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  const textScale = useSyncExternalStore(
    subscribePreferences,
    getTextScale,
    getServerTextScale,
  );
  const highContrast = useSyncExternalStore(
    subscribePreferences,
    getHighContrast,
    getServerFalse,
  );
  const reduceMotion = useSyncExternalStore(
    subscribePreferences,
    getReduceMotion,
    getServerFalse,
  );
  const systemReducedMotion = useSyncExternalStore(
    subscribePreferences,
    getSystemReducedMotion,
    getServerFalse,
  );

  useLayoutEffect(() => {
    syncPreferencesFromStorage();
  }, []);

  useEffect(() => {
    const handleOtherDisclosure = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail !== "accessibility") {
        setIsOpen(false);
      }
    };
    window.addEventListener(HEADER_DISCLOSURE_EVENT, handleOtherDisclosure);
    return () =>
      window.removeEventListener(
        HEADER_DISCLOSURE_EVENT,
        handleOtherDisclosure,
      );
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    const handleOutside = (event: MouseEvent | FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (
        buttonRef.current?.contains(target) ||
        panelRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleOutside);
    document.addEventListener("focusin", handleOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleOutside);
      document.removeEventListener("focusin", handleOutside);
    };
  }, [isOpen]);

  function announce(message: string) {
    setAnnouncement((prev) => (prev === message ? `${message}\u00a0` : message));
  }

  function handleTogglePanel() {
    if (isOpen) {
      setIsOpen(false);
    } else {
      notifyHeaderDisclosure("accessibility");
      setIsOpen(true);
    }
  }

  function stepTextScale(step: -1 | 1) {
    const currentIndex = TEXT_SCALE_LEVELS.indexOf(textScale);
    const nextIndex = currentIndex + step;

    if (nextIndex < 0) {
      announce(
        "O texto já está no tamanho mínimo, 100%, o padrão do navegador.",
      );
      return;
    }

    if (nextIndex >= TEXT_SCALE_LEVELS.length) {
      announce("O texto já está no tamanho máximo, 200%.");
      return;
    }

    const nextLevel = TEXT_SCALE_LEVELS[nextIndex];
    applyTextScale(nextLevel);
    const limitSuffix =
      nextLevel === 100
        ? ", tamanho mínimo"
        : nextLevel === 200
          ? ", tamanho máximo"
          : "";
    announce(`Texto em ${nextLevel}%${limitSuffix}.`);
  }

  function handleToggleContrast() {
    const next = !highContrast;
    applyHighContrast(next);
    announce(next ? "Alto contraste ativado." : "Alto contraste desativado.");
  }

  function handleToggleMotion() {
    const next = !reduceMotion;
    applyReduceMotion(next);
    announce(
      next
        ? "Redução de movimento ativada."
        : "Redução de movimento desativada; seguindo preferência do sistema.",
    );
  }

  function handleReset() {
    resetAccessibilityPreferences();
    announce(
      "Padrões de leitura restaurados: texto em 100%, contraste padrão e movimento do sistema.",
    );
  }

  const activeStepCount = TEXT_SCALE_LEVELS.indexOf(textScale) + 1;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleTogglePanel}
        aria-label="Acessibilidade"
        title="Acessibilidade"
        aria-expanded={isOpen}
        aria-controls="painel-acessibilidade"
        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-line-strong bg-surface text-ink hover:bg-surface-hover"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="6.9" r="1.4" fill="currentColor" stroke="none" />
          <path d="M6.8 9.6 12 10.7l5.2-1.1M12 10.7v3.6m0 0-2.5 4.4m2.5-4.4 2.5 4.4" />
        </svg>
      </button>

      <div
        ref={panelRef}
        id="painel-acessibilidade"
        role="group"
        aria-labelledby="titulo-painel-acessibilidade"
        hidden={!isOpen}
        className={
          isOpen
            ? "order-last mt-2 w-full rounded-lg border border-line-strong bg-surface p-3 text-ink shadow-lg sm:absolute sm:top-full sm:right-0 sm:z-40 sm:w-[min(22rem,100%)] sm:p-4"
            : "hidden"
        }
      >
        <p
          id="titulo-painel-acessibilidade"
          className="text-base font-bold tracking-tight text-ink"
        >
          Acessibilidade
        </p>

        <div
          role="group"
          aria-labelledby="rotulo-tamanho-texto"
          aria-describedby="limites-tamanho-texto"
          className="mt-4 border-t border-line pt-4"
        >
          <p className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-semibold text-ink">
            <span id="rotulo-tamanho-texto">Tamanho do texto</span>
            <span className="font-mono text-accent">{textScale}%</span>
          </p>
          <div
            aria-hidden="true"
            className="mt-2 grid grid-cols-5 gap-1.5"
          >
            {TEXT_SCALE_LEVELS.map((level, index) => (
              <span
                key={level}
                className={
                  index < activeStepCount
                    ? "h-1.5 rounded-full bg-btn-primary"
                    : "h-1.5 rounded-full bg-line"
                }
              />
            ))}
          </div>
          <p
            id="limites-tamanho-texto"
            className="mt-2 text-xs leading-relaxed text-muted"
          >
            De 100% a 200%, em passos de 25%.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              aria-label="Diminuir texto"
              aria-disabled={textScale === TEXT_SCALE_LEVELS[0]}
              onClick={() => stepTextScale(-1)}
              className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line-strong bg-page px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-hover aria-disabled:opacity-60"
            >
              <span aria-hidden="true">−</span> Diminuir
            </button>
            <button
              type="button"
              aria-label="Aumentar texto"
              aria-disabled={
                textScale === TEXT_SCALE_LEVELS[TEXT_SCALE_LEVELS.length - 1]
              }
              onClick={() => stepTextScale(1)}
              className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line-strong bg-page px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-hover aria-disabled:opacity-60"
            >
              <span aria-hidden="true">+</span> Aumentar
            </button>
          </div>
        </div>

        <div
          role="group"
          aria-labelledby="rotulo-contraste"
          className="mt-4 border-t border-line pt-4"
        >
          <p id="rotulo-contraste" className="text-sm font-semibold text-ink">
            Contraste
          </p>
          <button
            type="button"
            aria-pressed={highContrast}
            onClick={handleToggleContrast}
            className="mt-2 flex min-h-11 w-full cursor-pointer flex-wrap items-center justify-between gap-2 rounded-md border border-line-strong bg-page px-3 py-2 text-left text-sm font-semibold text-ink hover:bg-surface-hover aria-pressed:bg-btn-primary aria-pressed:text-btn-primary-text"
          >
            <span>Alto contraste</span>
            <span aria-hidden="true" className="font-mono text-xs">
              {highContrast ? "Ativo" : "Padrão"}
            </span>
          </button>
        </div>

        <div
          role="group"
          aria-labelledby="rotulo-movimento"
          className="mt-4 border-t border-line pt-4"
        >
          <p id="rotulo-movimento" className="text-sm font-semibold text-ink">
            Movimento
          </p>
          <button
            type="button"
            aria-pressed={reduceMotion}
            onClick={handleToggleMotion}
            className="mt-2 flex min-h-11 w-full cursor-pointer flex-wrap items-center justify-between gap-2 rounded-md border border-line-strong bg-page px-3 py-2 text-left text-sm font-semibold text-ink hover:bg-surface-hover aria-pressed:bg-btn-primary aria-pressed:text-btn-primary-text"
          >
            <span>Reduzir movimento</span>
            <span aria-hidden="true" className="font-mono text-xs">
              {reduceMotion ? "Ativo" : "Sistema"}
            </span>
          </button>
          {systemReducedMotion && !reduceMotion ? (
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              O sistema já solicita redução de movimento.
            </p>
          ) : null}
        </div>

        <div className="mt-4 border-t border-line pt-4">
          <button
            type="button"
            onClick={handleReset}
            className="min-h-11 w-full cursor-pointer rounded-md border border-line-strong bg-page px-3 py-2 text-sm font-semibold text-link hover:bg-surface-hover hover:text-link-hover"
          >
            Restaurar padrões
          </button>
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
