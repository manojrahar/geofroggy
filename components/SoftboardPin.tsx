"use client";

import React, { useId } from "react";

export type PinColor = "red" | "green" | "amber" | "blue";

interface SoftboardPinProps {
  color?: PinColor;
  angleClass?: string;
  className?: string;
}

const PIN_PALETTES: Record<
  PinColor,
  { highlight: string; light: string; mid: string; dark: string; deep: string }
> = {
  red: {
    highlight: "#FECACA",
    light: "#F87171",
    mid: "#EF4444",
    dark: "#DC2626",
    deep: "#991B1B",
  },
  green: {
    highlight: "#ECFCCB",
    light: "#A3E635",
    mid: "#8AC63C",
    dark: "#5B8E14",
    deep: "#3F6212",
  },
  amber: {
    highlight: "#FEF3C7",
    light: "#FCD34D",
    mid: "#F59E0B",
    dark: "#D97706",
    deep: "#92400E",
  },
  blue: {
    highlight: "#BAE6FD",
    light: "#38BDF8",
    mid: "#1E73AA",
    dark: "#175883",
    deep: "#0F3D5C",
  },
};

/**
 * Dimensional glossy 3D bulletin-board pushpin with metallic needle tip,
 * card pinhole dimple, cast shadow, and hover wiggle animation.
 */
export default function SoftboardPin({
  color = "red",
  angleClass = "-rotate-6",
  className = "",
}: SoftboardPinProps) {
  const uid = useId().replace(/:/g, "");
  const palette = PIN_PALETTES[color];

  const capGradId = `${uid}-cap`;
  const bodyGradId = `${uid}-body`;
  const skirtGradId = `${uid}-skirt`;
  const needleGradId = `${uid}-needle`;
  const shadowBlurId = `${uid}-blur`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-30 w-[44px] h-[48px] ${angleClass} ${className}`}
    >
      <svg
        viewBox="0 0 44 48"
        className="w-full h-full overflow-visible origin-[22px_37px] transition-transform duration-300 ease-out pin-hover-wiggle"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={capGradId} cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor={palette.highlight} />
            <stop offset="28%" stopColor={palette.light} />
            <stop offset="68%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.deep} />
          </radialGradient>

          <linearGradient id={bodyGradId} x1="13" y1="15" x2="31" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.light} />
            <stop offset="35%" stopColor={palette.highlight} stopOpacity="0.92" />
            <stop offset="55%" stopColor={palette.mid} />
            <stop offset="85%" stopColor={palette.dark} />
            <stop offset="100%" stopColor={palette.deep} />
          </linearGradient>

          <radialGradient id={skirtGradId} cx="38%" cy="35%" r="70%">
            <stop offset="0%" stopColor={palette.light} />
            <stop offset="55%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.deep} />
          </radialGradient>

          <linearGradient id={needleGradId} x1="20.5" y1="26" x2="23.5" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="45%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <filter id={shadowBlurId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>

        {/* Pinhole indentation on paper */}
        <ellipse
          cx="22"
          cy="37.2"
          rx="3.8"
          ry="2.2"
          fill="rgba(148, 163, 184, 0.35)"
        />
        <ellipse
          cx="22"
          cy="37"
          rx="2.3"
          ry="1.4"
          fill="rgba(15, 23, 42, 0.55)"
        />

        {/* Soft southeast cast shadow from elevated pin head onto card */}
        <path
          d="M 22.5 36.8 L 32.5 29 C 35 27.5 37.5 23 36.5 19.5 C 34.5 15.5 29 14.5 25.5 16.5 L 22.5 36.8 Z"
          fill="rgba(30, 20, 10, 0.24)"
          filter={`url(#${shadowBlurId})`}
        />

        {/* Metallic steel needle entering pinhole */}
        <path
          d="M 20.9 26 L 21.8 37.2 L 22.4 37.2 L 23.1 26 Z"
          fill={`url(#${needleGradId})`}
        />

        {/* Flared plastic base skirt */}
        <ellipse cx="22" cy="26.2" rx="8.8" ry="3.8" fill={palette.deep} opacity="0.92" />
        <path
          d="M 13.4 25.4 C 13.4 22.4, 17 20.6, 22 20.6 C 27 20.6, 30.6 22.4, 30.6 25.4 C 30.6 27.3, 26.8 28.6, 22 28.6 C 17.2 28.6, 13.4 27.3, 13.4 25.4 Z"
          fill={`url(#${skirtGradId})`}
        />
        {/* Skirt specular rim */}
        <path
          d="M 15.2 24.4 C 17.2 22.6, 20.4 22.2, 23.6 22.4"
          stroke="rgba(255,255,255,0.58)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Waisted concave pin neck */}
        <path
          d="M 16.4 13.2 C 18.2 17.5, 18.2 20.2, 16.6 23.2 C 18.4 24.4, 25.6 24.4, 27.4 23.2 C 25.8 20.2, 25.8 17.5, 27.6 13.2 Z"
          fill={`url(#${bodyGradId})`}
        />

        {/* Top flat cylindrical tack head */}
        <ellipse cx="22" cy="12.6" rx="10.4" ry="5.2" fill={palette.deep} />
        <ellipse cx="22" cy="11.2" rx="10.4" ry="5.1" fill={`url(#${capGradId})`} />
        {/* Crisp top specular highlight arc */}
        <path
          d="M 13.6 9.8 C 16.2 7.2, 23.5 6.8, 28.2 8.6"
          stroke="rgba(255,255,255,0.72)"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
