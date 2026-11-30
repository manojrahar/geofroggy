"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import FroggyMascot from "./FroggyMascot";
import {
  playFrogRibbit,
  playTongueStretch,
  playTongueSnap,
} from "@/lib/soundEffects";

export default function FroggyGuide() {
  const pathname = usePathname();
  const [tongueProgress, setTongueProgress] = useState(0);
  const [scrollSpeech, setScrollSpeech] = useState<string | null>(null);

  const caughtCyclesRef = useRef<Set<number>>(new Set());
  const stretchedCyclesRef = useRef<Set<number>>(new Set());
  const holdingCatchRef = useRef(false);

  // Reset per-page scroll catch budget (max 2 catches from top Hero to bottom Footer)
  useEffect(() => {
    caughtCyclesRef.current.clear();
    stretchedCyclesRef.current.clear();
    holdingCatchRef.current = false;
    setTongueProgress(0);
    setScrollSpeech(null);
  }, [pathname]);

  // Full-page scroll-driven tongue stretch (exactly 2 catch cycles from top to footer)
  useEffect(() => {
    let retractTimer: ReturnType<typeof setTimeout> | null = null;
    let ribbitTimer: ReturnType<typeof setTimeout> | null = null;
    let speechTimer: ReturnType<typeof setTimeout> | null = null;

    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      if (maxScroll < 300 || y < 24) {
        if (y <= 10) {
          caughtCyclesRef.current.clear();
          stretchedCyclesRef.current.clear();
        }
        if (!holdingCatchRef.current) {
          setTongueProgress(0);
        }
        return;
      }

      if (holdingCatchRef.current) return;

      const overall = Math.min(1, Math.max(0, y / maxScroll));

      // Split entire page scroll into max 2 stretches/catches:
      // Cycle 0: 2%..47% of full scroll, Cycle 1: 53%..96% of full scroll
      const cycleIdx = overall < 0.5 ? 0 : 1;
      const cycleStart = cycleIdx === 0 ? 0.02 : 0.53;
      const cycleEnd = cycleIdx === 0 ? 0.47 : 0.96;

      if (caughtCyclesRef.current.has(cycleIdx)) {
        setTongueProgress(0);
        return;
      }

      if (overall < cycleStart) {
        setTongueProgress(0);
        return;
      }

      const rawProgress = (overall - cycleStart) / (cycleEnd - cycleStart);

      // Gentle single stretch sound when a cycle begins stretching
      if (rawProgress >= 0.12 && !stretchedCyclesRef.current.has(cycleIdx)) {
        stretchedCyclesRef.current.add(cycleIdx);
        playTongueStretch();
      }

      if (rawProgress >= 0.94) {
        caughtCyclesRef.current.add(cycleIdx);
        holdingCatchRef.current = true;
        setTongueProgress(1);
        setScrollSpeech("Gulp!");
        playTongueSnap();

        if (ribbitTimer) clearTimeout(ribbitTimer);
        if (speechTimer) clearTimeout(speechTimer);
        if (retractTimer) clearTimeout(retractTimer);

        ribbitTimer = setTimeout(() => playFrogRibbit(), 220);
        speechTimer = setTimeout(() => setScrollSpeech(null), 1100);
        retractTimer = setTimeout(() => {
          holdingCatchRef.current = false;
          setTongueProgress(0);
        }, 720);
      } else {
        setTongueProgress(Math.min(0.92, rawProgress * 0.95));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (retractTimer) clearTimeout(retractTimer);
      if (ribbitTimer) clearTimeout(ribbitTimer);
      if (speechTimer) clearTimeout(speechTimer);
    };
  }, [pathname]);

  if (pathname === "/signup" || pathname === "/login") {
    return null;
  }

  return (
    <div className="fixed bottom-5 left-5 z-50">
      <FroggyMascot
        size="xl"
        catchInsect={true}
        tongueProgress={tongueProgress}
        externalSpeech={scrollSpeech}
      />
    </div>
  );
}
