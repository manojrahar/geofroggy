"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import styles from "./FooterHop.module.css";

export default function FooterHop() {
  const button = useRef<HTMLButtonElement>(null);
  const [jumping, setJumping] = useState(false);

  useEffect(() => {
    const element = button.current!;
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle(styles.visible, entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!jumping) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      const main = document.querySelector("main");
      if (main) {
        main.tabIndex = -1;
        main.focus({ preventScroll: true });
        main.addEventListener("blur", () => main.removeAttribute("tabindex"), { once: true });
      }
      window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
    }, reduced ? 0 : 335);
    const reset = window.setTimeout(() => setJumping(false), reduced ? 10 : 950);
    return () => {
      clearTimeout(timer);
      clearTimeout(reset);
    };
  }, [jumping]);

  return (
    <button type="button" ref={button} onClick={() => setJumping(true)}
      data-jumping={jumping} className={`${styles.hop} font-display`}>
      <span className={styles.actor}>
        <svg aria-hidden="true" viewBox="0 0 617 596" overflow="visible">
          <defs>
            <image id="footer-explorer" href="/explorer/about-banner-frog.png" width="617" height="760"/>
            {/* Keep the hands and scroll together, following the lower paper edge. */}
            <clipPath id="footer-grip">
              <path d="M0 312H238Q308 348 378 312H617V596H514V540L437 535 362 536 295 539 221 535 129 540H90V596H0Z"/>
            </clipPath>
            <clipPath id="footer-face">
              <path d="M80 0H530V310H390Q312 364 225 310H80Z"/>
            </clipPath>
          </defs>
          <use href="#footer-explorer" clipPath="url(#footer-grip)"/>
          <g className={styles.nod}>
            <use href="#footer-explorer" clipPath="url(#footer-face)"/>
          </g>
        </svg>
        <span className={styles.label}>Back to top <ArrowUp strokeWidth={2.7}/></span>
      </span>
    </button>
  );
}
