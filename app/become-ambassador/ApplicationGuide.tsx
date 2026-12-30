import { Check } from "lucide-react";
import ExplorerRig from "@/components/ExplorerRig";
import styles from "./ApplicationGuide.module.css";

const steps = [
  { label: "Details", field: "name", pose: 0 },
  { label: "About you", field: "briefIntroduction", pose: 1 },
  { label: "Stories", field: "whyAmbassador", pose: 5 },
  { label: "Agreement", field: "agreed", pose: 4 },
];

export default function ApplicationGuide({ checks, active }: { checks: boolean[]; active: number }) {
  const completed = checks.filter(Boolean).length;
  const done = [checks.slice(0, 3).every(Boolean), ...checks.slice(3)];


  function goTo(index: number) {
    const field = document.getElementById(steps[index].field);
    field?.focus({ preventScroll: true });
    field?.scrollIntoView({ block: "center", behavior: "instant" });
  }

  return (
    <div className={styles.tracker}>
      <div className={styles.summary}>
        <span>Application progress</span>
        <span aria-live="polite">{completed} of {checks.length} complete</span>
      </div>
      <progress value={completed} max={checks.length} aria-label="Required application fields completed" />
      <div className={styles.steps}>
        <span className={styles.guide} style={{ left: `${12.5 + active * 25}%` }} aria-hidden="true">
          <span key={active} className="playing">
            <ExplorerRig pose={steps[active].pose} />
          </span>
        </span>
        {steps.map((step, index) => (
          <button
            key={step.field}
            type="button"
            className={styles.step}
            onClick={() => goTo(index)}
            aria-current={index === active ? "step" : undefined}
            aria-label={`${step.label}${done[index] ? ", complete" : ""}`}
          >
            <span className={styles.dot} data-done={done[index]}>
              {done[index] ? <Check size={14} strokeWidth={3} /> : index + 1}
            </span>
            {step.label}
          </button>
        ))}
      </div>
    </div>
  );
}
