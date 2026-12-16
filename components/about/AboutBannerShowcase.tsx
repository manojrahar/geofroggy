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

const artwork = "/explorer/about-banner-frog.png";

export default function AboutBannerShowcase() {
  const { ref, revealed } = useSectionReveal();
  const counts = useCountUp(stats.map(stat => stat.target), revealed);

  return (
    <section ref={ref} aria-label="GeoFroggy in numbers" className={styles.section}>
      <div className={styles.mascot} aria-hidden="true">
        <svg viewBox="0 0 227 165">
          <defs>
            <image id="about-frog-art" href={artwork} width="227" height="280" />
            <clipPath id="about-left-hand">
              <path d="M3 160Q4 155 11 154Q19 153 21 159Q22 164 18 166Q24 166 23 173Q22 177 17 178Q21 181 18 185Q14 188 7 184Q2 183 3 177Q0 174 2 168Z" />
            </clipPath>
          </defs>
          <svg width="227" height="124" viewBox="0 0 227 124">
            <image className={styles.greeting} href={artwork} width="227" height="280" />
          </svg>
          <svg x="33" y="124" width="161" height="19" viewBox="33 124 161 19">
            <use href="#about-frog-art" />
          </svg>
          {[false, true].map(mirror => (
            <g key={String(mirror)} transform={mirror ? "translate(227 0) scale(-1 1)" : undefined}>
              <g transform="translate(63 143) rotate(77) scale(.85) translate(-5 -171)">
                <use href="#about-frog-art" clipPath="url(#about-left-hand)" />
              </g>
            </g>
          ))}
        </svg>
      </div>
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
