import { useLayoutEffect, useRef, type ReactNode } from "react";
import styles from "./NewsHopGrid.module.css";

export default function NewsHopGrid({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);
  const frog = useRef<HTMLSpanElement>(null);
  const landing = useRef<HTMLAnchorElement | null>(null);
  const flight = useRef<Animation | null>(null);

  function perch(card: HTMLAnchorElement, animate: boolean) {
    const stage = grid.current!;
    const actor = frog.current!;
    if (animate && landing.current === card) return;
    const start = actor.getBoundingClientRect();
    flight.current?.cancel();
    landing.current = card;
    const x = card.offsetLeft + card.offsetWidth / 2 - actor.offsetWidth / 2;
    const y = card.offsetTop - actor.offsetHeight + 4;
    actor.style.transform = `translate(${x}px, ${y}px)`;
    actor.style.visibility = "visible";
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = stage.getBoundingClientRect();
    const fromX = start.left - bounds.left;
    const fromY = start.top - bounds.top;
    const height = Math.min(82, 32 + Math.hypot(x - fromX, y - fromY) * .08);
    const frames = Array.from({ length: 17 }, (_, i) => {
      const t = i / 16;
      const arc = 4 * t * (1 - t);
      return { transform: `translate(${fromX + (x - fromX) * t}px, ${fromY + (y - fromY) * t - height * arc}px) rotate(${Math.sign(x - fromX) * arc * 10}deg)` };
    });
    flight.current = actor.animate(frames, { duration: 480, easing: "ease-in-out" });
  }

  useLayoutEffect(() => {
    const cards = grid.current!.querySelectorAll("a");
    const align = () => perch(landing.current ?? cards[cards.length - 1], false);
    align();
    const observer = new ResizeObserver(align);
    cards.forEach(card => observer.observe(card));
    observer.observe(grid.current!);
    return () => { observer.disconnect(); flight.current?.cancel(); };
  }, []);

  function follow(target: EventTarget) {
    const card = target instanceof Element ? target.closest("a") : null;
    if (card) perch(card, true);
  }

  return (
    <div ref={grid} onPointerOver={e => follow(e.target)} onFocus={e => follow(e.target)}
      className={`grid grid-cols-1 gap-x-6 gap-y-20 sm:grid-cols-2 lg:grid-cols-4 ${styles.stage}`}>
      {children}
      <span ref={frog} aria-hidden="true" className={styles.frog} />
    </div>
  );
}
