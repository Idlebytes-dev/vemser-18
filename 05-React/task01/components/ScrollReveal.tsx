"use client";

import { useEffect, useRef } from "react";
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

export function ScrollReveal({ children }: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sections = Array.from(
      container.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (sections.length === 0) return;

    const revealAll = () => {
      for (const el of sections) {
        if (el.getAttribute("data-reveal-state") === "pending") {
          el.setAttribute("data-reveal-state", "visible");
        }
      }
    };

    if (
      typeof IntersectionObserver === "undefined" ||
      isReducedMotionActive()
    ) {
      revealAll();
      return;
    }

    const hashId = window.location.hash.slice(1);
    const hashTarget = hashId ? document.getElementById(hashId) : null;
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

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight
          ) {
            entry.target.setAttribute("data-reveal-state", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05 },
    );

    for (const el of pending) {
      observer.observe(el);
    }

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const section = target.closest<HTMLElement>(
        '[data-reveal][data-reveal-state="pending"]',
      );
      if (section) {
        section.setAttribute("data-reveal-state", "visible");
        observer.unobserve(section);
      }
    };

    const handleMotionOrHash = () => {
      if (isReducedMotionActive()) {
        revealAll();
        observer.disconnect();
        return;
      }

      const currentHashId = window.location.hash.slice(1);
      if (!currentHashId) return;
      const target = document.getElementById(currentHashId);
      if (!target) return;

      for (const el of pending) {
        if (
          el === target ||
          el.contains(target) ||
          el.getBoundingClientRect().top <= target.getBoundingClientRect().bottom
        ) {
          el.setAttribute("data-reveal-state", "visible");
          observer.unobserve(el);
        }
      }
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    container.addEventListener("focusin", handleFocusIn);
    window.addEventListener("hashchange", handleMotionOrHash);
    window.addEventListener(PREFERENCES_EVENT, handleMotionOrHash);
    motionQuery.addEventListener("change", handleMotionOrHash);

    return () => {
      observer.disconnect();
      container.removeEventListener("focusin", handleFocusIn);
      window.removeEventListener("hashchange", handleMotionOrHash);
      window.removeEventListener(PREFERENCES_EVENT, handleMotionOrHash);
      motionQuery.removeEventListener("change", handleMotionOrHash);
    };
  }, []);

  return (
    <div ref={containerRef} className="route-enter">
      {children}
    </div>
  );
}
