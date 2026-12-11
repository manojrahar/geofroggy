"use client";

import { useEffect, useRef } from "react";
import "./card-photo.css";

// Landmarks refer to the centered 4:3 crop used across homepage and /explore card grids.
const scenes: Record<string, string> = {
  "around-the-world-1.jpg": "candles",
  "around-the-world-2.jpg": "carnival",
  "around-the-world-3.jpg": "toast",
  "diwali_india.png": "sparklers",
  "mardi_gras.png": "parade",
  "dia_de_los_muertos_mexico.png": "petals",
  "timkat_ethiopia.png": "canopies",
};

export default function CardPhotoMotion({ src }: { src: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const scene = scenes[src.split("/").pop()!];

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      node.classList.toggle("on-screen", entry.isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [scene]);

  if (!scene) return null;

  const glints =
    scene === "toast"
      ? [
          [154, 73],
          [188, 52],
          [204, 48],
          [224, 18],
        ]
      : scene === "canopies"
        ? [
            [121, 55],
            [175, 77],
            [235, 52],
            [305, 64],
            [370, 61],
          ]
        : scene === "parade"
          ? [
              [66, 200],
              [106, 245],
              [130, 202],
              [239, 169],
            ]
          : [];

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className="photo-motion"
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
    >
      {/* 1. Distinct candle flames for Lunar Festivities */}
      {scene === "candles" &&
        [
          [145, 224],
          [162, 218],
          [179, 211],
          [206, 154],
          [223, 229],
          [247, 198],
          [258, 206],
          [282, 197],
          [299, 210],
        ].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g
              className="living-flame"
              style={{ animationDelay: -i * 0.37 + "s" }}
            >
              <ellipse
                rx="6.5"
                ry="11"
                fill="#ff9e1b"
                opacity="0.45"
                style={{ filter: "blur(2px)" }}
              />
              <path d="M0 6Q-4.5 2 0.8 -8.5Q4.8 1.5 0 6" fill="#ffdf70" />
              <path d="M0 5Q-2.2 2 0.4 -4.5Q2.4 1.5 0 5" fill="#fffdf0" />
            </g>
          </g>
        ))}

      {/* Diwali sparklers */}
      {scene === "sparklers" &&
        [
          [201, 191],
          [231, 199],
          [294, 233],
        ].map(([x, y], j) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            {Array.from({ length: 15 }, (_, i) => (
              <g key={i} transform={`rotate(${i * 24})`}>
                <path
                  d="M0 2v8"
                  stroke="#fff3a3"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  className="diwali-spark"
                  style={{ animationDelay: -(j + i * 0.137) + "s" }}
                />
              </g>
            ))}
          </g>
        ))}

      {/* 3. Subtle wine glass shine / star glints */}
      {glints.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path
            className="photo-glint"
            style={{ animationDelay: -i * 0.95 + "s" }}
            fill="#fffdf0"
            d="M0 -11L1.6 -1.6L9 0L1.6 1.6L0 11L-1.6 1.6L-9 0L-1.6 -1.6Z"
          />
        </g>
      ))}

      {/* 2. Party popper / carnival confetti drift & petals */}
      {["carnival", "parade", "petals"].includes(scene) &&
        Array.from({ length: scene === "carnival" ? 26 : 16 }, (_, i) => (
          <g key={i} transform={`translate(${(i * 137) % 400} -12)`}>
            <g
              className="festival-fall"
              style={{
                animationDuration: 4 + (i % 5) + "s",
                animationDelay: -i * 1.71 + "s",
              }}
            >
              {scene === "petals" ? (
                <path
                  d="M-6 0Q0 -7 6 0Q2 5 -6 0"
                  fill={i % 2 ? "#ffb21d" : "#ff7912"}
                />
              ) : (
                <rect
                  width={(i % 3) + 3}
                  height={(i % 4) + 6}
                  rx="1"
                  fill={["#ffe377", "#f756a1", "#82efe4", "#fffad4"][i % 4]}
                />
              )}
            </g>
          </g>
        ))}
    </svg>
  );
}
