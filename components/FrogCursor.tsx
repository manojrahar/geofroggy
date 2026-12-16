"use client";

import { useEffect } from "react";

export default function FrogCursor() {
  useEffect(() => {
    const mouse = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    if (!mouse.matches) return;
    const frames = [1, 2, 3, 4, 5, 6, 7].map(n => {
      const image = new Image();
      image.src = `/cursors/frog-flick-${n}.svg`;
      return image;
    });
    const sequence = [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, 0];
    const root = document.documentElement;
    let timer = 0;
    function reset() {
      window.clearTimeout(timer);
      root.style.removeProperty("--frog-cursor");
    }
    function flick(event: PointerEvent) {
      if (event.pointerType !== "mouse" || event.button !== 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      reset();
      let step = 0;
      function advance() {
        root.style.setProperty("--frog-cursor", `url("${frames[sequence[step]].src}")`);
        const delay = sequence[step] === 6 ? 95 : 34;
        step++;
        timer = window.setTimeout(step < sequence.length ? advance : reset, delay);
      }
      advance();
    }
    window.addEventListener("pointerdown", flick, true);
    window.addEventListener("blur", reset);
    return () => {
      reset();
      window.removeEventListener("pointerdown", flick, true);
      window.removeEventListener("blur", reset);
    };
  }, []);
  return null;
}
