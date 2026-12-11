"use client";

import { useEffect, useRef } from "react";
import ExplorerRig from "./ExplorerRig";
import { Sparkles } from "lucide-react";

const scenes = {
  welcome: 0,
  travel: 3,
  correspondence: 6,
  stories: 1,
  outreach: 7,
  listening: 8,
  welcomeTeam: 0,
  fieldwork: 2,
  lookout: 5,
  care: 4,
  listen: 8,
  discover: 5,
  note: 1,
  dispatch: 3,
  invitation: 6,
  mission: 7,
  headline: 5,
  gallery: 2,
  atlas: 3,
  field: 5,
  japan: 0,
  gift: 4,
  message: 6,
  answer: 8,
  author: 1,
  community: 8,
  network: 7,
  teamwork: 3,
  volunteer: 0,
  portrait: 2,
  login: 0,
  signup: 7,
  privacy: 6,
  terms: 1,
} as const;

type Scene = keyof typeof scenes;

export default function Explorer({
  scene,
  className = "",
}: {
  scene: Scene;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const pose = scenes[scene];
  useEffect(() => {
    const el = ref.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("playing", entry.intersectionRatio >= 0.55);
      },
      { threshold: 0.55 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`explorer ex-${scene} ${className}`}
    >
      <span className="explorer-actor">
        {scene === "japan" ? (
          <img src="/explorer/japan.png" alt="" loading="lazy" />
        ) : (
          <ExplorerRig pose={pose} />
        )}
      </span>
      {scene === "japan" && (
        <Sparkles className="explorer-mark" strokeWidth={2.4} />
      )}
      {["dispatch", "network", "teamwork", "atlas"].includes(scene) && (
        <svg className="explorer-route" viewBox="0 0 180 80">
          <path
            pathLength="1"
            d="M8 69C26 8 76 11 73 36S26 61 52 27S137 8 169 47"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
}
