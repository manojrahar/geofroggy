"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useSectionReveal } from "@/lib/useSectionReveal";

const chapters = [
  {
    id: "stories",
    tab: "Our Purpose",
    eyebrow: "Behind the Frog",
    headline: "Every Place Has a Story",
    copy: "Connecting voices across 74+ countries through personal traditions & lived memories.",
  },
  {
    id: "voices",
    tab: "Community",
    eyebrow: "12,000+ Stories",
    headline: "Real People, Real Heritage",
    copy: "From village kitchens to vibrant festivals — culture told by those who live it.",
  },
  {
    id: "bridge",
    tab: "Global Reach",
    eyebrow: "30+ Languages",
    headline: "Borders Turn Into Bridges",
    copy: "Celebrating diversity with curiosity, respect, and authentic grassroots storytelling.",
  },
  {
    id: "join",
    tab: "Your Voice",
    eyebrow: "Open to All",
    headline: "Write Your Corner of Earth",
    copy: "Share a hometown tradition and help inspire readers in every hemisphere.",
  },
];

export default function AboutBannerShowcase() {
  const sec = useSectionReveal(0.18);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [chapterHop, setChapterHop] = useState(false);

  useEffect(() => {
    if (!sec.revealed || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % chapters.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [sec.revealed, paused]);

  // Brief celebratory hop whenever the scroll banner turns to a new chapter
  useEffect(() => {
    if (!sec.revealed) return;
    setChapterHop(true);
    const id = setTimeout(() => setChapterHop(false), 480);
    return () => clearTimeout(id);
  }, [activeIdx, sec.revealed]);

  const current = chapters[activeIdx];

  return (
    <section
      ref={sec.ref}
      className="relative bg-[#F7FAFE] border-y border-[#175883]/12 py-14 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10 flex flex-col items-center">
        {/* Interactive Mascot Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={`relative w-[300px] sm:w-[440px] md:w-[500px] transition-all duration-700 ease-out ${
            sec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Orbiting Brass & Green Compass Medallion Asset */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -right-14 md:-right-20 top-6 w-20 md:w-24 aspect-square animate-float-gentle"
          >
            <Image
              src="/explorer/about-compass-badge.png"
              alt=""
              width={190}
              height={190}
              className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(23,88,131,0.22)] transition-transform duration-700"
              style={{ transform: `rotate(${activeIdx * 45 - 12}deg)` }}
            />
          </div>

          {/* Ground shadow beneath the frog */}
          <div
            aria-hidden="true"
            className={`pointer-events-none mx-auto absolute left-1/2 -translate-x-1/2 bottom-1 w-[58%] h-5 rounded-full transition-transform duration-300 ${
              chapterHop ? "scale-90 opacity-50" : "scale-100 opacity-80"
            }`}
            style={{
              background: "radial-gradient(ellipse, rgba(23,55,82,0.24) 0%, transparent 72%)",
            }}
          />

          {/* Cute 3D Explorer Frog Holding the Scroll Banner */}
          <div
            className="relative w-full aspect-[617/760] transition-transform duration-500 ease-out"
            style={{
              transform: chapterHop ? "translateY(-10px) scale(1.015)" : "translateY(0) scale(1)",
            }}
          >
            <Image
              src="/explorer/about-banner-frog.png"
              alt="GeoFroggy mascot holding the About Geofroggy scroll banner"
              width={617}
              height={760}
              className="w-full h-full object-contain drop-shadow-[0_14px_26px_rgba(23,58,86,0.16)]"
              priority
            />

            {/* Animated GeoFroggy Story Copy Projected Crisp Inside the Parchment Window */}
            <div
              className="absolute flex flex-col items-center justify-center text-center px-2.5 sm:px-5 transition-all duration-700 ease-out"
              style={{
                left: "16.8%",
                right: "16.8%",
                top: "47.6%",
                bottom: "29.8%",
                clipPath: sec.revealed ? "inset(0 0% 0 0%)" : "inset(0 50% 0 50%)",
              }}
            >
              <div
                key={current.id}
                className="animate-hero-tag flex flex-col items-center justify-center w-full"
              >
                <span className="font-display font-bold uppercase tracking-[0.12em] text-[8.5px] sm:text-[10.5px] md:text-[11px] text-[#5B8E14] mb-0.5">
                  {current.eyebrow}
                </span>
                <h3 className="font-display font-bold text-[13.5px] sm:text-[19px] md:text-[21px] text-[#175883] leading-tight">
                  {current.headline}
                </h3>
                <p className="font-prose text-[9.5px] sm:text-[12px] md:text-[13px] text-[#4B3824] leading-[1.32] mt-1 max-w-[94%]">
                  {current.copy}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Chapter Controls Cleanly Below the Mascot */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {chapters.map((ch, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-1.5 rounded-full font-display text-[13px] font-semibold transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? "bg-[#175883] text-white border-[#175883] shadow-sm scale-[1.03]"
                    : "bg-white text-[#175883] border-[#175883]/20 hover:border-[#8AC63C] hover:bg-[#8AC63C]/10"
                }`}
              >
                {ch.tab}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
