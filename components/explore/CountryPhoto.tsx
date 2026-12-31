import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import type { CountryEntry } from "@/lib/countriesData";
import styles from "./CountryPhoto.module.css";

const effects: Record<string, string> = {
  india: "lamps",
  "american-samoa": "water",
  nigeria: "dye",
  japan: "pond",
  brazil: "parade",
  italy: "canal",
  kenya: "door",
  mexico: "altar",
  finland: "clouds",
  morocco: "tiles",
  ethiopia: "sashes",
  australia: "harbor",
  peru: "mist",
};

export default function CountryPhoto({ country }: { country: CountryEntry }) {
  const photo = useRef<HTMLDivElement>(null);
  const { slug, image } = country;

  useEffect(() => {
    const element = photo.current!;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.intersectionRatio >= 0.2);
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [slug]);

  return (
    <div ref={photo} className={styles.photo} style={{ "--photo": `url("${image}")` } as CSSProperties}>
      <Image src={image} alt={country.photo.caption} fill className="object-cover" sizes="(min-width: 1280px) 250px, (min-width: 640px) 45vw, 90vw" />
      <div className={`${styles.effects} ${styles[effects[slug]]}`} aria-hidden="true" />
    </div>
  );
}
