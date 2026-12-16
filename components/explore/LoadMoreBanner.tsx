"use client";

import React, { useEffect, useId, useState } from "react";
import Image from "next/image";
import { ArrowDown, Compass } from "lucide-react";

interface EyeSpec {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

interface FrogSpec {
  src: string;
  alt: string;
  width: number;
  height: number;
  eyeL: EyeSpec;
  eyeR: EyeSpec;
}

const LEFT_FROG: FrogSpec = {
  src: "/explorer/explore-frog-left.png",
  alt: "GeoFroggy explorer holding left end of Load More Countries banner",
  width: 344,
  height: 540,
  eyeL: { cx: 107, cy: 134, rx: 28, ry: 21 },
  eyeR: { cx: 203, cy: 134, rx: 28, ry: 21 },
};

const RIGHT_FROG: FrogSpec = {
  src: "/explorer/explore-frog-right.png",
  alt: "GeoFroggy explorer holding right end of Load More Countries banner",
  width: 393,
  height: 540,
  eyeL: { cx: 143, cy: 135, rx: 29, ry: 21 },
  eyeR: { cx: 251, cy: 135, rx: 29, ry: 21 },
};

function pulse(t: number, start: number, dur: number) {
  const u = Math.min(1, Math.max(0, (t - start) / dur));
  return Math.sin(Math.PI * u);
}

function BlinkingFrog({
  spec,
  time,
  hovered,
  side,
}: {
  spec: FrogSpec;
  time: number;
  hovered: boolean;
  side: "left" | "right";
}) {
  const uid = useId().replace(/:/g, "");
  const leftClipId = `${uid}-l`;
  const rightClipId = `${uid}-r`;
  const lidGradId = `${uid}-lid`;

  // Continuous staggered blinking cycle (and faster cheerful blinks when hovered)
  const localT = (time + (side === "left" ? 0 : 1450)) % 5600;
  const idleBlink =
    pulse(localT, 700, 170) +
    pulse(localT, 3100, 165) +
    pulse(localT, 3320, 165);
  const hoverT = time % 1500;
  const hoverBlink = hovered
    ? pulse(hoverT, 120, 150) + pulse(hoverT, 340, 150)
    : 0;

  const blinkLeft = Math.min(1, Math.max(idleBlink, hoverBlink));
  // Playful subtle wink accent on hover right eye on right frog
  const blinkRight = Math.min(
    1,
    side === "right" && hovered ? Math.max(idleBlink, pulse(hoverT, 180, 175)) : Math.max(idleBlink, hoverBlink),
  );

  const gentleBob = Math.sin((time + (side === "left" ? 0 : 900)) * 0.0032) * 2.5;
  const hoverLift = hovered ? -7 : 0;
  const tilt = hovered ? (side === "left" ? 3.2 : -3.2) : 0;

  const renderLid = (eye: EyeSpec, clipId: string, blink: number) => {
    if (blink <= 0.02) return null;
    const topY = eye.cy - eye.ry - 1;
    const h = (eye.ry * 2 + 2) * blink;
    const edgeY = topY + h;
    return (
      <g clipPath={`url(#${clipId})`}>
        <rect
          x={eye.cx - eye.rx - 2}
          y={topY}
          width={eye.rx * 2 + 4}
          height={h}
          fill={`url(#${lidGradId})`}
        />
        <path
          d={`M ${eye.cx - eye.rx - 2} ${edgeY.toFixed(1)} Q ${eye.cx} ${(edgeY + 4.5 * blink).toFixed(1)} ${eye.cx + eye.rx + 2} ${edgeY.toFixed(1)}`}
          stroke="#355C0E"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    );
  };

  return (
    <div
      className="relative transition-transform duration-300 ease-out select-none pointer-events-none"
      style={{
        transform: `translateY(${(gentleBob + hoverLift).toFixed(1)}px) rotate(${tilt}deg)`,
      }}
    >
      {/* Soft ground shadow */}
      <div
        aria-hidden="true"
        className="mx-auto absolute left-1/2 -translate-x-1/2 -bottom-1 w-[74%] h-3 rounded-full transition-all duration-300"
        style={{
          background: "radial-gradient(ellipse, rgba(17, 52, 82, 0.25) 0%, transparent 72%)",
          transform: `translateX(-50%) scale(${hovered ? 0.86 : 1})`,
          opacity: hovered ? 0.65 : 0.9,
        }}
      />

      <div
        className="relative w-full"
        style={{ aspectRatio: `${spec.width} / ${spec.height}` }}
      >
        <Image
          src={spec.src}
          alt={spec.alt}
          width={spec.width}
          height={spec.height}
          className="w-full h-full object-contain drop-shadow-[0_10px_18px_rgba(18,54,84,0.16)]"
          priority
        />

        {/* Calibrated animated eyelids matching natural frog eyeball sockets */}
        <svg
          viewBox={`0 0 ${spec.width} ${spec.height}`}
          className="pointer-events-none absolute inset-0 w-full h-full"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={leftClipId}>
              <ellipse
                cx={spec.eyeL.cx}
                cy={spec.eyeL.cy}
                rx={spec.eyeL.rx}
                ry={spec.eyeL.ry}
              />
            </clipPath>
            <clipPath id={rightClipId}>
              <ellipse
                cx={spec.eyeR.cx}
                cy={spec.eyeR.cy}
                rx={spec.eyeR.rx}
                ry={spec.eyeR.ry}
              />
            </clipPath>
            <linearGradient id={lidGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#80C336" />
              <stop offset="60%" stopColor="#5D9B17" />
              <stop offset="100%" stopColor="#3B6909" />
            </linearGradient>
          </defs>
          {renderLid(spec.eyeL, leftClipId, blinkLeft)}
          {renderLid(spec.eyeR, rightClipId, blinkRight)}
        </svg>
      </div>
    </div>
  );
}

export default function LoadMoreBanner({
  remainingCount,
  onLoadMore,
}: {
  remainingCount: number;
  onLoadMore: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      setTime(now - start);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      start = performance.now();
      if (!reduce.matches && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    };
    sync();
    reduce.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      reduce.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div className="mt-12 flex justify-center">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group/banner relative inline-flex items-center justify-center max-w-full"
      >
        {/* Left Frog Buddy gripping left wooden banner rod */}
        <div className="relative z-20 -mr-3.5 sm:-mr-6 w-[58px] sm:w-[110px] shrink-0">
          <BlinkingFrog spec={LEFT_FROG} time={time} hovered={hovered} side="left" />
        </div>

        {/* Center Held Explorer Scroll Banner Button */}
        <button
          type="button"
          onClick={onLoadMore}
          className="relative z-10 flex items-center cursor-pointer active:scale-95 transition-transform duration-200 focus:outline-none"
        >
          {/* Left turned wooden scroll handle */}
          <span
            aria-hidden="true"
            className="inline-block w-1.5 sm:w-4 h-10 sm:h-16 rounded-full border border-[#5B3517] shadow-md shrink-0"
            style={{
              background:
                "linear-gradient(90deg, #6E411E 0%, #B77C43 45%, #844E23 100%)",
            }}
          />

          {/* Main Parchment / Ocean-Trimmed Action Banner */}
          <span
            className={`relative overflow-hidden flex items-center gap-1.5 sm:gap-3 px-2.5 sm:px-7 py-2.5 sm:py-4 rounded-2xl border-2 font-display font-bold text-[12.5px] sm:text-[17px] transition-all duration-300 shadow-[0_14px_30px_-8px_rgba(23,88,131,0.34)] ${
              hovered
                ? "border-[#8AC63C] text-white -translate-y-1 shadow-[0_20px_38px_-8px_rgba(23,88,131,0.45)]"
                : "border-[#175883] text-[#175883]"
            }`}
            style={{
              background: hovered
                ? "linear-gradient(135deg, #175883 0%, #2478B0 100%)"
                : "linear-gradient(180deg, #FFFDF7 0%, #F7EFDB 100%)",
            }}
          >
            {/* Subtle warm gloss sweep on hover */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] transition-transform duration-700 ${
                hovered ? "translate-x-[420%]" : "-translate-x-full"
              }`}
            />

            <Compass
              className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-500 ${
                hovered ? "rotate-90 text-[#BCEB7A]" : "text-[#8AC63C]"
              }`}
            />
            <span className="whitespace-nowrap">Load More Countries</span>
            <span
              className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11.5px] font-semibold transition-colors ${
                hovered
                  ? "bg-[#8AC63C] text-[#0E2F45]"
                  : "bg-[#175883]/10 text-[#175883]"
              }`}
            >
              +{remainingCount}
            </span>
            <ArrowDown
              className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                hovered ? "translate-y-0.5 text-[#BCEB7A]" : "text-[#175883]"
              }`}
            />
          </span>

          {/* Right turned wooden scroll handle */}
          <span
            aria-hidden="true"
            className="inline-block w-1.5 sm:w-4 h-10 sm:h-16 rounded-full border border-[#5B3517] shadow-md shrink-0"
            style={{
              background:
                "linear-gradient(90deg, #844E23 0%, #B77C43 55%, #6E411E 100%)",
            }}
          />
        </button>

        {/* Right Frog Buddy gripping right wooden banner rod */}
        <div className="relative z-20 -ml-3.5 sm:-ml-6 w-[66px] sm:w-[122px] shrink-0">
          <BlinkingFrog spec={RIGHT_FROG} time={time} hovered={hovered} side="right" />
        </div>
      </div>
    </div>
  );
}
