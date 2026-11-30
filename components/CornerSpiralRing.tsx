"use client";

import React, { useId } from "react";

interface CornerSpiralRingProps {
  className?: string;
}

/**
 * Naturalistic top-left punched hole with a single brushed-chrome binder ring
 * threading cleanly into the cutout hole and submerging behind the top card edge.
 */
export default function CornerSpiralRing({ className = "" }: CornerSpiralRingProps) {
  const uid = useId().replace(/:/g, "");
  const holeFillId = `${uid}-hole-fill`;
  const chromeGradId = `${uid}-chrome-grad`;
  const shineGradId = `${uid}-shine-grad`;
  const ringClipId = `${uid}-ring-clip`;
  const cardShadowClipId = `${uid}-card-shadow-clip`;
  const shadowBlurId = `${uid}-shadow-blur`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-3 left-3 z-30 w-[42px] h-[44px] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 ${className}`}
    >
      <svg
        viewBox="0 0 42 44"
        className="w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Translucent punched cutout revealing soft recessed shadow & pale card backdrop */}
          <radialGradient id={holeFillId} cx="52%" cy="64%" r="62%">
            <stop offset="0%" stopColor="#e5efe0" />
            <stop offset="58%" stopColor="#cbd8c5" />
            <stop offset="86%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </radialGradient>

          {/* Realistic brushed chrome metal cylinder shading */}
          <linearGradient id={chromeGradId} x1="10" y1="26" x2="29" y2="3" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="24%" stopColor="#94a3b8" />
            <stop offset="46%" stopColor="#f8fafc" />
            <stop offset="65%" stopColor="#cbd5e1" />
            <stop offset="84%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <linearGradient id={shineGradId} x1="11" y1="24" x2="27" y2="4" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>

          <filter id={shadowBlurId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.3" />
          </filter>

          {/* Clip front leg inside the punched hole AND clip back leg flush behind top card edge (y=12) */}
          <clipPath id={ringClipId}>
            <rect x="0" y="0" width="21" height="27" />
            <rect x="21" y="0" width="22" height="12.2" />
            <circle cx="15" cy="27" r="5.3" />
          </clipPath>

          {/* Cast shadow only falls onto the card face (y >= 12.5) */}
          <clipPath id={cardShadowClipId}>
            <rect x="0" y="12.5" width="42" height="32" />
          </clipPath>
        </defs>

        {/* Subtle recessed paper bevel around punched hole */}
        <circle
          cx="15"
          cy="27"
          r="5.9"
          fill="none"
          stroke="rgba(148, 163, 184, 0.42)"
          strokeWidth="0.8"
        />
        <circle cx="15" cy="27" r="5.5" fill={`url(#${holeFillId})`} />
        {/* Inner top lip cast shadow inside hole */}
        <path
          d="M 10.2 25.2 A 5.4 5.4 0 0 1 19.8 24.4"
          stroke="rgba(15, 23, 42, 0.42)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Soft cast shadow on card face under front portion of wire */}
        <g clipPath={`url(#${cardShadowClipId})`}>
          <path
            d="M 16.5 27.5 C 13.5 21, 13.5 15.5, 16.5 12"
            stroke="rgba(15, 23, 42, 0.22)"
            strokeWidth="3.4"
            strokeLinecap="round"
            filter={`url(#${shadowBlurId})`}
          />
        </g>

        {/* Single Sleek Brushed-Chrome Ring (front submerged in hole, back submerged behind card top edge) */}
        <g clipPath={`url(#${ringClipId})`}>
          {/* Subtle outer steel depth edge */}
          <path
            d="M 15.2 29.2 C 10.8 19.8, 11.4 5.2, 20.8 2.8 C 26.8 1.3, 30.2 5.4, 28.4 13.5"
            stroke="rgba(30, 41, 59, 0.55)"
            strokeWidth="3.8"
            strokeLinecap="butt"
          />
          {/* Main chrome ring */}
          <path
            d="M 15.2 29.2 C 10.8 19.8, 11.4 5.2, 20.8 2.8 C 26.8 1.3, 30.2 5.4, 28.4 13.5"
            stroke={`url(#${chromeGradId})`}
            strokeWidth="3.1"
            strokeLinecap="butt"
          />
          {/* Crisp top specular chrome highlight */}
          <path
            d="M 14.3 25.8 C 11.1 17.8, 11.8 6.4, 20.6 3.7 C 25.4 2.3, 28.4 4.9, 27.6 11.5"
            stroke={`url(#${shineGradId})`}
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          {/* Subtle darker ambient occlusion where wire enters the punched hole mouth */}
          <circle cx="15" cy="27" r="5.5" fill="rgba(15, 23, 42, 0.14)" />
        </g>
      </svg>
    </div>
  );
}
