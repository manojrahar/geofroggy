import type { CSSProperties } from "react";
import { Check, Compass } from "lucide-react";
import ExplorerRig from "./ExplorerRig";
import styles from "./AuthGuide.module.css";

interface AuthGuideProps {
  pose: number;
  title: string;
  description: string;
  steps?: { label: string; done: boolean }[];
}

export default function AuthGuide({ pose, title, description, steps = [] }: AuthGuideProps) {
  const completed = steps.filter(step => step.done).length;
  return (
    <div className="mb-5">
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="explorer playing" style={{ width: "clamp(76px, 22vw, 112px)", "--cycle": "3.8s" } as CSSProperties} aria-hidden="true">
          <div className={styles.guide} key={pose}>
            <ExplorerRig pose={pose} />
          </div>
        </div>
        <div>
          <h1 tabIndex={-1} className="font-display font-semibold text-[23px] sm:text-[30px] text-primary leading-tight">{title}</h1>
          <p className="font-prose text-sm leading-5 text-[#465664] mt-1.5">{description}</p>
        </div>
      </div>
      {steps.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center justify-between gap-2 font-display text-xs text-primary font-semibold">
            <span className="inline-flex items-center gap-1.5"><Compass size={16} aria-hidden="true" /> Explorer checklist</span>
            <span role="status">{completed} of {steps.length} ready</span>
          </div>
          <ol className="mt-2 flex gap-1.5">
            {steps.map(step => (
              <li key={step.label} className={styles.step} data-done={step.done}>
                <span className={styles.marker} aria-hidden="true">{step.done && <Check size={12} strokeWidth={3} />}</span>
                {step.label}
                <span className="sr-only">{step.done ? " complete" : " pending"}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
