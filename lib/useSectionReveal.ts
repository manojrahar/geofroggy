"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Triggers a one-shot scroll reveal state when the section enters the viewport,
 * with viewport-bounds, scroll, and fallback safety so sections never remain hidden.
 */
export function useSectionReveal(threshold = 0.04) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const effectiveThreshold = Math.min(threshold, 0.05);
    const reveal = () => setRevealed(true);

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        reveal();
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting || checkVisible()) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: effectiveThreshold, rootMargin: "120px 0px" }
    );
    observer.observe(el);

    const onScroll = () => {
      if (checkVisible()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const safetyTimer = window.setTimeout(reveal, 1500);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(safetyTimer);
    };
  }, [threshold]);

  return { ref, revealed };
}

/**
 * Smoothly animates numeric targets from 0 once `active` becomes true.
 */
export function useCountUp(targets: readonly number[], active: boolean, duration = 1400) {
  const [counts, setCounts] = useState<number[]>(() => targets.map(() => 0));
  const targetsKey = targets.join(",");
  const targetsRef = useRef(targets);
  targetsRef.current = targets;

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const start = performance.now();
    const currentTargets = targetsRef.current;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(currentTargets.map((target) => Math.round(target * eased)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, duration, targetsKey]);

  return counts;
}
