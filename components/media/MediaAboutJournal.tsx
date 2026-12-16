"use client";

import React, { useId } from "react";
import Image from "next/image";
import { Compass, Landmark, Users, type LucideIcon } from "lucide-react";
import ExplorerRig from "@/components/ExplorerRig";
import SoftboardPin, { type PinColor } from "@/components/SoftboardPin";
import { useSectionReveal } from "@/lib/useSectionReveal";
import styles from "./MediaAboutJournal.module.css";

interface JournalCardItem {
  title: string;
  description: string;
  Icon: LucideIcon;
  pinColor: PinColor;
  pinAngle: string;
  restingTilt: string;
  topEdgePath: string;
  bottomEdgePath: string;
}

const JOURNAL_CARDS: JournalCardItem[] = [
  {
    title: "Stories Without Borders",
    description:
      "From bustling cities to remote villages, explore stories from every corner of the world.",
    Icon: Compass,
    pinColor: "blue",
    pinAngle: "-rotate-3",
    restingTilt: "xl:-rotate-[1.4deg]",
    topEdgePath:
      "M0,12 L0,5 Q14,2 28,6 L44,3 Q60,7 78,4 L96,2 Q115,6 134,3 L152,6 Q170,2 188,5 L206,3 Q224,7 242,4 L260,6 L260,12 Z",
    bottomEdgePath:
      "M0,0 L260,0 L260,6 Q244,9 228,5 L210,8 Q192,3 174,7 L156,4 Q138,9 120,6 L102,8 Q84,3 66,7 L48,4 Q30,9 14,6 L0,7 Z",
  },
  {
    title: "Culture Comes Alive",
    description:
      "Discover traditions, festivals, and heritage that make our world unique.",
    Icon: Landmark,
    pinColor: "green",
    pinAngle: "rotate-2",
    restingTilt: "xl:rotate-[0.7deg]",
    topEdgePath:
      "M0,12 L0,6 Q16,2 32,5 L50,2 Q68,7 86,4 L104,6 Q122,2 140,5 L158,3 Q176,7 194,4 L212,2 Q230,6 246,4 L260,5 L260,12 Z",
    bottomEdgePath:
      "M0,0 L260,0 L260,5 Q242,9 224,6 L206,8 Q188,4 170,7 L152,3 Q134,9 116,5 L98,8 Q80,3 62,7 L44,4 Q26,8 10,5 L0,6 Z",
  },
  {
    title: "People Bring Us Together",
    description:
      "Share, learn and connect with a global community of curious minds.",
    Icon: Users,
    pinColor: "blue",
    pinAngle: "rotate-3",
    restingTilt: "xl:-rotate-[1.1deg]",
    topEdgePath:
      "M0,12 L0,4 Q15,7 30,3 L48,6 Q66,2 84,5 L102,3 Q120,7 138,4 L156,6 Q174,2 192,5 L210,3 Q228,7 244,4 L260,6 L260,12 Z",
    bottomEdgePath:
      "M0,0 L260,0 L260,7 Q246,4 228,8 L210,5 Q192,9 174,6 L156,8 Q138,3 120,7 L102,4 Q84,9 66,5 L48,8 Q30,3 14,6 L0,5 Z",
  },
];

function JournalParchmentCard({
  item,
  revealed,
  delayMs,
}: {
  item: JournalCardItem;
  revealed: boolean;
  delayMs: number;
}) {
  const Icon = item.Icon;

  return (
    <article
      className={`group relative flex flex-col h-full transition-all duration-500 ease-out ${
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div
        className={`relative flex-1 flex flex-col bg-[#FCF7E8] px-5 xl:px-6 pt-7 xl:pt-8 pb-6 xl:pb-7 text-center transition-all duration-300 ease-out ${item.restingTilt} group-hover:rotate-0 group-hover:-translate-y-1.5`}
        style={{
          borderLeft: "1px solid rgba(188, 168, 128, 0.34)",
          borderRight: "1px solid rgba(188, 168, 128, 0.34)",
          backgroundImage:
            "radial-gradient(circle at 24% 18%, rgba(255, 255, 255, 0.78) 0%, transparent 56%), radial-gradient(circle at 82% 88%, rgba(212, 189, 142, 0.14) 0%, transparent 58%)",
          filter:
            "drop-shadow(0 10px 18px rgba(68, 52, 26, 0.14)) drop-shadow(0 2px 5px rgba(23, 88, 131, 0.08))",
        }}
      >
        <SoftboardPin
          color={item.pinColor}
          angleClass={item.pinAngle}
          className="!-top-5 scale-[0.9]"
        />

        {/* Subtle organic top torn edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 12"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -top-[10px] -left-[1px] w-[calc(100%+2px)] h-[11px]"
        >
          <path d={item.topEdgePath} fill="#FCF7E8" />
          <path
            d={item.topEdgePath.replace("M0,12 L0,", "M0,").replace(" L260,12 Z", "")}
            fill="none"
            stroke="rgba(188, 168, 128, 0.36)"
            strokeWidth="1"
          />
        </svg>

        {/* Subtle organic bottom torn edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 12"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-[10px] -left-[1px] w-[calc(100%+2px)] h-[11px]"
        >
          <path d={item.bottomEdgePath} fill="#FCF7E8" />
          <path
            d={item.bottomEdgePath.replace("M0,0 L260,0 L260,", "M260,").replace(" Z", "")}
            fill="none"
            stroke="rgba(188, 168, 128, 0.36)"
            strokeWidth="1"
          />
        </svg>

        <div className="mx-auto mb-3.5 w-11 h-11 xl:w-12 xl:h-12 rounded-full bg-[#175883]/[0.08] border border-[#175883]/20 flex items-center justify-center text-[#175883] transition-transform duration-300 group-hover:scale-105">
          <Icon className="w-5 h-5 xl:w-[22px] xl:h-[22px]" strokeWidth={2} aria-hidden="true" />
        </div>

        <h3 className="font-display font-semibold text-[18px] xl:text-[19.5px] leading-[1.26] text-[#175883] mb-2.5">
          {item.title}
        </h3>

        <p className="font-prose text-[13.5px] sm:text-[14px] xl:text-[14.5px] text-[#4A4A4A] leading-[1.64] flex-1">
          {item.description}
        </p>

        {/* Delicate hand-drawn green stroke accent */}
        <div className="mt-4 flex justify-center" aria-hidden="true">
          <svg width="66" height="8" viewBox="0 0 66 8" fill="none">
            <path
              d="M3 5.5 C21 2, 44 2.4, 63 4.8"
              stroke="#8AC63C"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </article>
  );
}

function ExplorerFrogScene({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative flex items-end justify-center select-none ${
        compact ? "w-[195px]" : "w-full max-w-[330px] mx-auto pt-6 pb-4"
      }`}
    >
      {/* Painterly green botanical foliage rising tall along the left edge */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-3 -left-5 xl:-left-6 z-0 ${
          compact ? "w-28 opacity-90" : "w-[165px] xl:w-[220px] opacity-95"
        }`}
      >
        <Image
          src="/explorer/media-leaves-left.png"
          alt=""
          width={437}
          height={760}
          className="w-full h-auto object-contain drop-shadow-[0_6px_12px_rgba(32,58,18,0.14)]"
        />
      </div>

      {/* Unfolded vintage parchment world travel map underneath signpost & frog feet */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-3 left-1/2 -translate-x-[45%] z-[5] ${
          compact ? "w-[175px]" : "w-[250px] xl:w-[310px]"
        }`}
      >
        <Image
          src="/explorer/media-map-mat.png"
          alt=""
          width={850}
          height={520}
          className="w-full h-auto object-contain drop-shadow-[0_8px_14px_rgba(68,48,24,0.20)]"
        />
      </div>

      {/* Handcrafted wooden signpost ("Explore", "Share", "Connect") */}
      <div
        className={`relative z-10 shrink-0 ${
          compact ? "w-[86px] -mr-5 mb-2.5" : "w-[126px] xl:w-[164px] -mr-8 xl:-mr-10 mb-4 xl:mb-5"
        }`}
      >
        <Image
          src="/explorer/media-signpost.png"
          alt="Wooden signpost pointing Explore, Share, Connect"
          width={472}
          height={680}
          className="w-full h-auto object-contain drop-shadow-[0_10px_16px_rgba(52,32,14,0.22)]"
        />
      </div>

      {/* Official GeoFroggy Explorer Frog interacting with Earth Globe */}
      <div className="relative z-20 shrink-0 mb-1.5 xl:mb-2">
        <div
          className={`${styles.frogRigWrap} ${
            compact ? "w-[116px]" : "w-[162px] xl:w-[204px]"
          }`}
          style={{
            filter: "drop-shadow(0 12px 18px rgba(42, 32, 16, 0.22))",
          }}
        >
          <ExplorerRig pose={7} />
        </div>
      </div>
    </div>
  );
}

function TravelPolaroidsCluster({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative flex items-end justify-center select-none ${
        compact ? "w-[205px]" : "w-full max-w-[300px] mx-auto pt-4 pb-2"
      }`}
    >
      {/* Painterly green botanical foliage framing upper/outer right edge */}
      {!compact && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 xl:-top-8 -right-4 xl:-right-6 z-0 w-[148px] xl:w-[196px] opacity-90"
        >
          <Image
            src="/explorer/media-leaves-left.png"
            alt=""
            width={437}
            height={760}
            className="w-full h-auto object-contain -scale-x-100 drop-shadow-[0_6px_12px_rgba(32,58,18,0.14)]"
          />
        </div>
      )}

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Top Travel Polaroid: Authentic Ethiopian Timkat Celebration */}
        <div
          className={`group/photo relative bg-[#FCFBF7] border border-[#E6DFC8] shadow-[0_12px_24px_-8px_rgba(32,38,44,0.22)] transition-transform duration-300 ease-out hover:-translate-y-1 hover:rotate-[-2deg] ${
            compact
              ? "w-[132px] p-1.5 pb-4 -rotate-[4deg] -translate-x-4"
              : "w-[174px] xl:w-[214px] p-2 xl:p-2.5 pb-5 xl:pb-6 -rotate-[5deg] -translate-x-4 xl:-translate-x-6"
          }`}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDE6D6]">
            <Image
              src="/website-images/hero/timkat_ethiopia.png"
              alt="Timkat cultural festival gathering with embroidered umbrellas in Ethiopia"
              fill
              sizes="(max-width: 768px) 140px, 220px"
              className="object-cover object-[50%_38%] transition-transform duration-500 ease-out group-hover/photo:scale-105"
            />
          </div>
          <p className="mt-1.5 font-prose text-[10px] xl:text-[11px] tracking-wide text-[#6A5D4D] text-center">
            Timkat Festival · Ethiopia
          </p>
        </div>

        {/* Overlapping Lower Polaroid: Authentic Architectural Heritage (Amer Fort) */}
        <div
          className={`group/photo relative bg-[#FCFBF7] border border-[#E6DFC8] shadow-[0_14px_26px_-8px_rgba(32,38,44,0.24)] transition-transform duration-300 ease-out hover:-translate-y-1 hover:rotate-[2deg] ${
            compact
              ? "w-[134px] p-1.5 pb-4 -mt-9 translate-x-4 rotate-[5deg]"
              : "w-[176px] xl:w-[216px] p-2 xl:p-2.5 pb-5 xl:pb-6 -mt-10 xl:-mt-12 translate-x-3 xl:translate-x-1 rotate-[5deg]"
          }`}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDE6D6]">
            <Image
              src="/website-images/heritage_amer_courtyard.jpg"
              alt="Historic sandstone courtyard pavilion and arches at Amer Fort"
              title="Amer Fort inner courtyard — Photo by Vyacheslav Argenberg (Wikimedia Commons, CC BY 4.0)"
              fill
              sizes="(max-width: 768px) 140px, 220px"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover/photo:scale-105"
            />
          </div>
          <p className="mt-1.5 font-prose text-[10px] xl:text-[11px] tracking-wide text-[#6A5D4D] text-center">
            Amer Courtyard · India
          </p>
        </div>

        {/* Authentic Cutout Vintage Rangefinder Camera below caption without obscuring text */}
        <div
          className={`pointer-events-none relative z-20 ${
            compact
              ? "w-[96px] -mt-3 self-end mr-0"
              : "w-[138px] xl:w-[174px] -mt-2 xl:-mt-3 self-end -mr-1 xl:translate-x-2"
          }`}
        >
          <Image
            src="/explorer/media-vintage-camera.png"
            alt="Vintage analog travel camera"
            width={641}
            height={480}
            className="w-full h-auto object-contain drop-shadow-[0_12px_18px_rgba(24,20,14,0.26)]"
          />
        </div>
      </div>
    </div>
  );
}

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

        {/* Desktop & Responsive Journal Composition */}
        <div className="mt-8 sm:mt-10 xl:grid xl:grid-cols-[324px_minmax(0,1fr)_294px] xl:items-center xl:gap-5">
          {/* Desktop LEFT: Signpost + Official Globe Explorer Frog + Botanical Foliage */}
          <div className="hidden xl:block xl:self-center xl:-mt-10 pb-1">
            <ExplorerFrogScene />
          </div>

          {/* CENTER: Three Curated Journal Parchment Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-5 xl:gap-5 items-stretch max-w-sm md:max-w-none mx-auto">
            {JOURNAL_CARDS.map((card, idx) => (
              <JournalParchmentCard
                key={card.title}
                item={card}
                revealed={revealed}
                delayMs={idx * 110}
              />
            ))}
          </div>

          {/* Desktop RIGHT: Overlapping Cultural Polaroids + Matte Vintage Camera */}
          <div className="hidden xl:block xl:self-center xl:-mt-10 pb-1">
            <TravelPolaroidsCluster />
          </div>
        </div>

        {/* Tablet Companion Layout (md to lg): Balanced Left & Right Sidepieces Under Cards */}
        <div className="hidden md:grid xl:hidden grid-cols-2 items-center gap-8 max-w-3xl mx-auto mt-10 pt-2">
          <ExplorerFrogScene />
          <TravelPolaroidsCluster />
        </div>

      {/* Mobile Companion Layout (< md): Compact Supporting Frog + Single Polaroid + Mini Camera */}
        <div className="flex md:hidden items-end justify-center gap-4 mt-9 pt-2">
          <div className="relative flex flex-col items-center shrink-0">
            <Image
              src="/explorer/media-map-mat.png"
              alt=""
              width={850}
              height={520}
              className="pointer-events-none absolute -bottom-1.5 w-[140px] h-auto object-contain opacity-90"
            />
            <div className="relative z-10 w-[124px]">
              <ExplorerRig pose={7} />
            </div>
          </div>
          <div className="relative shrink-0">
            <div className="group/photo relative bg-[#FCFBF7] border border-[#E6DFC8] shadow-[0_10px_20px_-8px_rgba(32,38,44,0.22)] w-[144px] p-1.5 pb-4 rotate-[3.5deg]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDE6D6]">
                <Image
                  src="/website-images/heritage_amer_courtyard.jpg"
                  alt="Historic sandstone courtyard pavilion at Amer Fort"
                  fill
                  sizes="150px"
                  className="object-cover object-center"
                />
              </div>
              <p className="mt-1 font-prose text-[9.5px] tracking-wide text-[#6A5D4D] text-center">
                Amer Courtyard · India
              </p>
            </div>
            <Image
              src="/explorer/media-vintage-camera.png"
              alt=""
              width={641}
              height={480}
              className="pointer-events-none relative z-20 -mt-6 ml-auto -mr-1 w-[74px] h-auto object-contain drop-shadow-[0_6px_10px_rgba(24,20,14,0.24)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
