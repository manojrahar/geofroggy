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
    highlight: "#FFE4E6",
    light: "#FB7185",
    mid: "#E53935",
    dark: "#C62828",
    deep: "#8E1414",
  },
  green: {
    highlight: "#F2FCE2",
    light: "#A3E635",
    mid: "#7BC12B",
    dark: "#5B8E14",
    deep: "#3B6108",
  },
  amber: {
    highlight: "#FEF9C3",
    light: "#FCD34D",
    mid: "#F59E0B",
    dark: "#D97706",
    deep: "#92400E",
  },
  blue: {
    highlight: "#E0F2FE",
    light: "#38BDF8",
    mid: "#1E73AA",
    dark: "#175883",
    deep: "#0B2E46",
  },
};

/**
 * Sleek overhead-perspective studio pin with brushed-chrome bezel,
 * glossy colored enamel dome, angled steel needle entering card pinhole,
 * and directional softboard shadow.
 */
export default function SoftboardPin({
  color = "red",
  angleClass = "-rotate-3",
  className = "",
}: SoftboardPinProps) {
  const uid = useId().replace(/:/g, "");
  const palette = PIN_PALETTES[color];

  const domeGradId = `${uid}-dome`;
  const metalGradId = `${uid}-metal`;
  const needleGradId = `${uid}-needle`;
  const shadowBlurId = `${uid}-blur`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-30 w-[38px] h-[40px] ${angleClass} ${className}`}
    >
      <svg
        viewBox="0 0 38 40"
        className="w-full h-full overflow-visible origin-[20px_32px] transition-transform duration-300 ease-out pin-hover-wiggle"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={domeGradId} cx="34%" cy="30%" r="72%">
            <stop offset="0%" stopColor={palette.highlight} />
            <stop offset="26%" stopColor={palette.light} />
            <stop offset="68%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.deep} />
          </radialGradient>

          <linearGradient id={metalGradId} x1="7" y1="7" x2="26" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#E2E8F0" />
            <stop offset="72%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          <linearGradient id={needleGradId} x1="16" y1="20" x2="21" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="55%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <filter id={shadowBlurId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.7" />
          </filter>
        </defs>

        {/* Pinhole crease & puncture point on the card edge */}
        <ellipse
          cx="20.2"
          cy="32.2"
          rx="3.3"
          ry="1.8"
          fill="rgba(23, 88, 131, 0.22)"
        />
        <ellipse
          cx="20.2"
          cy="32"
          rx="1.7"
          ry="1.0"
          fill="rgba(15, 23, 42, 0.58)"
        />

        {/* Soft southeast cast shadow from raised pin head onto card */}
        <ellipse
          cx="22.8"
          cy="23.5"
          rx="9.4"
          ry="7.6"
          fill="rgba(15, 35, 55, 0.24)"
          filter={`url(#${shadowBlurId})`}
        />

        {/* Short angled brushed-steel pin needle entering card */}
        <path
          d="M 16.5 21.2 L 19.6 32.1 L 20.8 32.1 L 19.2 20.6 Z"
          fill={`url(#${needleGradId})`}
        />

        {/* 3D brushed-chrome lower thickness rim */}
        <ellipse
          cx="16.8"
          cy="17.8"
          rx="9.8"
          ry="7.9"
          fill="#334155"
          opacity="0.88"
        />

        {/* Outer brushed-chrome bezel plate */}
        <ellipse
          cx="16.4"
          cy="15.4"
          rx="9.8"
          ry="7.9"
          fill={`url(#${metalGradId})`}
          stroke="rgba(15, 23, 42, 0.24)"
          strokeWidth="0.7"
        />

        {/* Glossy enamel color dome inset */}
        <ellipse
          cx="16.4"
          cy="15.0"
          rx="7.5"
          ry="5.9"
          fill={`url(#${domeGradId})`}
          stroke="rgba(255, 255, 255, 0.5)"
          strokeWidth="0.6"
        />

        {/* Crisp upper-left studio specular arc */}
        <path
          d="M 11.4 13.0 C 13.0 10.6, 17.8 10.0, 20.8 11.6"
          stroke="rgba(255, 255, 255, 0.78)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
