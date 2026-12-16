import { useId } from "react";
import ExplorerRig from "../ExplorerRig";
import styles from "./OfferFrog.module.css";

const gestures = [
  { scene: "listen", pose: 0, motion: styles.wave, part: "M138 78 Q145 74 148 61 L144 52 Q148 39 155 47 Q170 31 183 52 L184 68 Q173 80 163 78 L151 94 L139 97Z" },
  { scene: "discover", pose: 5, motion: styles.lift, part: "M60 99 Q62 85 64 70 Q64 44 79 39 Q89 29 101 36 Q115 31 126 38 Q141 30 157 35 Q165 40 165 52 L165 81 Q170 98 150 104 L140 103 Q149 91 146 68 Q137 67 130 61 Q114 67 102 67 Q92 69 82 62 L80 87 Q80 106 70 105Z" },
  { scene: "note", pose: 1, motion: styles.write, part: "M51 138 Q52 128 63 128 L73 124 L69 110 L74 103 L80 105 L96 126 Q110 126 105 139 Q95 145 84 144 Q65 157 54 148Z" },
];

export default function OfferFrog({ index, className = "" }: { index: number; className?: string }) {
  const id = "offer" + useId().replace(/:/g, "");
  if (index === 3) {
    return <span aria-hidden="true" className={`explorer ex-invitation playing ${styles.letter} ${className}`}><ExplorerRig pose={6} /></span>;
  }

  const { scene, pose, part, motion } = gestures[index];
  const sprite = (cell: number) => <use href={`#${id}`} x={-209 * (cell % 3)} y={-209 * Math.floor(cell / 3)} />;
  const clip = (name: string) => `url(#${id}-${name})`;
  return (
    <span aria-hidden="true" className={`explorer ex-${scene} ${className}`}>
      <svg className={`explorer-rig ${styles.frog}`} viewBox="0 0 209 207">
        <defs>
          <image id={id} href="/explorer/poses.png" width="627" height="627" />
          <clipPath id={id + "-part"}><path d={part} /></clipPath>
          <clipPath id={id + "-body"}><path clipRule="evenodd" d={`M0 0H209V207H0Z ${part}`} /></clipPath>
          <clipPath id={id + "-shoulder"}><path d="M134 79Q145 72 153 77L157 83Q152 94 141 99L134 94Z" /></clipPath>
          <clipPath id={id + "-shirt"}><path d="M59 111Q70 100 81 103L109 109L110 149L66 154Q53 149 55 137Z" /></clipPath>
          <clipPath id={id + "-head"}><path d="M44 18H161V63Q154 82 138 91L121 103H82Q63 101 59 76H44Z" /></clipPath>
        </defs>
        {/* Extend the adjacent painted surfaces beneath each moving cutout. */}
        <g clipPath={clip("part")}>
          {scene === "listen" && <g clipPath={clip("shoulder")}>
            <g transform="translate(8 -4)">{sprite(0)}</g>
          </g>}
          {scene === "discover" && <g clipPath={clip("head")}>
            <g transform="translate(-1 2)">{sprite(2)}</g>
          </g>}
          {scene === "note" && <g clipPath={clip("shirt")}>
            <g transform="translate(-27 6)">{sprite(0)}</g>
          </g>}
        </g>
        <g clipPath={clip("body")}>{sprite(pose)}</g>
        <g className={motion}><g clipPath={clip("part")}>{sprite(pose)}</g></g>
        {scene === "note" && <g className={styles.cover}>
          <path d="M127 148 Q136 128 164 117 L170 123 Q151 134 135 153Z" fill="#795026" stroke="#53351e" strokeWidth="1.5" />
          <path d="M128 146 Q142 127 166 119" fill="none" stroke="#f3deb1" strokeWidth="3" />
        </g>}
      </svg>
    </span>
  );
}
