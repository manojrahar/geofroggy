"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Compass, Link2 } from "lucide-react";
import { countriesData } from "@/lib/countriesData";
import styles from "./StoryActions.module.css";

interface StoryActionsProps {
  title: string;
  place: string;
  href: string;
  related?: readonly string[];
  onRelated?: () => void;
}

export function StoryActions({
  title,
  place,
  href,
  related,
  onRelated,
}: StoryActionsProps) {
  const [copiedHref, setCopiedHref] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copied = copiedHref === href;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const matchedCountry = countriesData.find(
    (entry) => entry.name.toLowerCase() === place.trim().toLowerCase()
  );
  const exploreHref = matchedCountry ? `/explore/${matchedCountry.slug}` : "/explore";
  const exploreLabel = matchedCountry ? `Explore ${place}` : "Explore Atlas";

  async function handleCopyLink() {
    const shareUrl =
      typeof window !== "undefined" ? new URL(href, window.location.origin).href : href;
    try {
      await navigator.clipboard?.writeText(shareUrl);
    } catch {
      // Fallback gracefully when clipboard permissions are restricted.
    }
    setCopiedHref(href);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiedHref(null), 2400);
  }

  return (
    <div className={styles.actions}>
      <div className={styles.row}>
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label={`Copy link to ${title}`}
          className={`${styles.actionButton} ${copied ? styles.copiedButton : ""}`}
        >
          {copied ? <Check size={15} aria-hidden="true" /> : <Link2 size={15} aria-hidden="true" />}
          <span>{copied ? "Story link copied" : "Copy story link"}</span>
        </button>

        <Link href={exploreHref} className={styles.actionLink}>
          <Compass size={15} aria-hidden="true" />
          <span>{exploreLabel}</span>
        </Link>
      </div>

      {related && onRelated && (
        <button
          type="button"
          onClick={onRelated}
          className={`${styles.actionButton} ${styles.relatedButton}`}
        >
          <span className={styles.relatedText}>
            <span className={styles.relatedLabel}>
              Connected stop · {related[0]}, {related[1]}
            </span>
            <span className={styles.relatedTitle}>{related[2]}</span>
          </span>
          <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
        </button>
      )}
    </div>
  );
}
