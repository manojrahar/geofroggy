import { useEffect, useRef } from "react";
import { Check, Send } from "lucide-react";
import styles from "./Contact.module.css";

const marks = ["Addressed", "Stamped", "Sealed"];

export function Postage({ fields }: { fields: boolean[] }) {
  const count = fields.filter(Boolean).length;
  return (
    <div className={styles.postage} aria-live="polite">
      <span>Airmail {count}/3</span>
      {marks.map((mark, index) => (
        <span key={mark} className={styles.mark} data-filled={fields[index]}>
          {fields[index] && <Check size={12} aria-hidden="true" />}
          {mark}
        </span>
      ))}
    </div>
  );
}

export function PaperPlane({ dispatch }: { dispatch: number }) {
  const plane = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!dispatch || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = plane.current!;
    const spread = node.parentElement!;
    const from = spread.querySelector("button[type=submit]")!.getBoundingClientRect();
    const to = spread.querySelector("[data-postmark]")!.getBoundingClientRect();
    const origin = node.getBoundingClientRect();
    const startX = from.left + from.width / 2 - origin.left;
    const startY = from.top + from.height / 2 - origin.top;
    const endX = to.left + to.width / 2 - origin.left;
    const endY = to.top + to.height / 2 - origin.top;
    const flight = node.animate([
      { transform: `translate(${startX}px,${startY}px) scale(.6)`, opacity: 0 },
      { transform: `translate(${startX}px,${startY - 32}px) rotate(-10deg)`, opacity: 1, offset: .15 },
      { transform: `translate(${(startX + endX) / 2}px,${(startY + endY) / 2 - 90}px) rotate(8deg)`, opacity: 1, offset: .55 },
      { transform: `translate(${endX}px,${endY}px) scale(.5) rotate(22deg)`, opacity: 0 },
    ], { duration: 1250, easing: "ease-in-out" });
    return () => flight.cancel();
  }, [dispatch]);

  return <span ref={plane} className={styles.plane} aria-hidden="true"><Send size={36} /></span>;
}
