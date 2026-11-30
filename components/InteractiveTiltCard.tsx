"use client";

import React, { useState } from "react";

interface InteractiveTiltCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  variant?: "white" | "green-gradient";
  onClick?: () => void;
  revealed?: boolean;
  delayMs?: number;
}

/**
 * Homepage-consistent chamfered card with pointer-tracking 3D tilt,
 * radial green glow, prominent dark border, and black elevation shadow.
 */
export default function InteractiveTiltCard({
  children,
  className = "",
  style,
  variant = "white",
  onClick,
  revealed = true,
  delayMs = 0,
}: InteractiveTiltCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 9,
      ry: (x - 0.5) * 9,
      gx: x * 100,
      gy: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const gradientBg =
    variant === "green-gradient"
      ? tilt.active
        ? "linear-gradient(135deg, #ffffff 0%, #eef8dd 55%, #d5eeaf 100%)"
        : "linear-gradient(135deg, #ffffff 0%, #f4fae9 55%, #e1f3c6 100%)"
      : undefined;

  return (
    <div
      className={`h-full transition-all duration-700 ease-out ${
        revealed ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-[0.96]"
      }`}
      style={{ transitionDelay: `${delayMs}ms`, perspective: "1000px" }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        className={`group relative h-full overflow-hidden rounded-tl-[28px] rounded-br-[28px] rounded-tr-[10px] rounded-bl-[10px] transition-all duration-200 ease-out ${className}`}
        style={{
          backgroundColor: "#ffffff",
          borderWidth: "2px",
          borderStyle: "solid",
          borderColor: tilt.active ? "rgba(138, 198, 60, 0.95)" : "rgba(23, 88, 131, 0.4)",
          boxShadow: tilt.active
            ? "0 24px 44px -8px rgba(0, 0, 0, 0.28), 0 10px 20px -6px rgba(0, 0, 0, 0.16)"
            : "0 10px 26px -4px rgba(0, 0, 0, 0.15), 0 4px 10px -2px rgba(0, 0, 0, 0.08)",
          ...(gradientBg ? { backgroundImage: gradientBg } : {}),
          transform: tilt.active
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-6px)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px)",
          ...style,
        }}
      >
        {/* Subtle cursor-tracking sunlit green glow */}
        <div
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(138, 198, 60, 0.16), transparent 70%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
}
