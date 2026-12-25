"use client";

import React, { useId } from "react";
import Image from "next/image";
import { Compass, Landmark, Users, type LucideIcon } from "lucide-react";
import { useSectionReveal } from "@/lib/useSectionReveal";
import styles from "./MediaAboutJournal.module.css";

interface JournalCardItem {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const JOURNAL_CARDS: JournalCardItem[] = [
  {
    title: "Stories Without Borders",
    description:
      "From bustling cities to remote villages, explore stories from every corner of the world.",
    Icon: Compass,
  },
  {
    title: "Culture Comes Alive",
    description:
      "Discover traditions, festivals, and heritage that make our world unique.",
    Icon: Landmark,
  },
  {
    title: "People Bring Us Together",
    description:
      "Share, learn and connect with a global community of curious minds.",
    Icon: Users,
  },
];

export default function MediaAboutJournal() {
  const { ref, revealed } = useSectionReveal(0.12);
  const uid = useId().replace(/:/g, "");

  return (
    <section
      ref={ref}
      className={`${styles.sectionStage} py-14 sm:py-16 lg:py-20 relative overflow-hidden ${
        revealed ? styles.routeDrawn : ""
      }`}
    >
      {/* Subtle GeoFroggy frog-pattern texture + faint world-map watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/website-images/Rectangle-19.png"
          alt=""
          fill
          className="object-cover opacity-[0.22]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 72% at 50% 48%, rgba(252, 248, 236, 0.55) 0%, rgba(255, 255, 255, 0.85) 68%, #FFFFFF 100%)",
          }}
        />
        <div className="hidden md:flex absolute inset-x-0 top-6 justify-center opacity-[0.18]">
          <Image
            src="/website-images/ambassador-world-map.svg"
            alt=""
            width={880}
            height={366}
            className="w-full max-w-4xl h-auto object-contain"
          />
        </div>
      </div>

      {/* Subtle Dotted Travel Route connecting left Frog/Globe -> center -> right Polaroids (Desktop xl) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1320 460"
        fill="none"
        className="hidden xl:block pointer-events-none absolute inset-x-0 top-10 mx-auto w-full max-w-[1320px] h-[460px] z-[2]"
      >
        <defs>
          <mask
            id={`${uid}-route-mask`}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1320"
            height="460"
          >
            <path
              pathLength={1}
              d="M 150 245 C 125 140, 225 96, 325 130 C 375 148, 398 102, 465 92 M 860 94 C 960 60, 1085 88, 1142 155 C 1210 232, 1215 352, 1105 398"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
              className={styles.routePath}
            />
          </mask>
        </defs>
        <g mask={`url(#${uid}-route-mask)`}>
          <path
            d="M 150 245 C 125 140, 225 96, 325 130 C 375 148, 398 102, 465 92 M 860 94 C 960 60, 1085 88, 1142 155 C 1210 232, 1215 352, 1105 398"
            stroke="#4F7F99"
            strokeOpacity="0.38"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="6 7"
          />
          {/* Minimal compass waypoint markers */}
          <circle cx="150" cy="245" r="4" fill="#8AC63C" fillOpacity="0.7" />
          <g transform="translate(1142 155)" stroke="#4F7F99" strokeOpacity="0.52" strokeWidth="1.5">
            <path d="M0 -8 V8 M-8 0 H8" strokeLinecap="round" />
            <circle cx="0" cy="0" r="3" fill="#FCF7E8" />
          </g>
        </g>
      </svg>

      <div className="relative z-10 max-w-[1420px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header + Preserved Heading, Decorative Underline & Introductory Copy */}
        <div className="max-w-[740px] mx-auto text-center">
          <h2 className="font-display font-semibold text-[34px] sm:text-[40px] lg:text-[42px] text-[#383838] leading-tight">
            About Geofroggy
          </h2>
          <div className="mt-2 flex justify-center">
            <Image
              src="/website-images/moreimages/Vector-4.png"
              alt=""
              width={212}
              height={14}
            />
          </div>
          <p className="mt-6 font-prose text-[16px] sm:text-[17px] text-[#4B4B4B] leading-[1.8]">
            Geofroggy is a global storytelling platform that brings geography to life through cultural experiences, personal stories, and human connection. We empower contributors from around the world to share insights that transcend borders, spark empathy, and celebrate the beauty of our shared humanity. From everyday voices to extraordinary journeys, Geofroggy is where culture becomes connection — one story at a time.
          </p>
        </div>

          <div className="grid md:grid-cols-3 gap-8 mt-10 max-w-5xl mx-auto">
            {JOURNAL_CARDS.map(({ title, description, Icon }) => (
              <div key={title} className="border-t border-[#175883]/30 pt-5">
                <Icon className="text-[#517e23]" aria-hidden="true" />
                <h3 className="font-display font-semibold text-xl text-[#175883] mt-3">{title}</h3>
                <p className="font-prose mt-2 leading-7">{description}</p>
              </div>
            ))}
          </div>
      </div>
    </section>
  );
}
