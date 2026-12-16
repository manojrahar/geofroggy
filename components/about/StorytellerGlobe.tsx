import styles from "./StorytellerGlobe.module.css";

// The gradient fades the hand movement to zero at the elbow.
const wristField = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 280"><defs><radialGradient id="w"><stop stop-color="#aa1180"/><stop offset="1" stop-color="#808080"/></radialGradient></defs><rect width="210" height="280" fill="#808080"/><ellipse cx="22" cy="164" rx="38" ry="35" fill="url(#w)"/></svg>'
);

export default function StorytellerGlobe() {
  return (
    <svg aria-hidden="true" viewBox="0 0 210 280" className={styles.frog}>
      <defs>
        <filter id="story-wave" filterUnits="userSpaceOnUse" x="0" y="0" width="210" height="280" colorInterpolationFilters="sRGB">
          <feImage href={wristField} width="210" height="280" result="wrist" />
          <feDisplacementMap in="SourceGraphic" in2="wrist" xChannelSelector="R" yChannelSelector="G" scale="0">
            <animate attributeName="scale" values="0;17;-9;15;0;0" dur="3.8s" repeatCount="indefinite" />
          </feDisplacementMap>
        </filter>
        <clipPath id="story-sphere">
          {/* Follow the tops of the fingers so the original grip stays in front. */}
          <path d="M156 101a23.5 23.5 0 1 1 45 9q-1 5-4 7-5-3-8 2-6-7-10 3-4-5-7 0-15-4-16-21Z" />
        </clipPath>
        <radialGradient id="story-light" cx=".37" cy=".27" r=".75">
          <stop stopColor="#fff7cf" stopOpacity=".55"/><stop offset=".6" stopColor="#ebf5ff" stopOpacity=".05"/><stop offset="1" stopColor="#123e50" stopOpacity=".65"/>
        </radialGradient>
        <path id="story-land" d="M1 11l7-6 12-1 6 4-5 6-5 1-3 7 4 3-3 1-7-8-5-1z M17 25l9 1 5 5-5 8-5 7-1-10-4-7z M26 4l7-3-2 8-5 2z M37 21l7-6 9 2 7 8-6 6-5 10-5-9-3-6z M36 15l5-7 9 1 9-5 17 1 10 4-7 5-5 7-6-2-4 6-5-7-6-4-6-1-6 4z M73 36l8-4 5 4-2 5-9-1z" />
      </defs>
      <image className={styles.character} href="/explorer/about-storyteller-frog.png" width="210" height="280" filter="url(#story-wave)" />
      <g clipPath="url(#story-sphere)" className={styles.globe}>
        <rect x="154" y="72" width="51" height="54" fill="#478eac"/>
        <g transform="translate(154 77)">
          <g className={styles.land} fill="#adc872">
            <use href="#story-land"/><use href="#story-land" x="92"/>
          </g>
        </g>
        <circle cx="179.5" cy="101" r="25" fill="url(#story-light)"/>
      </g>
    </svg>
  );
}
