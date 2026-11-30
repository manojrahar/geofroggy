"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Triggers a one-shot scroll reveal state when the section enters the viewport.
 */
export function useSectionReveal(threshold = 0.14) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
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
