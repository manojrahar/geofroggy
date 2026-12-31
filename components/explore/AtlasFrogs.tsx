import { useEffect, useRef, useState } from "react";
import OfferFrog from "../home/OfferFrog";
import styles from "./Atlas.module.css";

// Pause the character between visits to its section.
function useVisibleFrog() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const frog = ref.current!;
    const observer = new IntersectionObserver(([entry]) => {
      frog.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(frog);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export function Scout({ region }: { region: string }) {
  const scout = useVisibleFrog();
  const trail = useRef<SVGSVGElement>(null);
  const [path, setPath] = useState("");

  useEffect(() => {
    const svg = trail.current!;
    const atlas = svg.parentElement!;
    const tab = atlas.querySelector('[aria-pressed="true"]');
    if (!tab) return;
    const update = () => {
      const bounds = svg.getBoundingClientRect();
      const target = tab.getBoundingClientRect();
      const x = target.left - bounds.left + target.width / 2;
      const y = target.top - bounds.top - 4;
      const start = scout.current!.getBoundingClientRect().left - bounds.left + scout.current!.offsetWidth / 2;
      if (bounds.width < 900) {
        setPath(`M${start} 0 Q${start - 18} 20 ${start - 52} 15`);
        return;
      }
      setPath(`M${start} 0 Q${start - 25} ${y + 18} ${x} ${y}`);
    };
    const resize = new ResizeObserver(update);
    resize.observe(atlas);
    resize.observe(tab);
    update();
    return () => resize.disconnect();
  }, [region, scout]);

  return (
    <>
      <div ref={scout} className={styles.scout} aria-hidden="true">
        <div className={styles.binoculars}>
          <OfferFrog index={1} />
          <span className={styles.glint} />
        </div>
      </div>
      <svg ref={trail} className={styles.trail} aria-hidden="true">
        <path key={region} d={path} pathLength="1" />
      </svg>
    </>
  );
}

export function MapReader() {
  const reader = useVisibleFrog();
  return (
    <div
      ref={reader}
      className={styles.reader}
      aria-hidden="true"
      onPointerMove={event => {
        const frog = event.currentTarget;
        const box = frog.getBoundingClientRect();
        frog.style.setProperty("--look-x", `${(event.clientX - box.left) / box.width * 4 - 2}px`);
        frog.style.setProperty("--look-y", `${(event.clientY - box.top) / box.height * 4 - 2}px`);
      }}
      onPointerLeave={event => {
        event.currentTarget.style.removeProperty("--look-x");
        event.currentTarget.style.removeProperty("--look-y");
      }}
    >
      <div className={styles.head}>
        <span /><span />
      </div>
      <div className={styles.map} />
    </div>
  );
}
