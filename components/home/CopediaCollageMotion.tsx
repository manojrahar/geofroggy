"use client";

import React from "react";
import Image from "next/image";

/**
 * Keeps the authentic Copedia scrapbook collage completely untouched while adding
 * subtle, painterly watercolor ocean ripples gently moving across the kraft world map.
 */
export default function CopediaCollageMotion() {
  return (
    <div className="relative w-full max-w-[540px] select-none">
      <div className="relative w-full aspect-[607/462]">
        <Image
          src="/website-images/culture.png"
          alt="Culture in Your Inbox"
          width={607}
          height={462}
          className="w-full h-auto object-contain drop-shadow-[0_14px_28px_rgba(23,88,131,0.12)]"
          priority
        />

        {/* Soft watercolor ocean wash & delicate ink wave ripples inside open notebook map */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <svg
            viewBox="0 0 607 462"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <clipPath id="copedia-map-clip">
                <path d="M266 259 Q414 236 561 215 L590 410 Q441 434 292 454 Z" />
              </clipPath>
              <linearGradient id="paper-ocean-tint" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#67b7dc" stopOpacity="0.16" />
                <stop offset="50%" stopColor="#3b97c9" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#1e6b9c" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="paper-ocean-current" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="50%" stopColor="#7cc8eb" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g clipPath="url(#copedia-map-clip)" style={{ mixBlendMode: "multiply" }}>
              {/* Soft ocean watercolor tint blending naturally into kraft parchment */}
              <rect x="262" y="212" width="332" height="246" fill="url(#paper-ocean-tint)" />

              {/* Gentle slow-drifting tide shimmer across the oceans */}
              <rect x="260" y="214" width="130" height="244" fill="url(#paper-ocean-current)">
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  from="-110 0"
                  to="350 0"
                  dur="9s"
                  repeatCount="indefinite"
                />
              </rect>

              {/* Subtle hand-drawn style ocean wave ripples across Atlantic, Pacific & Indian oceans */}
              {[
                [308, 336],
                [384, 368],
                [462, 378],
                [536, 354],
                [398, 294],
                [488, 272],
              ].map(([wx, wy], i) => (
                <path
                  key={`ripple-${i}`}
                  d={`M${wx - 9} ${wy} Q${wx - 4.5} ${wy - 2.6} ${wx} ${wy} T${wx + 9} ${wy}`}
                  fill="none"
                  stroke="#1c6492"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                >
                  <animate
                    attributeName="opacity"
                    values="0.08;0.34;0.08"
                    dur={`${3.4 + i * 0.45}s`}
                    repeatCount="indefinite"
                  />
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values="-2.5 0;2.5 -0.8;-2.5 0"
                    dur={`${3.8 + i * 0.4}s`}
                    repeatCount="indefinite"
                  />
                </path>
              ))}
              <path id="copedia-flight" d="M352 306 Q383 260 438 292" fill="none" stroke="#175883" strokeWidth="1.8" strokeDasharray="3 5" />
              <g className="motion-reduce:hidden">
                <path d="M11 0 L-7 -7 L-5 -2 L-10 0 L-5 2 L-7 7Z" fill="#175883" stroke="#fff5dd" strokeWidth="1.2" strokeLinejoin="round" />
                <animateMotion dur="6s" repeatCount="indefinite" rotate="auto" keyPoints="0;0;1;1" keyTimes="0;.08;.88;1" calcMode="linear">
                  <mpath href="#copedia-flight" />
                </animateMotion>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
