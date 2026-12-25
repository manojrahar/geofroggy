import { useId, type ReactNode } from "react";
import styles from "./LilyPadCard.module.css";

export default function LilyPadCard({ children }: { children: ReactNode }) {
  const id = useId().replace(/:/g, "");
  const outline = "M.025 .974C.07 .84 -.035 .66 .025 .39C.078 .15 .263 .045 .53 .038C.765 .033 .913 .065 .983 .009C.938 .151 1.038 .33 .975 .631C.921 .875 .719 .971 .46 .969C.239 .967 .124 .926 .025 .974Z";
  return (
    <article className={styles.pond}>
      <div className={styles.pad} style={{ clipPath: `url(#leaf-${id})` }}>
        <svg aria-hidden="true" className={styles.surface} viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <clipPath id={`leaf-${id}`} clipPathUnits="objectBoundingBox"><path d={outline} /></clipPath>
            <radialGradient id={`wash-${id}`} cx=".48" cy=".46" r=".67">
              <stop stopColor="#fbffed"/><stop offset=".6" stopColor="#e7f4ce"/>
              <stop offset=".83" stopColor="#b6db93"/><stop offset="1" stopColor="#76a954"/>
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#wash-${id})`} />
          <g fill="none" stroke="#59863d" strokeLinecap="round">
            <path opacity=".36" strokeWidth=".5" d="M2 98C9 88 9 58 10 40Q12 8 98 2" />
            <path opacity=".22" strokeWidth=".32" d="M10 48Q5 41 5 31M11 34Q9 25 16 18M18 22Q23 11 34 7M32 14Q43 6 55 4M51 9Q63 4 72 4M10 69Q4 60 2 51M9 82Q5 76 3 70" />
            <path opacity=".26" strokeWidth=".36" d="M98 2Q90 15 91 52Q94 91 14 94M91 31Q95 37 98 49M91 52Q96 57 96 65M85 73Q88 77 86 82M72 83Q71 90 62 95M49 90Q39 96 32 96" />
          </g>
          <path d={outline} transform="scale(100)" fill="none" stroke="#84a85e" strokeWidth=".009" />
        </svg>
        <div className={styles.content}>{children}</div>
      </div>
      <span aria-hidden="true" className={styles.dew} />
    </article>
  );
}
