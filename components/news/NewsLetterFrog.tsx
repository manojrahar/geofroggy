import { useEffect, useRef, type RefObject } from "react";
import Explorer from "../Explorer";

export default function NewsLetterFrog({ target }: { target: RefObject<HTMLAnchorElement> }) {
  const letter = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const note = letter.current!;
    const button = target.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flight: Animation | undefined;
    function send() {
      if (reduced.matches || flight?.playState === "running") return;
      const origin = note.getBoundingClientRect();
      const end = button.getBoundingClientRect();
      const x = end.left + end.width / 2 - origin.left - origin.width / 2;
      const y = end.top - origin.top - origin.height;
      flight = note.animate([
        { transform: "scale(.2)", opacity: 0 },
        { transform: "translate(0,-12px) rotate(-12deg)", opacity: 1, offset: .15 },
        { transform: `translate(${x * .5}px,${y * .5 - 46}px) rotate(12deg)`, opacity: 1, offset: .55 },
        { transform: `translate(${x}px,${y}px) scale(.4)`, opacity: 0 },
      ], { duration: 1500, easing: "ease-in-out" });
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) send();
      else flight?.cancel();
    }, { threshold: .8 });
    observer.observe(note.parentElement!);
    button.addEventListener("pointerenter", send);
    button.addEventListener("focus", send);
    return () => {
      observer.disconnect();
      flight?.cancel();
      button.removeEventListener("pointerenter", send);
      button.removeEventListener("focus", send);
    };
  }, [target]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute z-20 -bottom-3 left-1/2 -translate-x-[130%] lg:left-auto lg:right-[214px] lg:translate-x-0">
      <Explorer scene="correspondence" className="!w-[124px] sm:!w-[158px]" />
      <svg ref={letter} viewBox="0 0 40 28" className="absolute left-[48%] top-[49%] w-9 opacity-0 drop-shadow-md">
        <rect x="1" y="1" width="38" height="26" rx="3" fill="#fff2cd" stroke="#9b672c" />
        <path d="M2 3L20 17L38 3" fill="#fff9e9" stroke="#9b672c" />
        <circle cx="20" cy="16" r="4" fill="#ae3524" />
      </svg>
    </div>
  );
}
