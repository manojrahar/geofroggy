import type { ReactNode } from "react";
import styles from "./FieldNotebook.module.css";

export default function FieldNotebook({ children, expanded = false }: {
  children: ReactNode;
  expanded?: boolean;
}) {
  return (
    <article className={styles.notebook} data-expanded={expanded}>
      <div className={styles.page}>
        {children}
        <span className={styles.stamp} aria-hidden="true">
          <span className={styles.print} />
        </span>
        <span className={styles.corner} aria-hidden="true" />
      </div>
    </article>
  );
}
