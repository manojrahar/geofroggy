"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import FroggyMascot from "./FroggyMascot";
import { playFrogRibbit, playTongueStretch } from "@/lib/soundEffects";

export default function FroggyGuide() {
  const pathname = usePathname();
  const [strikeTrigger, setStrikeTrigger] = useState(0);
  const [scrollSpeech, setScrollSpeech] = useState<string | null>(null);
  const triggeredMilestonesRef = useRef<Set<number>>(new Set());

  // Reset per-page scroll strike budget (max 2 strikes from top Hero to bottom Footer)
  useEffect(() => {
    triggeredMilestonesRef.current.clear();
    setScrollSpeech(null);
  }, [pathname]);

  useEffect(() => {
    let ribbitTimer: ReturnType<typeof setTimeout> | null = null;
    let speechTimer: ReturnType<typeof setTimeout> | null = null;

    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      if (y <= 15) {
        triggeredMilestonesRef.current.clear();
        return;
      }

      if (maxScroll < 300) return;

      const progress = Math.min(1, Math.max(0, y / maxScroll));

      // Trigger smooth complete tongue-whip catch at most twice per full page scroll (~34% & ~78%)
      const milestone =
        progress >= 0.78 && !triggeredMilestonesRef.current.has(1)
          ? 1
          : progress >= 0.34 && progress < 0.78 && !triggeredMilestonesRef.current.has(0)
          ? 0
          : -1;

      if (milestone !== -1) {
        triggeredMilestonesRef.current.add(milestone);
        setStrikeTrigger((prev) => prev + 1);
        setScrollSpeech("Gulp!");
        playTongueStretch();

        if (ribbitTimer) clearTimeout(ribbitTimer);
        if (speechTimer) clearTimeout(speechTimer);

        ribbitTimer = setTimeout(() => playFrogRibbit(), 540);
        speechTimer = setTimeout(() => setScrollSpeech(null), 1300);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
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
        autoJump={true}
        catchInsect={true}
        strikeTrigger={strikeTrigger}
        externalSpeech={scrollSpeech}
      />
    </div>
  );
}
