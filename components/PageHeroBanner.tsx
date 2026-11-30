"use client";

import React from "react";
import Image from "next/image";

interface PageHeroBannerProps {
  image: string;
  imageAlt: string;
  badge: string;
  title: string;
  description?: string;
}

/**
 * Full-width hero banner with Ken Burns zoom on hover and a centered dark radial vignette
 * so hero typography stays high-contrast against any photograph.
 */
export default function PageHeroBanner({
  image,
  imageAlt,
  badge,
  title,
  description,
}: PageHeroBannerProps) {
  return (
    <section className="relative w-full h-[280px] sm:h-[330px] lg:h-[370px] overflow-hidden group">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        className="object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/75 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(0, 0, 0, 0.68) 0%, rgba(0, 0, 0, 0.28) 65%, transparent 100%)",
        }}
      />
      <div className="relative z-10 h-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center px-4">
        <span className="bg-linear-to-r from-secondary/0 via-secondary to-secondary/0 text-white font-display font-semibold text-[22px] sm:text-[28px] lg:text-[32px] px-12 py-1 leading-tight mb-2">
          {badge}
        </span>
        <h1 className="text-white font-display font-semibold text-[32px] sm:text-[42px] lg:text-[50px] leading-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.92)]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl font-prose text-[15.5px] sm:text-[17.5px] text-white/95 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
