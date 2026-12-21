"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  HEADER_DISCLOSURE_EVENT,
  notifyHeaderDisclosure,
} from "@/lib/preferences";
import type { Topic } from "@/lib/topics";

type HeaderNavProps = {
  topics: readonly Topic[];
};

const DESKTOP_MEDIA_QUERY = "(min-width: 64rem)";

export function HeaderNav({ topics }: HeaderNavProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  const destinations = [
    { title: "Início", href: "/" },
    ...topics.map(({ title, href }) => ({ title, href })),
  ];

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };
    mediaQuery.addEventListener("change", handleViewportChange);
    return () => mediaQuery.removeEventListener("change", handleViewportChange);
  }, []);

  useEffect(() => {
    const handleOtherDisclosure = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail !== "menu") {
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
        navRef.current?.contains(target)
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

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="navegacao-principal"
        aria-label={isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            notifyHeaderDisclosure("menu");
            setIsOpen(true);
          }
        }}
        className="ml-auto inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-line-strong bg-surface text-ink hover:bg-surface-hover lg:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {isOpen ? (
            <path d="M6 6 18 18M18 6 6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <nav
        ref={navRef}
        id="navegacao-principal"
        aria-label="Principal"
        className={
          isOpen
            ? "order-last flex w-full flex-col border-t border-line pt-2 pb-1 lg:order-none lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-x-5 lg:border-t-0 lg:py-0"
            : "hidden lg:ml-auto lg:flex lg:items-center lg:gap-x-5"
        }
      >
        {destinations.map(({ title, href }) => {
          const isCurrent = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => setIsOpen(false)}
              className={
                isCurrent
                  ? "inline-flex min-h-11 items-center px-1 py-2 font-semibold text-ink underline decoration-amber-accent decoration-2 underline-offset-6"
                  : "inline-flex min-h-11 items-center px-1 py-2 font-medium text-link underline-offset-6 hover:text-link-hover hover:underline"
              }
            >
              {title}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
