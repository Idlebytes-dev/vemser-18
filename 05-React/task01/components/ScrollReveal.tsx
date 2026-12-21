"use client";

import { useLayoutEffect, useRef } from "react";
import {
  getReduceMotion,
  getSystemReducedMotion,
  PREFERENCES_EVENT,
} from "@/lib/preferences";

type ScrollRevealProps = {
  children: React.ReactNode;
};

function isReducedMotionActive(): boolean {
  return getReduceMotion() || getSystemReducedMotion();
}

function resolveHashTarget(container: HTMLElement): HTMLElement | null {
  const hashId = window.location.hash.slice(1);
  if (!hashId) return null;
  const target = document.getElementById(hashId);
  if (!target || !container.contains(target)) return null;
  return target;
}

export function ScrollReveal({ children }: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (isReducedMotionActive()) {
      container.classList.remove("route-enter");
    }

    const sections = Array.from(
      container.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    const revealAll = () => {
      for (const el of sections) {
        if (el.getAttribute("data-reveal-state") === "pending") {
          el.setAttribute("data-reveal-state", "visible");
        }
      }
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (
      sections.length === 0 ||
      typeof IntersectionObserver === "undefined" ||
      isReducedMotionActive()
    ) {
      revealAll();
      const handleMotionOnly = () => {
        if (isReducedMotionActive()) {
          container.classList.remove("route-enter");
        }
      };
      window.addEventListener(PREFERENCES_EVENT, handleMotionOnly);
      motionQuery.addEventListener("change", handleMotionOnly);
      return () => {
        window.removeEventListener(PREFERENCES_EVENT, handleMotionOnly);
        motionQuery.removeEventListener("change", handleMotionOnly);
        container.classList.add("route-enter");
      };
    }

    const hashTarget = resolveHashTarget(container);
    const hashBottom = hashTarget
      ? hashTarget.getBoundingClientRect().bottom
      : null;

    const pending: HTMLElement[] = [];

    for (const el of sections) {
      if (el.getAttribute("data-reveal-state") === "visible") continue;

      const rect = el.getBoundingClientRect();
      const isVisibleNow = rect.top < window.innerHeight;
      const isTargetedOrAboveHash =
        hashTarget !== null &&
        (el === hashTarget ||
          el.contains(hashTarget) ||
          (hashBottom !== null && rect.top <= hashBottom));
      const containsFocus =
        document.activeElement !== null && el.contains(document.activeElement);

      if (isVisibleNow || isTargetedOrAboveHash || containsFocus) {
        el.setAttribute("data-reveal-state", "visible");
      } else {
        el.setAttribute("data-reveal-state", "pending");
        pending.push(el);
      }
    }

    const observer =
      pending.length > 0
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (
                  entry.isIntersecting ||
                  entry.boundingClientRect.top < window.innerHeight
                ) {
                  entry.target.setAttribute("data-reveal-state", "visible");
                  observer?.unobserve(entry.target);
                }
              }
            },
            { threshold: 0 },
          )
        : null;

    if (observer) {
      for (const el of pending) {
        observer.observe(el);
      }
    }

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const section = target.closest<HTMLElement>(
        '[data-reveal][data-reveal-state="pending"]',
      );
      if (section) {
        section.setAttribute("data-reveal-state", "visible");
        observer?.unobserve(section);
      }
    };

    const handleMotionOrHash = () => {
      if (isReducedMotionActive()) {
        container.classList.remove("route-enter");
        revealAll();
        observer?.disconnect();
        return;
      }

      const target = resolveHashTarget(container);
      if (!target) return;

      for (const el of pending) {
        if (
          el === target ||
          el.contains(target) ||
          el.getBoundingClientRect().top <= target.getBoundingClientRect().bottom
        ) {
          el.setAttribute("data-reveal-state", "visible");
          observer?.unobserve(el);
        }
      }
    };

    container.addEventListener("focusin", handleFocusIn);
    window.addEventListener("hashchange", handleMotionOrHash);
    window.addEventListener(PREFERENCES_EVENT, handleMotionOrHash);
    motionQuery.addEventListener("change", handleMotionOrHash);

    return () => {
      observer?.disconnect();
      container.removeEventListener("focusin", handleFocusIn);
      window.removeEventListener("hashchange", handleMotionOrHash);
      window.removeEventListener(PREFERENCES_EVENT, handleMotionOrHash);
      motionQuery.removeEventListener("change", handleMotionOrHash);
      // Clear pending hidden state so Activity revisits / Back navigation never flash hidden.
      for (const el of pending) {
        if (el.getAttribute("data-reveal-state") === "pending") {
          el.removeAttribute("data-reveal-state");
        }
      }
      container.classList.add("route-enter");
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="route-enter"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.classList.remove("route-enter");
        }
      }}
    >
      {children}
    </div>
  );
}
