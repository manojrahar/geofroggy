"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  playFrogRibbit,
  playTongueSnap,
  playTongueStretch,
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
  tongueProgress?: number;
  strikeTrigger?: number;
  externalSpeech?: string | null;
}

const sizeMap = {
  sm: 72,
  md: 96,
  lg: 132,
  xl: 168,
  "2xl": 200,
};

function easeOutCubic(x: number) {
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutQuad(x: number) {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

export default function FroggyMascot({
  size = "md",
  className = "",
  label,
  onClick,
  autoJump = false,
  catchInsect = true,
  tongueProgress = 0,
  strikeTrigger = 0,
  externalSpeech = null,
}: FroggyMascotProps) {
  const uid = useId().replace(/:/g, "");

  const [strikeRunId, setStrikeRunId] = useState(0);
  const [striking, setStriking] = useState(false);
  const [strikeReach, setStrikeReach] = useState(0);
  const [strikeMouth, setStrikeMouth] = useState(0);
  const [beeCaught, setBeeCaught] = useState(false);
  const [catchPop, setCatchPop] = useState(0);
  const [beeOpacity, setBeeOpacity] = useState(1);

  const [blinkPhase, setBlinkPhase] = useState(0);
  const [idleMouthPhase, setIdleMouthPhase] = useState(0);
  const [speechText, setSpeechText] = useState<string | null>(null);
  const lastTriggerRef = useRef(0);
  const px = sizeMap[size];

  const launchStrike = (withSpeech: string | null) => {
    setStriking(true);
    setBeeCaught(false);
    setBeeOpacity(1);
    setCatchPop(0);
    if (withSpeech) setSpeechText(withSpeech);
    setStrikeRunId((n) => n + 1);
  };

  useEffect(() => {
    if (strikeTrigger > 0 && strikeTrigger !== lastTriggerRef.current) {
      lastTriggerRef.current = strikeTrigger;
      launchStrike(null);
    }
  }, [strikeTrigger]);

  // Smooth 60fps 1.45s catch sequence: mouth opens -> slender tongue lashes -> grabs bee -> reels in -> swallow & blink
  useEffect(() => {
    if (strikeRunId === 0) return;
    let raf = 0;
    let respawnTimer: ReturnType<typeof setTimeout> | null = null;
    let speechTimer: ReturnType<typeof setTimeout> | null = null;
    let snapPlayed = false;
    let caughtFlag = false;
    const start = performance.now();
    const duration = 1450;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);

      let mouthVal = 0;
      if (t < 0.18) {
        mouthVal = easeOutCubic(t / 0.18);
      } else if (t < 0.88) {
        mouthVal = 1;
      } else {
        mouthVal = Math.max(0, 1 - easeInOutQuad((t - 0.88) / 0.12));
      }
      setStrikeMouth(mouthVal);

      let reachVal = 0;
      if (t < 0.14) {
        reachVal = 0;
      } else if (t < 0.52) {
        reachVal = easeOutCubic((t - 0.14) / 0.38);
      } else if (t < 0.64) {
        reachVal = 1;
        if (!caughtFlag) {
          caughtFlag = true;
          setBeeCaught(true);
        }
        if (!snapPlayed) {
          snapPlayed = true;
          playTongueSnap();
        }
        setCatchPop(Math.sin(((t - 0.52) / 0.12) * Math.PI));
      } else if (t < 0.90) {
        setCatchPop(0);
        reachVal = Math.max(0, 1 - easeInOutQuad((t - 0.64) / 0.26));
      } else {
        reachVal = 0;
        if (caughtFlag) {
          setBeeOpacity(0);
        }
      }
      setStrikeReach(reachVal);

      if (t >= 0.89 && t <= 0.99) {
        setBlinkPhase(Math.sin(((t - 0.89) / 0.1) * Math.PI));
      }

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setStriking(false);
        setStrikeReach(0);
        setStrikeMouth(0);
        setBeeCaught(false);
        setCatchPop(0);
        setBlinkPhase(0);
        speechTimer = setTimeout(() => setSpeechText(null), 500);
        respawnTimer = setTimeout(() => setBeeOpacity(1), 450);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (respawnTimer) clearTimeout(respawnTimer);
      if (speechTimer) clearTimeout(speechTimer);
    };
  }, [strikeRunId]);

  // Crisp cheerful blink (~135ms every ~4.6s so bright eyes stay wide-awake)
  useEffect(() => {
    let raf = 0;
    let timeoutId: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const runBlink = () => {
      if (cancelled) return;
      const start = performance.now();
      const duration = 135;

      const step = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / duration);
        const phase = t < 0.45 ? t / 0.45 : Math.max(0, 1 - (t - 0.45) / 0.55);
        setBlinkPhase(phase);
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          setBlinkPhase(0);
          timeoutId = setTimeout(runBlink, 4600);
        }
      };

      raf = requestAnimationFrame(step);
    };

    timeoutId = setTimeout(runBlink, 3600);
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Periodic gentle open-mouth croak while resting
  useEffect(() => {
    let raf = 0;
    let timeoutId: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const runCroak = () => {
      if (cancelled) return;
      const start = performance.now();
      const duration = 700;

      const step = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / duration);
        setIdleMouthPhase(Math.sin(t * Math.PI) * 0.62);
        if (t < 1) {
          raf = requestAnimationFrame(step);
        } else {
          setIdleMouthPhase(0);
          timeoutId = setTimeout(runCroak, 3800);
        }
      };

      raf = requestAnimationFrame(step);
    };

    timeoutId = setTimeout(runCroak, 2100);
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleTap = () => {
    unlockAudio();
    playTongueStretch();
    setTimeout(() => playFrogRibbit(), 800);
    launchStrike(catchInsect ? "Gulp! Ribbit!" : "Ribbit!");
    onClick?.();
  };

  const activeReach = Math.max(
    strikeReach,
    Math.min(1, Math.max(0, tongueProgress))
  );
  const mouthOpen = Math.min(1, Math.max(idleMouthPhase, strikeMouth, activeReach * 2.5));
  const jawDrop = 21.0 * mouthOpen;

  // Slender tongue root deep INSIDE the dark mouth throat so it never overhangs bottom lip
  const rootX = 104.5;
  const rootY = 79.0 + jawDrop * 0.21;
  const beeHomeX = 212.0;
  const beeHomeY = 18.0;

  // Cubic S-curve Bezier gliding cleanly over lower lip without touching right cheek
  const tipX = rootX + (beeHomeX - rootX) * activeReach;
  const tipY = rootY + (beeHomeY - rootY) * activeReach;
  const c1X = rootX + 41.0 * activeReach;
  const c1Y = rootY + 3.2 * activeReach;
  const c2X = tipX - 38.0 * activeReach;
  const c2Y = tipY + 26.0 * activeReach;

  // Sleek slender tapered ribbon polygon (half-width ~2.9 at root -> ~1.15 mid -> rounded tip)
  const buildSlenderTonguePath = () => {
    const segs = 20;
    const topPts: string[] = [];
    const botPts: string[] = [];

    for (let s = 0; s <= segs; s++) {
      const u = s / segs;
      const mu = 1 - u;
      const px0 =
        mu * mu * mu * rootX +
        3 * mu * mu * u * c1X +
        3 * mu * u * u * c2X +
        u * u * u * tipX;
      const py0 =
        mu * mu * mu * rootY +
        3 * mu * mu * u * c1Y +
        3 * mu * u * u * c2Y +
        u * u * u * tipY;
      const tx =
        3 * mu * mu * (c1X - rootX) +
        6 * mu * u * (c2X - c1X) +
        3 * u * u * (tipX - c2X);
      const ty =
        3 * mu * mu * (c1Y - rootY) +
        6 * mu * u * (c2Y - c1Y) +
        3 * u * u * (tipY - c2Y);
      const len = Math.hypot(tx, ty) || 1;
      const nx = -ty / len;
      const ny = tx / len;

      const hw = 1.65 * Math.pow(1 - u, 1.45) + 1.15 + (u > 0.85 ? (u - 0.85) * 2.8 : 0);
      topPts.push(`${(px0 + nx * hw).toFixed(1)},${(py0 + ny * hw).toFixed(1)}`);
      botPts.unshift(`${(px0 - nx * hw).toFixed(1)},${(py0 - ny * hw).toFixed(1)}`);
    }

    const backArcX = (rootX - 3.2).toFixed(1);
    const backArcY = (rootY + 0.2).toFixed(1);
    return `M ${topPts.join(" L ")} L ${botPts.join(" L ")} Q ${backArcX},${backArcY} ${topPts[0]} Z`;
  };

  const tipAngle = (Math.atan2(tipY - c2Y, tipX - c2X) * 180) / Math.PI;
  const beeX = beeCaught ? tipX : beeHomeX;
  const beeY = beeCaught ? tipY : beeHomeY;

  // Calibrated left & right inner eyeball sockets (stay strictly below pale green brow rim)
  const leftEye = { cx: 79.8, cy: 50.6, rx: 10.6, ry: 9.8 };
  const rightEye = { cx: 128.4, cy: 48.6, rx: 5.8, ry: 8.5 };

  const leftLidClipId = `${uid}-left-eye`;
  const rightLidClipId = `${uid}-right-eye`;
  const mouthClipId = `${uid}-mouth-cavity`;
  const lidGradId = `${uid}-lid-grad`;
  const cavityGradId = `${uid}-cavity-grad`;
  const tongueGradId = `${uid}-tongue-grad`;

  // Exact pixel-matched closed smile curve (hits y=77.7 at midpoint x=108 cleanly with smooth edges)
  const upperLipPath = "M 81.2 73.2 Q 108 82.9 133.2 71.8";
  const lowerLipEdgePath = `M 82 73.5 Q 109 ${(83.2 + jawDrop).toFixed(1)} 132.4 72.1`;
  const mouthPath = `${upperLipPath} Q 109 ${(82.9 + jawDrop).toFixed(1)} 81.2 73.2 Z`;

  const bodyPulse =
    mouthOpen > 0.05 && activeReach < 0.05
      ? `scale(${(1 + mouthOpen * 0.015).toFixed(3)})`
      : undefined;

  return (
    <button
      type="button"
      data-frog-sound="true"
      onClick={handleTap}
      aria-label={label || "GeoFroggy"}
      className={`group relative inline-flex flex-col items-center justify-center focus:outline-none select-none cursor-pointer ${className}`}
    >
      {/* Floating Gulp / Ribbit reaction pill */}
      {(speechText || externalSpeech) && (
        <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-secondary text-white font-display text-[11.5px] font-bold shadow-md whitespace-nowrap z-20 animate-bounce">
          {speechText || externalSpeech}
        </span>
      )}

      <div className="relative" style={{ width: px, height: px }}>
        {/* Grounded Ambient Elevation Shadow (anchors frog visibly on white backgrounds & shrinks subtly during hops) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[15%] right-[11%] bottom-[6.5%] h-[13%]"
        >
          <div
            className={`w-full h-full rounded-[100%] transition-all duration-300 group-hover:scale-90 group-hover:opacity-75 ${
              !striking && autoJump ? "animate-frog-shadow" : ""
            }`}
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(15, 28, 16, 0.36) 0%, rgba(15, 28, 16, 0.18) 50%, rgba(15, 28, 16, 0) 78%)",
              filter: "blur(3px)",
            }}
          />
        </div>

        {/* Hopping Stage + Subtle Hover Lift (keeps eyes/mouth/tongue SVG pixel-locked to body) */}
        <div
          className={`relative w-full h-full transition-transform duration-300 ${
            !striking ? "group-hover:-translate-y-1" : ""
          } ${!striking && autoJump ? "animate-frog-idle-hop" : ""}`}
        >
          {/* Frog Body + Blinking Eyes + Smooth Open Mouth + Slender Tongue */}
          <div
            className="relative w-full h-full transition-transform duration-150 ease-out"
            style={{ transform: bodyPulse, transformOrigin: "50% 80%" }}
          >
            <Image
              src="/website-images/cute-frog.png"
              alt="Cute green tree frog"
              width={px}
              height={px}
              className="w-full h-full object-contain"
              style={{
                filter:
                  "drop-shadow(0 2px 4px rgba(15, 36, 12, 0.20)) drop-shadow(0 10px 18px rgba(15, 23, 42, 0.28)) contrast(1.04) saturate(1.06)",
              }}
              priority
            />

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
                <stop offset="0%" stopColor="#7DBE32" />
                <stop offset="58%" stopColor="#5B9816" />
                <stop offset="100%" stopColor="#3B6909" />
              </linearGradient>
              <linearGradient id={cavityGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2A0412" />
                <stop offset="55%" stopColor="#550E28" />
                <stop offset="100%" stopColor="#7A183B" />
              </linearGradient>
              <linearGradient
                id={tongueGradId}
                gradientUnits="userSpaceOnUse"
                x1={rootX}
                y1={rootY}
                x2={tipX}
                y2={tipY}
              >
                <stop offset="0%" stopColor="#651030" />
                <stop offset="14%" stopColor="#DB2777" />
                <stop offset="55%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#F43F5E" />
              </linearGradient>
            </defs>

            {/* Animated Blinking Upper Eyelids */}
            {blinkPhase > 0.02 && (
              <g>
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

            {/* Pixel-Aligned Open Mouth with Soft Upper Shadow & Blended Lower Rim */}
            {mouthOpen > 0.04 && (
              <g>
                <path
                  d={mouthPath}
                  fill={`url(#${cavityGradId})`}
                  strokeLinejoin="round"
                />
                {/* Soft inner resting tongue cushion */}
                <g clipPath={`url(#${mouthClipId})`}>
                  <ellipse
                    cx={107.5}
                    cy={79.0 + jawDrop * 0.48}
                    rx={11.5}
                    ry={1.8 + 2.8 * mouthOpen}
                    fill="#DB2777"
                  />
                  <ellipse
                    cx={107}
                    cy={78.5 + jawDrop * 0.44}
                    rx={6.5}
                    ry={0.9 + 1.4 * mouthOpen}
                    fill="#F472B6"
                    fillOpacity="0.8"
                  />
                </g>
                {/* Soft olive upper-lip crease shadow blending into green snout */}
                <path
                  d={upperLipPath}
                  stroke="#365A0D"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeOpacity="0.65"
                  fill="none"
                />
                {/* Soft rounded cream lower-lip bevel blending into beige chin */}
                <path
                  d={lowerLipEdgePath}
                  stroke="#EBD8B2"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeOpacity="0.92"
                  fill="none"
                />
              </g>
            )}

            {/* Sleek Slender Tapered S-Curve Tongue Emerging Strictly Inside Open Mouth */}
            {activeReach > 0.03 && (
              <g>
                <path
                  d={`M${rootX} ${(rootY + 1.5).toFixed(1)} C${c1X.toFixed(1)} ${(
                    c1Y + 1.5
                  ).toFixed(1)}, ${c2X.toFixed(1)} ${(c2Y + 1.5).toFixed(1)}, ${tipX.toFixed(
                    1
                  )} ${(tipY + 1.5).toFixed(1)}`}
                  stroke="#0F172A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeOpacity="0.12"
                />
                <path d={buildSlenderTonguePath()} fill={`url(#${tongueGradId})`} />
                <path
                  d={`M${(rootX + 8 * activeReach).toFixed(1)} ${(rootY + 0.5).toFixed(
                    1
                  )} C${c1X.toFixed(1)} ${c1Y.toFixed(1)}, ${c2X.toFixed(1)} ${c2Y.toFixed(
                    1
                  )}, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`}
                  stroke="#FCE7F3"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeOpacity="0.55"
                />
                <g
                  transform={`translate(${tipX.toFixed(1)}, ${tipY.toFixed(
                    1
                  )}) rotate(${tipAngle.toFixed(1)})`}
                >
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={4.0 + 1.1 * activeReach}
                    ry={3.0 + 0.8 * activeReach}
                    fill="#F43F5E"
                    stroke="#BE123C"
                    strokeWidth="0.8"
                  />
                  <ellipse cx="0.8" cy="-0.9" rx="1.8" ry="0.9" fill="#FCE7F3" fillOpacity="0.72" />
                </g>
              </g>
            )}
          </svg>
          </div>
        </div>

        {/* Independent Overlay SVG for Hovering Top-Right Bee & Catch Impact Sparkles */}
        <svg
          viewBox="0 0 180 180"
          className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {catchPop > 0.05 && (
            <g transform={`translate(${beeHomeX}, ${beeHomeY})`} opacity={catchPop}>
              <circle
                cx="0"
                cy="0"
                r={8 + (1 - catchPop) * 8}
                stroke="#FACC15"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx="-8" cy="-6" r="1.4" fill="#FDE047" />
              <circle cx="9" cy="-4" r="1.4" fill="#8AC63C" />
              <circle cx="4" cy="8" r="1.2" fill="#F472B6" />
            </g>
          )}

          {catchInsect && beeOpacity > 0 && (
            <g
              transform={`translate(${beeX.toFixed(1)}, ${beeY.toFixed(1)}) scale(${
                beeCaught ? (0.85 + 0.15 * activeReach).toFixed(2) : "1"
              })`}
              opacity={beeOpacity}
              style={{ transition: "opacity 0.25s ease" }}
            >
              <g className={!beeCaught && activeReach <= 0.04 ? "animate-fly-buzz" : ""}>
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
                <ellipse
                  cx="0"
                  cy="0"
                  rx="6.5"
                  ry="4.5"
                  fill="#FACC15"
                  stroke="#854D0E"
                  strokeWidth="1"
                />
                <path d="M-2 -4.2V4.2M2 -4.2V4.2" stroke="#1E293B" strokeWidth="1.8" />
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
