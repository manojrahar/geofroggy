"use client";

import React, { useState } from "react";

export type NotePaperTone = "cream" | "sage" | "butter";

interface PinnedPaperCardProps {
  children: React.ReactNode;
  tone?: NotePaperTone;
  restingTiltDeg?: number;
  className?: string;
}

const PAPER_STYLES: Record<
  NotePaperTone,
  {
    bg: string;
    edgeStroke: string;
    topTearPath: string;
    bottomTearPath: string;
  }
> = {
  cream: {
    bg: "#FFFDF6",
    edgeStroke: "rgba(182, 168, 136, 0.36)",
    topTearPath:
      "M0,12 L0,6 Q9,2 18,5 L29,3 Q41,7 53,4 L66,2 Q79,6 91,3 L105,6 Q118,1 132,5 L147,2 Q161,7 174,4 L189,2 Q204,6 218,3 L233,6 Q247,1 261,5 L276,3 Q290,7 304,4 L318,2 Q333,6 346,4 L360,2 Q374,6 386,3 L400,6 L400,12 Z",
    bottomTearPath:
      "M0,0 L400,0 L400,6 Q389,9 377,5 L364,8 Q350,3 336,7 L321,4 Q306,10 292,6 L277,9 Q262,4 248,7 L233,3 Q218,9 204,5 L189,8 Q174,3 159,7 L145,4 Q130,9 116,6 L101,9 Q86,4 72,7 L57,3 Q42,9 28,5 L14,8 Q6,4 0,6 Z",
  },
  sage: {
    bg: "#F3FAE8",
    edgeStroke: "rgba(116, 166, 52, 0.30)",
    topTearPath:
      "M0,12 L0,5 Q12,2 25,6 L38,3 Q52,7 65,4 L79,2 Q94,6 108,3 L122,7 Q136,2 150,5 L165,3 Q179,7 193,4 L208,2 Q222,7 236,4 L250,2 Q265,6 279,3 L294,6 Q309,2 323,5 L337,3 Q352,7 366,4 L382,2 Q391,5 400,4 L400,12 Z",
    bottomTearPath:
      "M0,0 L400,0 L400,5 Q387,9 373,6 L359,8 Q344,3 330,7 L315,4 Q300,9 285,6 L270,8 Q255,3 240,7 L225,4 Q210,9 195,5 L180,8 Q165,3 150,7 L135,4 Q120,9 105,6 L90,8 Q75,3 60,7 L45,4 Q30,9 15,6 L0,7 Z",
  },
  butter: {
    bg: "#FEF9E2",
    edgeStroke: "rgba(196, 165, 76, 0.32)",
    topTearPath:
      "M0,12 L0,7 Q11,3 22,5 L36,2 Q49,6 62,4 L76,6 Q90,2 104,5 L119,3 Q133,7 148,4 L162,2 Q177,6 191,3 L206,6 Q220,2 234,5 L249,3 Q264,7 278,4 L293,2 Q308,6 322,3 L337,6 Q351,2 365,5 L380,3 Q390,6 400,4 L400,12 Z",
    bottomTearPath:
      "M0,0 L400,0 L400,6 Q388,8 375,5 L361,9 Q346,4 331,7 L317,3 Q302,8 287,5 L272,9 Q257,4 242,7 L227,3 Q212,8 197,5 L182,9 Q167,4 152,7 L137,3 Q122,8 107,5 L92,9 Q77,4 62,7 L47,3 Q32,8 17,5 L0,7 Z",
  },
};

/**
 * Tactile torn-edge sticky note sheet for the Culture softboard.
 * Renders serrated organic top & bottom paper tears, subtle peeled corner
 * lift shadows under the note, and pointer-responsive 3D lift on hover.
 */
export default function PinnedPaperCard({
  children,
  tone = "cream",
  restingTiltDeg = 0,
  className = "",
}: PinnedPaperCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const paper = PAPER_STYLES[tone];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 7.5,
      ry: (x - 0.5) * 7.5,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  return (
    <div
      className="relative h-full py-2"
      style={{ perspective: "1000px" }}
    >
      {/* Curled sticky-note corner lift shadows resting against the softboard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-3 right-3 h-7 -z-0 flex justify-between transition-all duration-300 ease-out"
        style={{
          opacity: tilt.active ? 0.85 : 0.65,
          transform: tilt.active ? "translateY(3px)" : "translateY(0px)",
        }}
      >
        <div
          className="w-[46%] h-full rounded-full"
          style={{
            background: "rgba(18, 42, 62, 0.24)",
            filter: "blur(6px)",
            transform: "rotate(-2.2deg)",
          }}
        />
        <div
          className="w-[46%] h-full rounded-full"
          style={{
            background: "rgba(18, 42, 62, 0.28)",
            filter: "blur(6px)",
            transform: "rotate(2.4deg)",
          }}
        />
      </div>

      {/* Main tilted torn-paper sheet */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`group relative h-full flex flex-col overflow-visible transition-all duration-250 ease-out ${className}`}
        style={{
          backgroundColor: paper.bg,
          borderLeft: `1px solid ${paper.edgeStroke}`,
          borderRight: `1px solid ${paper.edgeStroke}`,
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.65) 0%, transparent 55%), linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(0,0,0,0.015) 100%)",
          filter: tilt.active
            ? "drop-shadow(0 18px 26px rgba(15, 40, 62, 0.26)) drop-shadow(0 6px 10px rgba(15, 40, 62, 0.14))"
            : "drop-shadow(0 8px 14px rgba(15, 40, 62, 0.16)) drop-shadow(0 2px 5px rgba(15, 40, 62, 0.10))",
          transform: tilt.active
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) rotate(0deg) translateY(-6px)`
            : `rotate(${restingTiltDeg}deg) translateY(0px)`,
        }}
      >
        {/* Top organic torn-paper edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 12"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -top-[10px] -left-[1px] w-[calc(100%+2px)] h-[11px] z-10"
        >
          <path d={paper.topTearPath} fill={paper.bg} />
          <path
            d={paper.topTearPath.replace("M0,12 L0,", "M0,").replace(" L400,12 Z", "")}
            fill="none"
            stroke={paper.edgeStroke}
            strokeWidth="1.2"
          />
        </svg>

        {/* Sheet body */}
        <div className="relative z-20 flex-1 flex flex-col">
          {children}
        </div>

        {/* Subtle bottom-right sticky-note peeled corner fold highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0.5 right-0.5 z-20 w-7 h-5 opacity-45"
          style={{
            background:
              "linear-gradient(135deg, transparent 52%, rgba(0, 0, 0, 0.06) 72%, rgba(255, 255, 255, 0.75) 100%)",
          }}
        />

        {/* Bottom organic torn-paper edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 12"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-[10px] -left-[1px] w-[calc(100%+2px)] h-[11px] z-10"
        >
          <path d={paper.bottomTearPath} fill={paper.bg} />
          <path
            d={paper.bottomTearPath.replace("M0,0 L400,0 L400,", "M400,").replace(" Z", "")}
            fill="none"
            stroke={paper.edgeStroke}
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </div>
  );
}
