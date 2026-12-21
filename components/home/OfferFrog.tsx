import { useId } from "react";
import ExplorerRig from "../ExplorerRig";
import styles from "./OfferFrog.module.css";

export default function OfferFrog({ index, className = "" }: { index: number; className?: string }) {
  const id = "offer" + useId().replace(/:/g, "");
  if (index === 3) {
    return <span aria-hidden="true" className={`explorer ex-invitation playing ${styles.letter} ${className}`}><ExplorerRig pose={6} /></span>;
  }


  const sprite = (cell: number) => <use href={`#${id}`} x={-209 * (cell % 3)} y={-209 * Math.floor(cell / 3)} />;
  const clip = (name: string) => `url(#${id}-${name})`;
  if (index === 1) {
    // Shoulder and wrist pivots use the native 418px sprite coordinates.
    const layer = (name: string, motion?: string) => (
      <g className={motion}>
        <g clipPath={clip(name)}><use href={`#${id}`} x="-836" y="-418"/></g>
      </g>
    );
    return (
      <span aria-hidden="true" className={`explorer ex-discover ${className}`}>
        <svg className={`explorer-rig ${styles.frog}`} viewBox="0 0 418 414">
          <defs>
            <image id={id} href="/explorer/poses.png" width="1254" height="1254" />
            <linearGradient id={id + "-collar"} x2="0" y2="1">
              <stop stopColor="#937338"/><stop offset="1" stopColor="#553611"/>
            </linearGradient>
            <clipPath id={id + "-pack"}><path d="M75 145H145L141 192 123 204H75Z"/></clipPath>
            <clipPath id={id + "-torso"}>
              <path d="M0 146H121L121 186 158 185 159 173 211 179 255 170 269 180 269 212 286 280H0Z" />
            </clipPath>
            <clipPath id={id + "-legs"}><path d="M0 257H360V414H0Z"/></clipPath>
            <clipPath id={id + "-leftSleeve"}><path d="M127 188L158 163Q190 178 171 216Q130 213 127 188Z"/></clipPath>
            <clipPath id={id + "-rightSleeve"}><path d="M252 164L287 155 298 196Q292 209 265 212Z"/></clipPath>
            <clipPath id={id + "-face"}>
              <path d="M90 0H310V158H256Q208 192 154 160L137 146H90Z" />
            </clipPath>
            <clipPath id={id + "-hands"}>
              <path d="M137 128Q133 79 174 68Q185 66 191 71Q207 65 222 78Q239 60 258 77Q274 58 301 67Q336 79 323 126Q311 146 294 133L290 130Q260 138 245 116Q235 107 231 110Q220 138 179 131L163 137Q139 146 137 128Z"/>
            </clipPath>
            <clipPath id={id + "-leftArm"}>
              <path d="M137 121L164 125Q158 149 158 167Q169 189 150 201Q139 204 126 186Q115 171 137 121Z"/>
            </clipPath>
            <clipPath id={id + "-rightArm"}>
              <path d="M294 125Q310 117 322 128Q334 169 322 179L291 194Q278 176 284 160L294 156Z"/>
            </clipPath>
          </defs>
          {layer("legs")}
          <g className={styles.lean}>
            <path fill={clip("collar")} d="M155 162Q212 149 260 159L266 187Q220 179 155 185Z"/>
            {layer("rightSleeve", styles.rightSleeve)}
            {layer("torso")}
            <g clipPath={clip("pack")}><use href={`#${id}`} x="-846" y="-5"/></g>
            {layer("leftSleeve", styles.leftSleeve)}
            <g className={styles.chin}>
              <g clipPath={clip("face")}><use href={`#${id}`} x="-836" y="1"/></g>
            </g>
            <g className={styles.lift}>
              {layer("leftArm", styles.leftArm)}
              {layer("rightArm", styles.rightArm)}
              {layer("hands")}
            </g>
          </g>
        </svg>
      </span>
    );
  }

  const waving = index === 0;
  const pose = waving ? 0 : 1;
  const layer = (name: string) => <g clipPath={clip(name)}>{sprite(pose)}</g>;
  return (
    <span aria-hidden="true" className={`explorer ex-${waving ? "listen" : "note"} ${className}`}>
      <svg className={`explorer-rig ${styles.frog}`} viewBox="0 0 209 207">
        <defs>
          <image id={id} href="/explorer/poses.png" width="627" height="627" />
        </defs>
        {waving ? <>
          <clipPath id={id + "-legs"}><path d="M0 140H180V207H0Z"/></clipPath>
          <clipPath id={id + "-body"}><path d="M0 0H153V48L143 53Q146 67 126 81L135 99 145 110V145H0Z"/></clipPath>
          <clipPath id={id + "-sleeve"}><path d="M125 83L141 77 147 94 135 103Z"/></clipPath>
          <clipPath id={id + "-forearm"}><path d="M139 79L151 65 163 74Q155 91 144 95Z"/></clipPath>
          <clipPath id={id + "-palm"}><path d="M145 49L154 41H182V69L159 77Q150 76 150 69Z"/></clipPath>
          {layer("legs")}
          <g className={styles.sway}>
            <g className={styles.shoulder}>
              {layer("sleeve")}
              <g className={styles.elbow}>
                {layer("forearm")}
                <g className={styles.wave}>{layer("palm")}</g>
              </g>
            </g>
            {layer("body")}
          </g>
        </> : <>
          <clipPath id={id + "-lap"}><path d="M0 145H49L62 150 78 151Q82 145 99 142Q119 134 130 143Q136 128 150 122L173 112V207H0Z"/></clipPath>
          <clipPath id={id + "-reader"}><path d="M0 0H180V114L140 125 131 145 78 157 62 149H0Z"/></clipPath>
          <clipPath id={id + "-sleeve"}><path d="M50 134Q54 113 72 104L73 111 78 120 76 135 63 141Z"/></clipPath>
          <clipPath id={id + "-pen"}><path d="M53 135Q55 124 75 135L82 127 72 109Q72 103 78 105L96 126Q106 128 102 135L104 140 84 148 77 150Q50 156 53 135Z"/></clipPath>
          <clipPath id={id + "-underPen"}>
            <path d="M54 134L76 132 79 122 71 109Q71 102 79 104L98 124Q108 128 105 142L77 151Q51 156 54 134Z"/>
          </clipPath>
          <g className={styles.reader}>
            {layer("reader")}
            {/* Continue the khaki shirt behind the moving pencil and cuff. */}
            <g clipPath={clip("underPen")}><g transform="translate(-27 7)">{sprite(0)}</g></g>
            <g className={styles.writingShoulder}>
              {layer("sleeve")}
              <g className={styles.write}>{layer("pen")}</g>
            </g>
          </g>
          {layer("lap")}
          <g className={styles.cover}>
            <path d="M127 148 Q136 128 164 117 L170 123 Q151 134 135 153Z" fill="#795026" stroke="#53351e" strokeWidth="1.5" />
            <path d="M128 146 Q142 127 166 119" fill="none" stroke="#f3deb1" strokeWidth="3" />
          </g>
        </>}
      </svg>
    </span>
  );
}
