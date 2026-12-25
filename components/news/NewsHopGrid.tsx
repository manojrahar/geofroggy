import { type ReactNode } from "react";
import styles from "./NewsHopGrid.module.css";

export default function NewsHopGrid({ children }: { children: ReactNode }) {
  return (
    <div className={`grid grid-cols-1 gap-x-6 gap-y-24 sm:grid-cols-2 lg:grid-cols-4 ${styles.stage}`}>
      {children}
    </div>
  );
}

export function NewsPeek() {
  return (
    <span className={styles.peek} aria-hidden="true">
      <span className={styles.window}>
        <span className={styles.face}>
          <span className={styles.lid} />
          <span className={styles.lid} />
        </span>
      </span>
      <span className={styles.grip}><span /></span>
      <span className={styles.grip}><span /></span>
    </span>
  );
}
