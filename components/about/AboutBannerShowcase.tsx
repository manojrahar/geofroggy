import { Globe2, BookOpen, Tags, Languages, Users } from "lucide-react";
import { useCountUp, useSectionReveal } from "@/lib/useSectionReveal";
import styles from "./AboutBannerShowcase.module.css";

const stats = [
  {
    target: 74,
    suffix: "+",
    label: "Active Countries",
    subtitle: "Across six continents",
    Icon: Globe2,
  },
  {
    target: 12000,
    suffix: "+",
    label: "Stories Shared Worldwide",
    subtitle: "First-hand lived voices",
    Icon: BookOpen,
  },
  {
    target: 250,
    suffix: "+",
    label: "Cultural Tags",
    subtitle: "Traditions & heritage",
    Icon: Tags,
  },
  {
    target: 30,
    suffix: "+",
    label: "Languages Represented",
    subtitle: "Original & translated",
    Icon: Languages,
  },
  {
    target: 400,
    suffix: "+",
    label: "Community Collaborations",
    subtitle: "Local ambassador circles",
    Icon: Users,
  },
];

export default function AboutBannerShowcase() {
  const { ref, revealed } = useSectionReveal();
  const counts = useCountUp(stats.map(stat => stat.target), revealed);

  return (
    <section ref={ref} aria-label="GeoFroggy in numbers" className={styles.section}>
      <div className={styles.scroll}>
        <ul className={styles.metrics}>
          {stats.map(({ Icon, label, subtitle, suffix }, index) => (
            <li key={label}>
              <Icon aria-hidden="true" size={24} strokeWidth={1.7} />
              <strong className="font-display">{counts[index].toLocaleString("en-US")}{suffix}</strong>
              <h3 className="font-display">{label}</h3>
              <p className="font-prose">{subtitle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
