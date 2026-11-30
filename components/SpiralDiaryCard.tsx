"use client";

import React, { useState } from "react";

interface SpiralDiaryCardProps {
  children: React.ReactNode;
  ringCount?: number;
  className?: string;
  bodyClassName?: string;
  showTearLine?: boolean;
}

/**
 * Clean single top-spiral diary card with uniformly rounded corners,
 * animated metallic twin-wire coils on hover, punched holes, top dashed divider,
 * and elevated hover shadow.
 */
export default function SpiralDiaryCard({
  children,
  ringCount = 12,
  className = "",
  bodyClassName = "pt-11 sm:pt-12 pb-9 sm:pb-11 px-7 sm:px-10",
  showTearLine = true,
}: SpiralDiaryCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`group relative pt-4 h-full ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Clean Single Top-Spiral Card */}
      <div
        className="relative z-10 h-full overflow-visible bg-white transition-all duration-300 ease-out"
        style={{
          borderRadius: "24px",
          backgroundColor: "#ffffff",
          borderWidth: "2px",
          borderStyle: "solid",
          borderColor: hovered ? "#8ac63c" : "rgba(138, 198, 60, 0.8)",
          transform: hovered ? "translateY(-6px)" : "translateY(0px)",
          boxShadow: hovered
            ? "0 24px 50px -8px rgba(23, 88, 131, 0.22), 0 14px 28px -6px rgba(138, 198, 60, 0.30)"
            : "0 10px 26px -6px rgba(15, 23, 42, 0.09), 0 4px 12px -4px rgba(15, 23, 42, 0.05)",
        }}
      >
        {/* Top Metallic Twin-Wire Spiral Binding Row (ripples cleanly left-to-right on hover) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 inset-x-5 sm:inset-x-8 flex items-start justify-between z-20"
        >
          {Array.from({ length: ringCount }).map((_, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center transition-transform duration-300 ease-out ${
                ringCount > 10 && idx % 2 === 1 ? "hidden sm:flex" : "flex"
              }`}
              style={{
                transitionDelay: `${idx * 28}ms`,
                transform: hovered ? "translateY(-5px)" : "translateY(0px)",
              }}
            >
              <div
                className="flex gap-[2px] transition-transform duration-300 ease-out"
                style={{
                  transitionDelay: `${idx * 28}ms`,
                  transform: hovered
                    ? "rotate(6deg) scaleY(1.08)"
                    : "rotate(0deg) scaleY(1)",
                }}
              >
                <span
                  className="w-[4px] h-[22px] rounded-full shadow-sm"
                  style={{
                    background: hovered
                      ? "linear-gradient(180deg, #cbd5e1 0%, #475569 45%, #1e293b 85%, #94a3b8 100%)"
                      : "linear-gradient(180deg, #94a3b8 0%, #334155 48%, #0f172a 85%, #64748b 100%)",
                  }}
                />
                <span
                  className="w-[4px] h-[22px] rounded-full shadow-sm"
                  style={{
                    background: hovered
                      ? "linear-gradient(180deg, #e2e8f0 0%, #64748b 45%, #334155 85%, #94a3b8 100%)"
                      : "linear-gradient(180deg, #cbd5e1 0%, #475569 48%, #1e293b 85%, #64748b 100%)",
                  }}
                />
              </div>
              <span
                className="-mt-[6px] w-3.5 h-3.5 rounded-full shadow-inner transition-all duration-300 ease-out"
                style={{
                  transitionDelay: `${idx * 28}ms`,
                  backgroundColor: hovered ? "#e6f5d0" : "#dce4d3",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: hovered ? "#8ac63c" : "rgba(23, 88, 131, 0.4)",
                  transform: hovered ? "scale(1.12)" : "scale(1)",
                }}
              />
            </div>
          ))}
        </div>

        <div className={bodyClassName}>
          {showTearLine && (
            <div
              className="w-full border-b border-dashed mb-6 transition-colors duration-300"
              style={{
                borderColor: hovered
                  ? "rgba(138, 198, 60, 0.45)"
                  : "rgba(23, 88, 131, 0.20)",
              }}
            />
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
