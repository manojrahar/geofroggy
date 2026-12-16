import { useId, type ReactNode } from "react";
import styles from "./LilyPadCard.module.css";

export default function LilyPadCard({ children }: { children: ReactNode }) {
  const id = useId().replace(/:/g, "");
  const outline = "M.49 .013C.69 -.005 .89 .083 .951 .252C1.008 .404 1 .616 .94 .742L.776 .644Q.755 .632 .772 .661L.87 .853C.746 .982 .531 1.012 .34 .97C.142 .934 .027 .805 .012 .607C-.01 .394 .044 .18 .23 .075Q.35 .008 .49 .013Z";
  return (
    <article className={styles.pond}>
      <div className={styles.pad} style={{ clipPath: `url(#leaf-${id})` }}>
        <svg aria-hidden="true" className={styles.surface} viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <clipPath id={`leaf-${id}`} clipPathUnits="objectBoundingBox"><path d={outline} /></clipPath>
            <radialGradient id={`wash-${id}`} cx=".42" cy=".43" r=".72">
              <stop stopColor="#f8fbe0"/><stop offset=".6" stopColor="#e6f2bf"/>
              <stop offset=".83" stopColor="#c8dfa0"/><stop offset="1" stopColor="#9abc74"/>
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#wash-${id})`} />
          <g fill="none" stroke="#769955" strokeWidth=".28" opacity=".31">
            <path d="M78 65Q65 40 53 0M78 65Q47 35 16 10M78 65Q46 49 0 43M78 65Q40 64 4 81M78 65Q60 78 39 99M78 65Q79 82 75 98M78 65Q83 35 81 7M78 65Q92 50 100 37" />
          </g>
          <path d={outline} transform="scale(100)" fill="none" stroke="#84a85e" strokeWidth=".009" />
        </svg>
        <div className={styles.content}>{children}</div>
        <span aria-hidden="true" className={styles.dew} />
      </div>
    </article>
  );
}
