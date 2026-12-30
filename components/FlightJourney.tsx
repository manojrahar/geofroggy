"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface SmokePuff {
  docX: number;
  docY: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  startR: number;
  endR: number;
  opacity: number;
  seed: number;
}

const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => {
  const n = clamp(t);
  return n * n * (3 - 2 * n);
};

// Bounds in the 900 x 675 design space of /explorer/journey.png
const WALK_STEPS = [
  [42, 4, 153, 211],
  [275, 4, 126, 211],
  [511, 4, 109, 211],
  [720, 4, 138, 211],
  [38, 228, 158, 213],
  [275, 228, 128, 213],
  [509, 228, 111, 213],
  [722, 228, 135, 213],
] as const;
const BAG_BOUNDS = [47, 468, 134, 190] as const;
const PILOT_BOUNDS = [259, 462, 158, 198] as const;
const AIRCRAFT_BOUNDS = [453, 457, 432, 212] as const;

function drawJourneySprite(
  ctx: CanvasRenderingContext2D,
  sheet: HTMLImageElement,
  bounds: readonly [number, number, number, number],
  x: number,
  y: number,
  height: number,
  rotation = 0,
  flip = false,
) {
  const [sx, sy, sw, sh] = bounds;
  const width = (height * sw) / sh;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(
    sheet,
    (sx * sheet.width) / 900,
    (sy * sheet.height) / 675,
    (sw * sheet.width) / 900,
    (sh * sheet.height) / 675,
    -width / 2,
    -height / 2,
    width,
    height,
  );
  ctx.restore();
}

function drawWavingHeroFrog(
  ctx: CanvasRenderingContext2D,
  heroWaveImg: HTMLImageElement,
  feetX: number,
  feetY: number,
  charH: number,
  time: number,
  elapsed: number,
) {
  // Artwork coordinates in the waving pose. Overlap the wrist inside the palm.
  const scale = charH / 330;
  const progress = clamp(elapsed / 680);
  const hop = 4 * progress * (1 - progress);
  const wave = Math.sin(elapsed * 0.014) * (elapsed < 1850 ? 0.29 * Math.sin(Math.PI * elapsed / 1850) : 0);
  ctx.save();
  ctx.translate(feetX, feetY - hop * charH * 0.28);
  ctx.rotate(Math.sin(time * 0.003) * 0.023 - hop * 0.09);
  ctx.scale(scale, scale);
  ctx.translate(-108, -330);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(216, 0);
  ctx.lineTo(216, 65);
  ctx.lineTo(161, 65);
  ctx.lineTo(154, 110);
  ctx.quadraticCurveTo(185, 101, 182, 130);
  ctx.lineTo(216, 147);
  ctx.lineTo(216, 330);
  ctx.lineTo(0, 330);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(heroWaveImg, 0, 0, 216, 330);
  ctx.restore();

  ctx.save();
  ctx.translate(173, 116);
  ctx.rotate(wave);
  ctx.translate(-173, -116);
  ctx.beginPath();
  ctx.moveTo(162, 63);
  ctx.lineTo(216, 63);
  ctx.lineTo(216, 127);
  ctx.lineTo(177, 126);
  ctx.quadraticCurveTo(157, 129, 161, 105);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(heroWaveImg, 0, 0, 216, 330);
  ctx.restore();

  if (elapsed < 1500) {
    ctx.strokeStyle = "#d5ff80";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.globalAlpha = Math.sin(Math.PI * elapsed / 1500);
    for (const x of [174, 192, 210]) {
      ctx.beginPath();
      ctx.moveTo(x, 59);
      ctx.lineTo(x + (x - 184) * 0.42, 46 - 9 * hop);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawShadow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  opacity: number,
) {
  if (opacity <= 0.01 || width <= 2) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(width, width * 0.14);
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  grad.addColorStop(0, `rgba(22, 34, 48, ${opacity.toFixed(3)})`);
  grad.addColorStop(1, "rgba(22, 34, 48, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

/**
 * Multi-pass curved flight driven by cumulative travel distance (`airTravelPx`) so scrolling
 * EITHER down or up always flies the plane forward nose-first and flips only off-screen.
 */
function sampleForwardCurve(
  airTravelPx: number,
  scrollY: number,
  startScroll: number,
  maxScroll: number,
  w: number,
  h: number,
  planeWidth: number,
  isHome: boolean,
  time: number,
) {
  const mobile = w < 640;
  const passSpan = mobile ? 1050 : 1450;
  const passFloat = Math.max(0, airTravelPx) / passSpan;
  const passIdx = Math.floor(passFloat);
  const p = passFloat - passIdx;

  // Even passes sweep Left -> Right (+1); Odd passes sweep Right -> Left (-1)
  const dir: 1 | -1 = passIdx % 2 === 0 ? 1 : -1;
  // Just past viewport edge so turns happen cleanly off-screen without long invisible gaps
  const offLeft = -planeWidth * 0.52;
  const offRight = w + planeWidth * 0.52;

  // Start Pass 0 visibly on screen (takeoff spot on Homepage, left sky on secondary pages)
  const startX =
    passIdx === 0
      ? isHome
        ? mobile
          ? w * 0.28
          : w * 0.32
        : mobile
          ? w * 0.18
          : w * 0.14
      : dir === 1
        ? offLeft
        : offRight;
  const endX = dir === 1 ? offRight : offLeft;
  const x = mix(startX, endX, p);

  // Vertical position tracks current page scroll depth gently with curved dive/climb arcs
  const docSpan = Math.max(1, maxScroll - startScroll);
  const sNorm = clamp((scrollY - startScroll) / docSpan);
  const topSafe = Math.max(132, h * 0.2);
  const bottomSafe = Math.max(topSafe + 120, h - (mobile ? 132 : 144));

  const baseAltitude = mix(topSafe + 24, bottomSafe - 24, sNorm);
  const swoopAmp = Math.min(62, h * 0.085) * (dir === 1 ? 1 : -1);
  const swoopArc = Math.sin(p * Math.PI * 1.5 - 0.2) * swoopAmp;
  const idleBob = Math.sin(time * 0.0015) * (mobile ? 6 : 10);

  const y = clamp(baseAltitude + swoopArc + idleBob, topSafe - 8, bottomSafe);
  const dyDp = Math.cos(p * Math.PI * 1.5 - 0.2) * (Math.PI * 1.5) * swoopAmp;
  const curveSlope = dyDp / Math.max(1, Math.abs(endX - startX));
  const pitch = clamp(Math.atan(curveSlope) * 0.8, -0.32, 0.32);

  return {
    x,
    y,
    docY: y + scrollY,
    dir,
    pitch,
    passIdx,
  };
}

export default function FlightJourney() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceQuery.matches) return;

    const isHome = pathname === "/";
    const flightTakeoffEnd = isHome ? 940 : 0;
    let disposed = false;
    let journeyReady = false;
    let lastFestival: string | undefined;
    let greetingStart = 0;
    let heroWaveReady = false;
    let rafId = 0;
    let width = 0;
    let height = 0;

    const journeySheet = new Image();
    const heroWaveImg = new Image();

    let storyScroll = window.scrollY;
    let prevStoryScroll = window.scrollY;
    let airTravelPx = isHome
      ? Math.max(0, window.scrollY - flightTakeoffEnd)
      : Math.max(0, window.scrollY);
    let lastPlanePos: { x: number; docY: number; passIdx: number } | null = null;
    let takeoffAnchor: { x: number; docY: number } | null = null;
    let lastWalkFrogX: number | null = null;
    let walkFacingLeft = true;
    let puffAccum = 0;
    let idlePuffTimer = 0;
    let lastTime = performance.now();

    const puffs: SmokePuff[] = [];

    const syncSize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w !== width || h !== height) {
        width = w;
        height = h;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const spawnPuff = (
      docX: number,
      docY: number,
      dir: 1 | -1,
      pitch: number,
      planeWidth: number,
      boost: number,
    ) => {
      const baseScale = planeWidth / 200;
      const backwardX = -dir * Math.cos(pitch);
      const backwardY = -Math.sin(pitch);
      const jitter = (Math.random() - 0.5) * 0.36;
      const cos = Math.cos(jitter);
      const sin = Math.sin(jitter);
      const speed = (16 + Math.random() * 12 + boost * 16) * baseScale;

      puffs.push({
        docX: docX + (Math.random() - 0.5) * 4 * baseScale,
        docY: docY + (Math.random() - 0.5) * 4 * baseScale,
        vx: (backwardX * cos - backwardY * sin) * speed,
        vy: (backwardX * sin + backwardY * cos) * speed - (6 + Math.random() * 6),
        age: 0,
        maxAge: 1.3 + Math.random() * 0.55,
        startR: (17 + Math.random() * 6) * baseScale,
        endR: (2.2 + Math.random() * 1.6) * baseScale,
        opacity: 0.44 + Math.random() * 0.12,
        seed: Math.random() * Math.PI * 2,
      });

      if (puffs.length > 150) {
        puffs.splice(0, puffs.length - 150);
      }
    };

    const drawLightDullSmoke = (scrollY: number) => {
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        const t = clamp(p.age / p.maxAge);
        if (t >= 1) continue;

        const vy = p.docY - scrollY;
        if (vy < -80 || vy > height + 80) continue;

        const radius =
          t < 0.08
            ? mix(p.startR * 0.82, p.startR, t / 0.08)
            : mix(p.startR, p.endR, Math.pow((t - 0.08) / 0.92, 1.08));

        const driftX = Math.sin(p.age * 4 + p.seed) * 4 * t;
        const px = p.docX + driftX;

        const alpha =
          p.opacity *
          Math.sin(Math.min(1, t * 8) * (Math.PI / 2)) *
          Math.pow(1 - t, 1.35);
        if (alpha <= 0.01) continue;

        const grad = ctx.createRadialGradient(
          px - radius * 0.15,
          vy - radius * 0.15,
          radius * 0.08,
          px,
          vy,
          radius,
        );
        grad.addColorStop(0, `rgba(164, 174, 186, ${(alpha * 0.72).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(194, 203, 213, ${(alpha * 0.5).toFixed(3)})`);
        grad.addColorStop(0.82, `rgba(218, 225, 233, ${(alpha * 0.2).toFixed(3)})`);
        grad.addColorStop(1, "rgba(228, 234, 240, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, vy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawSeaplane = (
      x: number,
      y: number,
      planeWidth: number,
      dir: 1 | -1,
      pitch: number,
      pilotAlpha: number,
      pilotSeatOffsetY: number,
      propSpin: number,
      travelNorm: number,
      groundDist: number,
      now: number,
    ) => {
      const scale = planeWidth / 432;
      const shadowOpacity = clamp(0.4 - groundDist * 0.0022, 0.12, 0.4);
      const shadowY = y + Math.min(58, 48 * scale + groundDist * 0.11);
      if (shadowY > -40 && shadowY < height + 40) {
        drawShadow(
          ctx,
          x + 6 * dir,
          shadowY,
          planeWidth * 0.42 * (1 - clamp(groundDist / 260) * 0.34),
          shadowOpacity,
        );
      }

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir, 1);
      ctx.rotate(pitch);
      ctx.scale(scale, scale);

      if (pilotAlpha > 0.01) {
        const pilotBob = Math.sin(now * 0.0045) * 2.2;
        ctx.save();
        ctx.globalAlpha = clamp(pilotAlpha);
        ctx.beginPath();
        ctx.rect(-26, -158, 102, 125);
        ctx.clip();
        drawJourneySprite(
          ctx,
          journeySheet,
          PILOT_BOUNDS,
          22,
          -75 + pilotSeatOffsetY + pilotBob,
          118,
        );
        ctx.restore();
      }

      drawJourneySprite(ctx, journeySheet, AIRCRAFT_BOUNDS, 0, 0, 212);

      ctx.translate(194, -7);
      const propSpeed = 0.026 + travelNorm * 0.024;
      const bladeH = 76 * (1 - propSpin) + propSpin * (14 + 62 * Math.abs(Math.sin(now * propSpeed)));
      ctx.fillStyle = "#372d22";
      ctx.beginPath();
      ctx.ellipse(0, 0, 4, bladeH, 0, 0, Math.PI * 2);
      ctx.fill();

      if (propSpin > 0.05) {
        ctx.fillStyle = `rgba(255, 252, 216, ${(propSpin * 0.38).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, 13, 77, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#e9a538";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = (now: number) => {
      if (disposed) return;
      if (document.hidden || !journeyReady) {
        lastTime = now;
        rafId = requestAnimationFrame(tick);
        return;
      }

      syncSize();
      const dt = clamp((now - lastTime) / 1000, 0.001, 0.05);
      lastTime = now;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - height);
      const targetScroll = clamp(window.scrollY, 0, maxScroll);

      // Responsive scroll tracking so frog & plane stay synchronized inside the viewport
      storyScroll += (targetScroll - storyScroll) * (1 - Math.exp(-dt * 7.8));

      const dStory = storyScroll - prevStoryScroll;
      prevStoryScroll = storyScroll;

      const mobile = width < 640;
      const tablet = width < 1024;
      const planeWidth = mobile ? 116 : tablet ? 162 : clamp(width * 0.148, 184, 228);
      const planeScale = planeWidth / 432;
      const planeHeight = (planeWidth * 212) / 432;

      const heroEl = isHome ? document.getElementById("hero-section") : null;
      const heroBottomDocY = heroEl
        ? heroEl.getBoundingClientRect().bottom + window.scrollY
        : 814;

      ctx.clearRect(0, 0, width, height);

      // Finish the flight before the reading area and resume on the way back up.
      const firstStory = document.getElementById("story-suitcase");
      const remaining = firstStory ? firstStory.getBoundingClientRect().top : height;
      if (remaining < height * .28) {
        puffs.length = 0;
        lastPlanePos = null;
        rafId = requestAnimationFrame(tick);
        return;
      }
      ctx.globalAlpha = clamp((remaining - height * .28) / (height * .34));

      if (isHome && storyScroll < flightTakeoffEnd) {
        // --- HOMEPAGE OPENING STORY: Wave (No Bag) -> Pick Up Bag -> Walk Down -> Sit -> Takeoff ---
        const walkingHeight = mobile ? 96 : tablet ? 128 : clamp(width * 0.11, 138, 168);
        const charH = mix(mobile ? 112 : tablet ? 140 : clamp(width * 0.16, 184, 244), walkingHeight, ease(storyScroll / 180));
        const heroFrogX = mobile ? width - 54 : tablet ? width - 66 : Math.min(width - 92, width * 0.89);
        // Clear the fixed footer badge during the greeting, then return to the runway.
        const ground = heroBottomDocY - (mobile ? 12 : 16);
        const clearance = clamp(ground - (height - 82), 0, mobile ? 54 : 82);
        const heroFrogY = ground - clearance * (1 - ease(storyScroll / 205));

        const bagRestX = heroFrogX - (mobile ? 88 : tablet ? 140 : 178);
        const bagRestY = heroBottomDocY - (mobile ? 10 : 14);

        const parkX = mobile ? width * 0.2 : width * 0.18;
        const parkY = heroBottomDocY + (mobile ? 165 : 195);
        const boardStepX = parkX + 22 * planeScale;
        const boardStepY = parkY + planeHeight * 0.44;

        const walkToBag = ease((storyScroll - 25) / 205);
        const liftBag = ease((storyScroll - 230) / 130);
        const walkToPlane = ease((storyScroll - 360) / 245);
        const boardPlane = ease((storyScroll - 605) / 140);
        const takeoff = ease((storyScroll - 745) / 195);

        const flightEntry = sampleForwardCurve(
          0,
          flightTakeoffEnd,
          flightTakeoffEnd,
          maxScroll,
          width,
          height,
          planeWidth,
          true,
          now,
        );

        // If returning up from an airborne pass, smoothly glide back from where it re-entered onto the runway
        const anchor = takeoffAnchor ?? { x: flightEntry.x, docY: flightEntry.docY };
        const curPlaneX = mix(parkX, anchor.x, takeoff);
        const curPlaneDocY = mix(parkY, anchor.docY, takeoff) - Math.sin(takeoff * Math.PI) * 24;
        const curPlaneY = curPlaneDocY - window.scrollY;

        if (takeoff <= 0.02) {
          airTravelPx = 0;
          takeoffAnchor = null;
        }

        const planeMoveDx = lastPlanePos ? curPlaneX - lastPlanePos.x : 0;
        // Turn plane nose smoothly if returning leftward from a pass onto the runway
        const planeDir: 1 | -1 = planeMoveDx < -0.5 ? -1 : 1;
        const propSpin = ease((storyScroll - 725) / 100);
        const takeoffAngle =
          planeDir === 1
            ? mix(-0.18 * Math.sin(takeoff * Math.PI * 0.8), flightEntry.pitch, takeoff)
            : 0.06;

        const seatedPhase = boardPlane >= 0.52;
        const seatSlide = seatedPhase ? ease((boardPlane - 0.52) / 0.48) : 0;
        const pilotAlpha = seatedPhase ? 1 : 0;
        const pilotSeatOffsetY = mix(-36, 0, seatSlide);

        if (propSpin > 0.35) {
          const lx = -194 * planeScale;
          const ly = 6 * planeScale;
          const tailX = curPlaneX + (lx * Math.cos(takeoffAngle) - ly * Math.sin(takeoffAngle)) * planeDir;
          const tailDocY = curPlaneDocY + (lx * Math.sin(takeoffAngle) + ly * Math.cos(takeoffAngle));

          let moveDist = 0;
          if (lastPlanePos) {
            moveDist = Math.hypot(curPlaneX - lastPlanePos.x, curPlaneDocY - lastPlanePos.docY);
          }
          lastPlanePos = { x: curPlaneX, docY: curPlaneDocY, passIdx: 0 };

          puffAccum += moveDist;
          idlePuffTimer += dt;
          if (puffAccum >= 8.5 || idlePuffTimer >= 0.085) {
            puffAccum = 0;
            idlePuffTimer = 0;
            spawnPuff(tailX, tailDocY, planeDir, takeoffAngle, planeWidth, clamp(moveDist / (dt * 600)));
          }
        } else {
          lastPlanePos = { x: curPlaneX, docY: curPlaneDocY, passIdx: 0 };
          if (storyScroll < 650 && puffs.length > 0) puffs.length = 0;
        }

        for (let i = puffs.length - 1; i >= 0; i--) {
          const p = puffs[i];
          p.age += dt;
          p.docX += p.vx * dt;
          p.docY += p.vy * dt;
          p.vx *= 1 - dt * 1.6;
          p.vy *= 1 - dt * 1.1;
          if (p.age >= p.maxAge) puffs.splice(i, 1);
        }

        drawLightDullSmoke(window.scrollY);

        if (curPlaneY > -180 && curPlaneY < height + 200) {
          drawSeaplane(
            curPlaneX,
            curPlaneY,
            planeWidth,
            planeDir,
            takeoffAngle,
            pilotAlpha,
            pilotSeatOffsetY,
            propSpin,
            takeoff * 0.7,
            takeoff * 160,
            now,
          );
        }

        if (!seatedPhase) {
          const isWavingPhase = storyScroll < 28 && heroWaveReady;
          if (isWavingPhase) {
            lastWalkFrogX = heroFrogX;
            walkFacingLeft = true;
            const frogVpY = heroFrogY - window.scrollY;
            if (frogVpY > -160 && frogVpY < height + 160) {
              if (lastFestival !== heroEl?.dataset.festival) {
                lastFestival = heroEl?.dataset.festival;
                greetingStart = now;
              }
              drawShadow(ctx, heroFrogX, frogVpY + 4, charH * 0.34, 0.34);
              drawWavingHeroFrog(ctx, heroWaveImg, heroFrogX, frogVpY, charH, now, now - greetingStart);
            }
          } else {
            let frogX = heroFrogX;
            let frogDocY = heroFrogY;
            let facingLeft = walkFacingLeft;
            let jumpOffset = 0;
            let curH = charH;

            if (walkToPlane <= 0) {
              frogX = mix(heroFrogX, bagRestX + 18, walkToBag);
              frogDocY = heroFrogY;
            } else if (boardPlane <= 0) {
              frogX = mix(bagRestX + 18, boardStepX, walkToPlane);
              frogDocY = mix(heroFrogY, boardStepY, walkToPlane);
            } else {
              const hopT = clamp(boardPlane / 0.52);
              const cockpitRimX = curPlaneX + 22 * planeScale;
              const cockpitRimDocY = curPlaneDocY - 52 * planeScale;
              frogX = mix(boardStepX, cockpitRimX, hopT);
              frogDocY = mix(boardStepY, cockpitRimDocY, hopT);
              jumpOffset = Math.sin(hopT * Math.PI) * planeHeight * 0.26;
              curH = mix(charH, 118 * planeScale, hopT);
            }

            // Face actual walking movement direction (scrolling UP -> walks right -> faces right!)
            if (boardPlane > 0.05) {
              facingLeft = dStory < -0.1;
            } else if (lastWalkFrogX !== null) {
              const stepDx = frogX - lastWalkFrogX;
              if (Math.abs(stepDx) > 0.05) {
                walkFacingLeft = stepDx < 0;
              }
              facingLeft = walkFacingLeft;
            }
            lastWalkFrogX = frogX;

            const stride =
              walkToBag > 0 && walkToBag < 1
                ? walkToBag * 7
                : walkToPlane > 0 && walkToPlane < 1
                  ? walkToPlane * 10
                  : 0;
            const isStepping =
              (walkToBag > 0.02 && walkToBag < 0.98) ||
              (walkToPlane > 0.02 && walkToPlane < 0.98);
            const frameIdx =
              boardPlane > 0
                ? 7
                : isStepping
                  ? Math.floor(stride) % WALK_STEPS.length
                  : 2;

            const crouch = Math.sin(liftBag * Math.PI);
            const stepBob = isStepping ? Math.abs(Math.sin(stride * Math.PI)) * charH * 0.035 : 0;
            const drawnH = curH * (1 - 0.1 * crouch);
            const feetVpY = frogDocY - window.scrollY - jumpOffset - stepBob;

            if (feetVpY > -150 && feetVpY < height + 180) {
              drawShadow(
                ctx,
                frogX,
                frogDocY - window.scrollY + 4,
                drawnH * 0.34 * (1 - clamp(boardPlane / 0.52) * 0.65),
                0.34,
              );

              const bagDrawX =
                liftBag < 1
                  ? mix(bagRestX, frogX + (facingLeft ? drawnH * 0.2 : -drawnH * 0.2), liftBag)
                  : frogX + (facingLeft ? drawnH * 0.2 : -drawnH * 0.2);
              const bagDrawVpY =
                liftBag < 1
                  ? mix(bagRestY - window.scrollY - charH * 0.21, feetVpY - drawnH * 0.52, liftBag) -
                    charH * 0.26 * Math.sin(liftBag * Math.PI)
                  : feetVpY - drawnH * 0.52;

              const drawPack = () =>
                drawJourneySprite(
                  ctx,
                  journeySheet,
                  BAG_BOUNDS,
                  bagDrawX,
                  bagDrawVpY,
                  drawnH * 0.44,
                  facingLeft ? -0.1 : 0.1,
                  !facingLeft,
                );

              if (liftBag > 0.35) drawPack();
              drawJourneySprite(
                ctx,
                journeySheet,
                WALK_STEPS[frameIdx],
                frogX,
                feetVpY - drawnH * 0.5,
                drawnH,
                0.2 * crouch,
                facingLeft,
              );
              if (liftBag <= 0.35 && storyScroll >= 28) drawPack();
            }
          }

          if (storyScroll < 28 && bagRestY - window.scrollY > -100 && bagRestY - window.scrollY < height + 100) {
            drawShadow(ctx, bagRestX, bagRestY - window.scrollY + 4, charH * 0.22, 0.32);
            drawJourneySprite(
              ctx,
              journeySheet,
              BAG_BOUNDS,
              bagRestX,
              bagRestY - window.scrollY - charH * 0.21,
              charH * 0.44,
              -0.06,
              false,
            );
          }
        }

        rafId = requestAnimationFrame(tick);
        return;
      }

      // --- AIRBORNE CURVED FLIGHT ACROSS THE ENTIRE WEBSITE (ALWAYS NOSE-FIRST ON BOTH SCROLL DOWN & SCROLL UP) ---
      airTravelPx += Math.abs(dStory);
      const pos = sampleForwardCurve(
        airTravelPx,
        storyScroll,
        flightTakeoffEnd,
        maxScroll,
        width,
        height,
        planeWidth,
        isHome,
        now,
      );
      // Remember current re-entry anchor in case user scrolls all the way back up into Hero landing
      takeoffAnchor = { x: pos.x, docY: pos.docY };

      let moveDist = 0;
      if (lastPlanePos && lastPlanePos.passIdx === pos.passIdx) {
        moveDist = Math.hypot(pos.x - lastPlanePos.x, pos.docY - lastPlanePos.docY);
      }
      lastPlanePos = { x: pos.x, docY: pos.docY, passIdx: pos.passIdx };

      const travelNorm = clamp((moveDist / dt) / 650, 0, 1);

      const lx = -194 * planeScale;
      const ly = 6 * planeScale;
      const tailX = pos.x + (lx * Math.cos(pos.pitch) - ly * Math.sin(pos.pitch)) * pos.dir;
      const tailDocY = pos.docY + lx * Math.sin(pos.pitch) + ly * Math.cos(pos.pitch);

      const onScreen = pos.x > -planeWidth * 0.95 && pos.x < width + planeWidth * 0.95;
      if (onScreen) {
        puffAccum += moveDist;
        idlePuffTimer += dt;
        if (puffAccum >= 8 || idlePuffTimer >= 0.08) {
          puffAccum = 0;
          idlePuffTimer = 0;
          spawnPuff(tailX, tailDocY, pos.dir, pos.pitch, planeWidth, travelNorm);
        }
      }

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.age += dt;
        p.docX += p.vx * dt;
        p.docY += p.vy * dt;
        p.vx *= 1 - dt * 1.6;
        p.vy *= 1 - dt * 1.1;
        if (p.age >= p.maxAge) puffs.splice(i, 1);
      }

      drawLightDullSmoke(window.scrollY);
      drawSeaplane(
        pos.x,
        pos.y,
        planeWidth,
        pos.dir,
        pos.pitch,
        1,
        0,
        1,
        travelNorm,
        160,
        now,
      );

      rafId = requestAnimationFrame(tick);
    };

    const startIfReady = () => {
      if (disposed || !journeyReady) return;
      syncSize();
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    journeySheet.onload = () => {
      journeyReady = true;
      startIfReady();
    };
    heroWaveImg.onload = () => {
      heroWaveReady = true;
      startIfReady();
    };
    journeySheet.src = "/explorer/journey.png";
    heroWaveImg.src = "/explorer/hero-wave.png";

    if (journeySheet.complete && journeySheet.naturalWidth > 0) {
      journeyReady = true;
    }
    if (heroWaveImg.complete && heroWaveImg.naturalWidth > 0) {
      heroWaveReady = true;
    }
    startIfReady();

    const onResize = () => syncSize();
    window.addEventListener("resize", onResize);
    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  if (pathname === "/signup" || pathname === "/login") {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 w-full h-full"
    />
  );
}
