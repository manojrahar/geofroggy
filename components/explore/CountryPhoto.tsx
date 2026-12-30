import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import CardPhotoMotion from "../CardPhotoMotion";
import type { CountryEntry } from "@/lib/countriesData";
import styles from "./CountryPhoto.module.css";

const effects: Record<string, string[]> = {
  india: ["lanterns"],
  "american-samoa": ["banner"],
  nigeria: ["pendant"],
  japan: ["lion"],
  brazil: ["jewels"],
  italy: ["glasses", "hair"],
  kenya: ["steam", "steam"],
  mexico: ["bunting"],
  finland: ["camera"],
  morocco: ["toast"],
  ethiopia: ["umbrella", "parasol"],
  australia: ["incense"],
  peru: ["bokeh", "bokeh", "bokeh"],
};

const festivalScenes = new Set(["india", "brazil", "mexico", "australia"]);

export default function CountryPhoto({ country }: { country: CountryEntry }) {
  const photo = useRef<HTMLDivElement>(null);
  const { slug, name, image } = country;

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
      <Image src={image} alt={name} fill className="object-cover" sizes="(min-width: 1280px) 250px, (min-width: 640px) 45vw, 90vw" />
      {festivalScenes.has(slug) && <CardPhotoMotion src={image} />}
      <div className={styles.effects} aria-hidden="true">
        {effects[slug]?.map((effect, index) => (
          <span key={index} className={styles[effect]} style={{ animationDelay: `${-index * 0.9}s` }} />
        ))}
      </div>
    </div>
  );
}
