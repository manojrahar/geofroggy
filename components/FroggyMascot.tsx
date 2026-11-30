"use client";

import React, { useEffect, useId, useState } from "react";
import Image from "next/image";
import {
  playFrogRibbit,
  playHappyJump,
  playTongueSnap,
  unlockAudio,
} from "@/lib/soundEffects";

export type FroggyVariant = "classic" | "traveller" | "umbrella";

interface FroggyMascotProps {
  variant?: FroggyVariant;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  className?: string;
  label?: string;
  onClick?: () => void;
  autoJump?: boolean;
  catchInsect?: boolean;
  tongueProgress?: number; // 0 to 1 external scroll-driven stretch
  externalSpeech?: string | null;
}

const sizeMap = {
  sm: 72,
  md: 96,
  lg: 132,
  xl: 168,
  "2xl": 200,
};

export default function FroggyMascot({
  size = "md",
  className = "",
  label,
  onClick,
  autoJump = false,
  catchInsect = true,
  tongueProgress = 0,
  externalSpeech = null,
}: FroggyMascotProps) {
  const uid = useId().replace(/:/g, "");
  const [hopping, setHopping] = useState(false);
  const [rollingPhase, setRollingPhase] = useState(0);
  const [blinkPhase, setBlinkPhase] = useState(0);
  const [idleMouthPhase, setIdleMouthPhase] = useState(0);
  const [speechText, setSpeechText] = useState<string | null>(null);
  const px = sizeMap[size];

  // Smooth unroll & snap-back tongue animation on tap
  useEffect(() => {
    if (!hopping) return;
    let frame = 0;
    const start = performance.now();
    const duration = 820;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const val =
        t < 0.44
          ? t / 0.44
          : t < 0.64
          ? 1
          : Math.max(0, 1 - (t - 0.64) / 0.36);
      setRollingPhase(val);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setRollingPhase(0);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [hopping]);

  // Natural periodic eye blink animation (~every 3.2s)
  useEffect(() => {
    let raf = 0;
    let timeoutId: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const runBlink = (isDouble = false) => {
      if (cancelled) return;
      const start = performance.now();
      const duration = 220;

      const step = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / duration);
        // Quick close and slightly gentler open
        const phase = t < 0.45 ? t / 0.45 : Math.max(0, 1 - (t - 0.45) / 0.55);
        setBlinkPhase(phase);
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          setBlinkPhase(0);
          if (isDouble) {
            timeoutId = setTimeout(() => runBlink(false), 110);
          } else {
            timeoutId = setTimeout(() => runBlink(Math.random() < 0.35), 2900);
          }
        }
      };

      raf = requestAnimationFrame(step);
    };

    timeoutId = setTimeout(() => runBlink(true), 1200);
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Periodic cheerful mouth-open animation while resting (~every 4.2s)
  useEffect(() => {
    let raf = 0;
    let timeoutId: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const runCroak = () => {
      if (cancelled) return;
      const start = performance.now();
      const duration = 680;

      const step = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / duration);
        const phase = Math.sin(t * Math.PI);
        setIdleMouthPhase(phase * 0.72);
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          setIdleMouthPhase(0);
          timeoutId = setTimeout(runCroak, 3600);
        }
      };

      raf = requestAnimationFrame(step);
    };

    timeoutId = setTimeout(runCroak, 2000);
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleTap = () => {
    unlockAudio();
    setHopping(true);
    setBlinkPhase(0.9);
    setSpeechText(catchInsect ? "Gulp! Ribbit!" : "Ribbit!");

    if (catchInsect) {
      playTongueSnap();
      setTimeout(() => playFrogRibbit(), 220);
    } else {
      playHappyJump();
      setTimeout(() => playFrogRibbit(), 150);
    }

    setTimeout(() => setBlinkPhase(0), 180);
    setTimeout(() => setHopping(false), 860);
    setTimeout(() => setSpeechText(null), 1300);

    onClick?.();
  };

  const activeProgress = Math.max(
    rollingPhase,
    Math.min(1, Math.max(0, tongueProgress))
  );

  // Mouth opens wide during tongue extension or gentle periodic croak
  const mouthOpen = Math.min(1, Math.max(idleMouthPhase, activeProgress * 3.2));
  const jawDrop = 17.5 * mouthOpen;

  // Coordinates calibrated to unflipped cute-frog.png (facing TOP-RIGHT) with longer diagonal reach
  const mouthX = 113;
  const mouthY = 76.5 + jawDrop * 0.42;
  const beeX = 216;
  const beeY = 14;
  const tipX = mouthX + (beeX - mouthX) * activeProgress;
  const tipY = mouthY + (beeY - mouthY) * activeProgress;
  const ctrlX = mouthX + (beeX - mouthX) * activeProgress * 0.52;
  const ctrlY = mouthY - 14 * Math.sin(activeProgress * Math.PI);

  // Calibrated left & right eye ellipses on unflipped cute-frog.png
  const leftEye = { cx: 80, cy: 50.2, rx: 12.2, ry: 11.8 };
  const rightEye = { cx: 128.5, cy: 48.2, rx: 6.9, ry: 10.2 };

  const leftLidClipId = `${uid}-left-eye`;
  const rightLidClipId = `${uid}-right-eye`;
  const mouthClipId = `${uid}-mouth-cavity`;
  const lidGradId = `${uid}-lid-grad`;
  const cavityGradId = `${uid}-cavity-grad`;

  const mouthPath = `M 81.5 72.2 Q 108 79.8 134.8 70.6 Q 108 ${(79.8 + jawDrop).toFixed(1)} 81.5 72.2 Z`;
  const lowerLipPath = `M 82 72.8 Q 108 ${(80.5 + jawDrop).toFixed(1)} 134.5 71`;

  return (
    <button
      type="button"
      data-frog-sound="true"
      onClick={handleTap}
      aria-label={label || "GeoFroggy"}
      className={`group relative inline-flex flex-col items-center justify-center focus:outline-none select-none cursor-pointer ${
        hopping
          ? "animate-frog-super-hop"
          : autoJump
          ? "animate-frog-idle-hop"
          : ""
      } ${className}`}
    >
      {/* Floating Gulp / Ribbit reaction pill */}
      {(speechText || externalSpeech) && (
        <span className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-secondary text-white font-display text-[11.5px] font-bold shadow-md whitespace-nowrap z-20 animate-bounce">
          {speechText || externalSpeech}
        </span>
      )}

      <div
        className="relative transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2"
        style={{ width: px, height: px }}
      >
        <Image
          src="/website-images/cute-frog.png"
          alt="Cute green tree frog"
          width={px}
          height={px}
          className="w-full h-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)]"
          priority
        />

        {/* Animated Eyes Blink + Open Mouth + Tongue + Top-Right Bee SVG Overlay */}
        <svg
          viewBox="0 0 180 180"
          className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <clipPath id={leftLidClipId}>
              <ellipse cx={leftEye.cx} cy={leftEye.cy} rx={leftEye.rx} ry={leftEye.ry} />
            </clipPath>
            <clipPath id={rightLidClipId}>
              <ellipse cx={rightEye.cx} cy={rightEye.cy} rx={rightEye.rx} ry={rightEye.ry} />
            </clipPath>
            <clipPath id={mouthClipId}>
              <path d={mouthPath} />
            </clipPath>
            <linearGradient id={lidGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9CD04A" />
              <stop offset="65%" stopColor="#85BD3B" />
              <stop offset="100%" stopColor="#659922" />
            </linearGradient>
            <linearGradient id={cavityGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B0A1D" />
              <stop offset="100%" stopColor="#6E1839" />
            </linearGradient>
          </defs>

          {/* Animated Blinking Upper Eyelids (matching green skin over eye sockets) */}
          {blinkPhase > 0.02 && (
            <g>
              {/* Left Eye Blink */}
              <g clipPath={`url(#${leftLidClipId})`}>
                <rect
                  x={leftEye.cx - leftEye.rx - 1}
                  y={leftEye.cy - leftEye.ry - 1}
                  width={leftEye.rx * 2 + 2}
                  height={(leftEye.ry * 2 + 2) * blinkPhase}
                  fill={`url(#${lidGradId})`}
                />
                <path
                  d={`M ${leftEye.cx - leftEye.rx - 1} ${(
                    leftEye.cy - leftEye.ry + (leftEye.ry * 2) * blinkPhase
                  ).toFixed(1)} Q ${leftEye.cx} ${(
                    leftEye.cy - leftEye.ry + (leftEye.ry * 2) * blinkPhase + 2.6 * blinkPhase
                  ).toFixed(1)} ${leftEye.cx + leftEye.rx + 1} ${(
                    leftEye.cy - leftEye.ry + (leftEye.ry * 2) * blinkPhase
                  ).toFixed(1)}`}
                  stroke="#3B6210"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              {/* Right Eye Blink */}
              <g clipPath={`url(#${rightLidClipId})`}>
                <rect
                  x={rightEye.cx - rightEye.rx - 1}
                  y={rightEye.cy - rightEye.ry - 1}
                  width={rightEye.rx * 2 + 2}
                  height={(rightEye.ry * 2 + 2) * blinkPhase}
                  fill={`url(#${lidGradId})`}
                />
                <path
                  d={`M ${rightEye.cx - rightEye.rx - 1} ${(
                    rightEye.cy - rightEye.ry + (rightEye.ry * 2) * blinkPhase
                  ).toFixed(1)} Q ${rightEye.cx} ${(
                    rightEye.cy - rightEye.ry + (rightEye.ry * 2) * blinkPhase + 2.2 * blinkPhase
                  ).toFixed(1)} ${rightEye.cx + rightEye.rx + 1} ${(
                    rightEye.cy - rightEye.ry + (rightEye.ry * 2) * blinkPhase
                  ).toFixed(1)}`}
                  stroke="#3B6210"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </g>
          )}

          {/* Animated Open Mouth Cavity + Inner Pink Tongue */}
          {mouthOpen > 0.04 && (
            <g>
              <path d={mouthPath} fill={`url(#${cavityGradId})`} />
              <g clipPath={`url(#${mouthClipId})`}>
                <ellipse
                  cx={110}
                  cy={77.5 + jawDrop * 0.65}
                  rx={12.5}
                  ry={2.2 + 4.4 * mouthOpen}
                  fill="#F472B6"
                />
                <ellipse
                  cx={109}
                  cy={76.8 + jawDrop * 0.6}
                  rx={7.5}
                  ry={1 + 2.1 * mouthOpen}
                  fill="#FBCFE8"
                  fillOpacity="0.65"
                />
              </g>
              <path
                d={lowerLipPath}
                stroke="#F2E4C4"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}

          {/* Smooth Elastic Pink Tongue Shooting Up-Right to the Bee */}
          {activeProgress > 0.03 && (
            <g>
              <path
                d={`M${mouthX} ${mouthY.toFixed(1)}Q${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`}
                stroke="#F472B6"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <path
                d={`M${mouthX} ${mouthY.toFixed(1)}Q${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`}
                stroke="#FBCFE8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeOpacity="0.75"
              />
              <circle
                cx={tipX}
                cy={tipY}
                r={4.2 + 2.2 * activeProgress}
                fill="#EC4899"
                stroke="#DB2777"
                strokeWidth="1"
              />
            </g>
          )}

          {/* Cute Striped Bee Buzzing in Top-Right Gaze */}
          {catchInsect && activeProgress < 0.94 && (
            <g transform={`translate(${beeX}, ${beeY})`}>
              <g className={activeProgress <= 0.05 ? "animate-fly-buzz" : ""}>
                {/* Translucent wings */}
                <ellipse
                  cx="-2.5"
                  cy="-6"
                  rx="4.8"
                  ry="2.6"
                  transform="rotate(-25 -2.5 -6)"
                  fill="#E0F2FE"
                  stroke="#38BDF8"
                  strokeWidth="0.9"
                />
                <ellipse
                  cx="3.5"
                  cy="-6"
                  rx="4.8"
                  ry="2.6"
                  transform="rotate(25 3.5 -6)"
                  fill="#E0F2FE"
                  stroke="#38BDF8"
                  strokeWidth="0.9"
                />
                {/* Yellow bee body */}
                <ellipse
                  cx="0"
                  cy="0"
                  rx="6.5"
                  ry="4.5"
                  fill="#FACC15"
                  stroke="#854D0E"
                  strokeWidth="1"
                />
                {/* Black bee stripes */}
                <path d="M-2 -4.2V4.2M2 -4.2V4.2" stroke="#1E293B" strokeWidth="1.8" />
                {/* Cute eye */}
                <circle cx="-3.8" cy="-1" r="0.9" fill="#0F172A" />
              </g>
            </g>
          )}
        </svg>
      </div>

      {label && (
        <span className="mt-1 px-2.5 py-0.5 rounded-full bg-primary text-white text-[11px] font-display font-semibold shadow-sm whitespace-nowrap">
          {label}
        </span>
      )}
    </button>
  );
}
