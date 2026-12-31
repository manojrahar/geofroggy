"use client";


import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BookOpen, Check, ChevronDown, Gamepad2, Globe2, Heart } from "lucide-react";
import ExplorerRig from "@/components/ExplorerRig";
import { contributorsData } from "@/lib/contributorsData";
import styles from "./Donate.module.css";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import CornerSpiralRing from "@/components/CornerSpiralRing";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";
import { useCountUp, useSectionReveal } from "@/lib/useSectionReveal";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

const gifts = [
  { amount: 10, outcome: "Translate a local dispatch" },
  { amount: 25, outcome: "Equip a village storyteller with a field kit" },
  { amount: 50, outcome: "Publish a regional photo essay" },
  { amount: 100, outcome: "Sponsor a full country spotlight" },
];
const frequencies = ["One - Time", "Monthly", "Quarterly", "Annually"];
const paymentMethods = ["Credit/Debit Card", "PayPal", "Bank Transfer"];
const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "India",
  "Nigeria",
  "South Africa",
  "Brazil",
  "Other",
];

const whyHighlights = [
  { value: "58+", label: "Countries Represented", caption: "Local voices" },
  { value: "20+", label: "Local Languages", caption: "Reviewed by locals" },
  { value: "100%", label: "Free Public Archive", caption: "No paywalls ever" },
];

const smallGiftsNotes = [
  {
    title: "Enhance the Geofroggy experience",
    description:
      "We're improving our design and navigation to make exploring global stories more intuitive, accessible, and joyful for everyone.",
    outcome: "Help readers find stories by language and region.",
    Icon: Globe2,
    tiltDeg: -0.7,
    bg: "#FFFDF5",
    border: "rgba(23, 88, 131, 0.22)",
  },
  {
    title: "Build age-appropriate learning journeys",
    description:
      "From curious kids to lifelong learners, we're designing culturally rich content and timelines tailored to different ages and stages.",
    outcome: "Help teachers build a cultural timeline for their class.",
    Icon: BookOpen,
    tiltDeg: 0.65,
    bg: "#F3FAE8",
    border: "rgba(116, 166, 52, 0.34)",
  },
  {
    title: "Spark engagement through interactivity",
    description:
      "We're developing story-based games, global scavenger hunts, and creative challenges that bring geography to life through play.",
    outcome: "Help develop a geography scavenger hunt.",
    Icon: Gamepad2,
    tiltDeg: -0.5,
    bg: "#FEF9E2",
    border: "rgba(202, 162, 62, 0.36)",
  },
];

const ORBIT_DURATION_SEC = 38;

const communityFaces = contributorsData.slice(2).map((person, index) => ({
  ...person,
  angle: index * 60,
}));

function Portrait({ person }: { person: (typeof communityFaces)[number] }) {
  return (
    <div className={styles.portrait} tabIndex={0}>
      <Image src={person.avatar} alt={person.name} fill className="object-cover rounded-full" />
      <span className={styles.tooltip}>{person.name} · {person.country}</span>
    </div>
  );
}

const movementStats = [
  { target: 82, suffix: "", label: "countries represented" },
  { target: 14500, suffix: "", label: "stories shared" },
  { target: 500, suffix: "+", label: "Cultural Tags" },
  { target: 12, suffix: "", label: "global features" },
];

const waysToGive = [
  {
    title: "One Time Donation",
    description:
      "Make a quick impact with a single gift. Every dollar helps amplify real stories from around the globe.",
    icon: "/website-images/give_1.png",
    freq: "One - Time",
    restingTiltDeg: -1.6,
  },
  {
    title: "Monthly Supporter",
    description:
      "Join our circle of monthly givers to globalize storytelling year-round. Your ongoing support keeps voices alive.",
    icon: "/website-images/give_2.png",
    freq: "Monthly",
    badge: "Most Popular",
    restingTiltDeg: 1.3,
  },
  {
    title: "Sponsor a Country/Region",
    description:
      "Fund focused cultural coverage from a place that matters to you. Help bring regional stories to light.",
    icon: "/website-images/give_3.png",
    freq: "Quarterly",
    badge: "Direct Country",
    restingTiltDeg: -1.2,
  },
  {
    title: "Corporate Giving",
    description:
      "Partner with us to align your brand with global connection and empathy. Corporate gifts create lasting change.",
    icon: "/website-images/give_4.png",
    freq: "Annually",
    restingTiltDeg: 1.6,
  },
];

interface TiltedSpiralCardProps {
  children: React.ReactNode;
  restingTiltDeg?: number;
  selected?: boolean;
  revealed?: boolean;
  delayMs?: number;
  onClick?: () => void;
}

/**
 * Tilted 3D note card with a brushed-chrome top-left CornerSpiralRing,
 * dashed border styling, and pointer-tracking 3D lift on hover.
 */
function TiltedSpiralCard({
  children,
  restingTiltDeg = 0,
  selected = false,
  revealed = true,
  delayMs = 0,
  onClick,
}: TiltedSpiralCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 16,
      ry: (x - 0.5) * 16,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  return (
    <div
      className={`h-full pt-3 transition-all duration-700 ease-out ${
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delayMs}ms`, perspective: "1000px" }}
    >
      <div
        role="button"
        aria-pressed={selected}
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.();
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative h-full cursor-pointer rounded-2xl bg-gradient-to-b from-[#FFFFFF] via-[#F9FDF4] to-[#EFF8E1] px-5 py-7 flex flex-col items-center text-center transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-primary"
        style={{
          borderWidth: "2px",
          borderStyle: "dashed",
          borderColor:
            selected || tilt.active ? "#5B8E14" : "rgba(138, 198, 60, 0.78)",
          boxShadow: tilt.active
            ? "0 24px 44px -10px rgba(23, 88, 131, 0.26), 0 12px 24px -6px rgba(138, 198, 60, 0.28)"
            : selected
              ? "0 18px 34px -8px rgba(91, 142, 20, 0.28)"
              : "0 14px 28px -8px rgba(23, 88, 131, 0.16), 0 6px 14px -4px rgba(15, 23, 42, 0.08)",
          transform: tilt.active
            ? `rotate(0deg) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-8px) scale(1.02)`
            : `rotate(${restingTiltDeg}deg)`,
        }}
      >
        <CornerSpiralRing />
        {selected && <span className={styles.planRipple} aria-hidden="true" />}
        {children}
      </div>
    </div>
  );
}

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(25);
  const [customAmount, setCustomAmount] = useState("");
  const [selectedGivingWay, setSelectedGivingWay] = useState<string | null>(null);
  const [frequency, setFrequency] = useState("One - Time");
  const [paymentMethod, setPaymentMethod] = useState("Credit/Debit Card");
  const [country, setCountry] = useState("United States");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [reaction, setReaction] = useState(0);
  const scrollTimer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(scrollTimer.current), []);

  const whySec = useSectionReveal(0.14);
  const giveSec = useSectionReveal(0.12);
  const whereSec = useSectionReveal(0.12);
  const formSec = useSectionReveal(0.12);
  const facesSec = useSectionReveal(0.12);
  const statsSec = useSectionReveal(0.15);

  const movementCounts = useCountUp(
    movementStats.map((s) => s.target),
    statsSec.revealed
  );

  const finalAmount = selectedAmount !== null ? selectedAmount : Number(customAmount) || 0;
  const milestone = gifts.filter(gift => gift.amount <= finalAmount).pop();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (finalAmount > 0 && email) {
      unlockAudio();
      playSuccessChime();
      setSubmitted(true);
    }
  };

  const scrollToForm = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("donate-form")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  };

  const selectGivingWay = (freq: string) => {
    setSelectedGivingWay(freq);
    setFrequency(freq);
    clearTimeout(scrollTimer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) scrollToForm();
    else scrollTimer.current = setTimeout(scrollToForm, 520);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Header Banner */}
      <PageHeroBanner
        image="/website-images/donate_hero.png"
        imageAlt="Geofroggy Donation"
        badge="Geofroggy Donation"
        title="Support Stories That Unite"
        description="Your generosity funds community storytellers, multilingual translations, and open cultural preservation worldwide."
      />

      {/* 2. Why Your Support Matters (White section -> frog accent on TOP-LEFT only) */}
      <section ref={whySec.ref} className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <ParallaxAccent
          speed={-0.06}
          className="hidden lg:block pointer-events-none absolute -top-10 -left-4"
        >
          <Image
            src="/website-images/abstractart2.png"
            alt=""
            width={136}
            height={138}
            className="rotate-[-6deg] opacity-55"
          />
        </ParallaxAccent>

        <div
          className={`relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 transition-all duration-700 ease-out ${
            whySec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display font-medium text-[26px] text-secondary">
                Our Impact
              </span>
            </div>
            <h2 className="font-display text-[36px] font-semibold leading-tight text-[#383838] sm:text-[42px]">
              Why Your Support Matters
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-1.svg"
                alt=""
                width={240}
                height={10}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 text-left">
              <div className="border-l-4 border-secondary pl-4 mb-4">
                <p className="font-display text-[18.5px] sm:text-[21px] font-semibold text-primary leading-snug">
                  You&apos;re Not Just Donating — You&apos;re Amplifying Humanity
                </p>
              </div>

              <p className="font-prose text-[16px] leading-relaxed text-[#4B4B4B] mb-7">
                Geofroggy exists to unite people through personal stories, shared culture, and geographic curiosity. With your support, we fund contributors in underserved regions, translate stories into local languages, and grow a global archive rooted in empathy.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {whyHighlights.map((item) => (
                  <div
                    key={item.label}
                    tabIndex={0}
                    className={`${styles.tile} rounded-tl-[16px] rounded-br-[16px] rounded-tr-[6px] rounded-bl-[6px] border border-[#175883]/20 bg-[#F4F9FC] px-3.5 py-3 text-center shadow-2xs`}
                  >
                    <div className="font-display font-bold text-[22px] text-primary leading-none">
                      {item.value}
                    </div>
                    <div className="font-prose text-[11.5px] font-medium text-[#525252] mt-1">
                      {item.label}
                    </div>
                    <span className={styles.caption}>{item.caption}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`lg:col-span-6 ${styles.quote}`}>
              <span className={styles.heartFrog} aria-hidden="true">
                <ExplorerRig pose={4} />
                <span className={styles.eye} />
                <span className={styles.eye} />
              </span>
              <SpiralDiaryCard
                ringCount={10}
                bodyClassName="pt-10 pb-8 px-7 sm:px-9"
              >
                <div className="relative">
                  <p className="font-quote text-[19px] sm:text-[21px] font-bold leading-8 text-primary">
                    “When I shared my story, I didn&apos;t just write history — I felt seen.”
                  </p>
                  <div className="mt-5 flex items-center gap-3.5">
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#8AC63C] shadow-sm relative">
                      <Image
                        src="/website-images/contributor1.png"
                        alt="Contributor"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="font-script text-[22px] text-primary">
                      A contributor from Sierra Leone
                    </span>
                  </div>
                </div>
              </SpiralDiaryCard>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How Would You Like to Give? (3D Tilted Spiral-Ring Note Cards) */}
      <section
        ref={giveSec.ref}
        className="relative overflow-hidden py-20 sm:py-24 green-patch-bg border-y border-secondary/15"
      >
        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-[36px] font-semibold leading-tight text-[#383838] sm:text-[42px]">
              How Would You Like to Give?
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>
            <p className="font-prose text-[15.5px] sm:text-[16.5px] text-[#4B4B4B] leading-relaxed mt-4">
              Every contribution helps us build a more connected world. Choose the way of giving that works best for you — one-time, monthly, or in honor of someone special.
            </p>
          </div>

          <div className="mt-12 pb-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {waysToGive.map((card, idx) => (
              <TiltedSpiralCard
                key={card.title}
                restingTiltDeg={card.restingTiltDeg}
                selected={selectedGivingWay === card.freq}
                revealed={giveSec.revealed}
                delayMs={idx * 100}
                onClick={() => selectGivingWay(card.freq)}
              >
                {card.badge && <span className={styles.ink}>{card.badge}</span>}
                <div className="relative z-10 mt-3 mb-4 h-16 w-16 rounded-full bg-[#8AC63C]/22 flex items-center justify-center group-hover:scale-110 group-hover:rotate-[24deg] transition-all duration-500 shadow-2xs">
                  <Image
                    src={card.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
                <h3 className="relative z-10 mb-2 font-display text-[17.5px] font-semibold text-[#1F1F1F] group-hover:text-[#175883] transition-colors">
                  {card.title}
                </h3>
                <p className="relative z-10 font-prose text-[13px] leading-relaxed text-[#4B4B4B] flex-1">
                  {card.description}
                </p>
                <span
                  className={`relative z-10 mt-4 inline-flex items-center px-3.5 py-1 rounded-full font-display text-[12px] font-semibold transition-colors ${
                    selectedGivingWay === card.freq
                      ? styles.chosen
                      : "bg-[#175883]/10 text-[#175883] group-hover:bg-[#175883] group-hover:text-white"
                  }`}
                >
                  {selectedGivingWay === card.freq ? "✓ Chosen Plan" : `Select ${card.freq}`}
                </span>
              </TiltedSpiralCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Where Money Goes: Small Gifts. Big Ripples. (Donation Box + Enlarged Image + Quote Below + Centered CTA) */}
      <section ref={whereSec.ref} className={`relative overflow-hidden py-20 sm:py-24 bg-white ${styles.ripples}`}>
        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div
            className={`relative mb-5 transition-all duration-700 ease-out ${
              whereSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display font-medium text-[22px] text-secondary">
                Where Money Goes
              </span>
            </div>
            <h2 className="font-display text-[34px] sm:text-[42px] font-bold leading-tight text-[#1F1F1F]">
              Small Gifts. Big Ripples.
            </h2>
            <div className="mt-2">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={224}
                height={14}
              />
            </div>
            <p className="mt-6 font-display font-semibold text-[16px] text-[#383838]">
              Your support helps us:
            </p>
          </div>

          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch transition-all duration-700 delay-100 ease-out ${
              whereSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Left Column: Impact Donation Box with 3 Sticky-Note Slips */}
            <div className="lg:col-span-6 flex">
              {/* Cultural Impact Donation Box */}
              <div className="w-full flex flex-col justify-between rounded-tl-[24px] rounded-br-[24px] rounded-tr-[12px] rounded-bl-[12px] border-2 border-[#175883]/30 bg-gradient-to-b from-[#EDF5FA] to-[#E1EEF7] shadow-[0_18px_40px_-14px_rgba(23,88,131,0.22)] overflow-hidden">
                {/* Clean Donation Box Header */}
                <div className="bg-gradient-to-r from-[#134B70] via-[#175883] to-[#1D6A9C] px-5 py-3 flex items-center border-b-2 border-[#103D5B]">
                  <span className="font-display text-[13.5px] font-semibold tracking-wide text-white inline-flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#8AC63C] fill-[#8AC63C]" />
                    Cultural Impact Donation Box
                  </span>
                </div>

                {/* 3 Points Inside as Sticky Note Slips */}
                <div className="flex-1 flex flex-col justify-between p-4 sm:p-5 gap-3.5">
                  {smallGiftsNotes.map(({ title, description, outcome, Icon, tiltDeg, bg, border }) => (
                    <div
                      key={title}
                      tabIndex={0}
                      className={`group ${styles.slip} rounded-xl p-4 shadow-[0_6px_16px_-4px_rgba(23,88,131,0.14)] hover:shadow-[0_14px_28px_-6px_rgba(23,88,131,0.22)] transition-all duration-300 ease-out hover:rotate-0 hover:-translate-y-0.5 flex items-start gap-3.5`}
                      style={{
                        backgroundColor: bg,
                        border: `1.5px solid ${border}`,
                        rotate: `${tiltDeg}deg`,
                      }}
                    >
                      <span className="w-9 h-9 rounded-lg bg-white border border-[#175883]/20 text-[#175883] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs group-hover:scale-105 group-hover:bg-[#175883] group-hover:text-white transition-all">
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="font-display font-semibold text-[15px] text-[#175883] mb-0.5">
                          {title}
                        </h3>
                        <p className="font-prose text-[13.5px] text-[#444444] leading-relaxed">
                          {description}
                        </p>
                        <span className={styles.caption}>{outcome}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Equal-Height Volunteer Image Matching Left Card */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[340px] lg:min-h-full p-2">
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rounded-tl-[32px] rounded-br-[32px] rounded-tr-[14px] rounded-bl-[14px] bg-[#8AC63C] rotate-[2.2deg] shadow-md"
                />
                <div className={`${styles.volunteer} relative w-full h-full min-h-[340px] rounded-tl-[28px] rounded-br-[28px] rounded-tr-[12px] rounded-bl-[12px] overflow-hidden border-2 border-white shadow-[0_24px_48px_-12px_rgba(23,88,131,0.3)] -rotate-[1deg] hover:rotate-0 transition-transform duration-500`}>
                  <Image
                    src="/website-images/small_gifts_volunteer.jpg"
                    alt="Geofroggy volunteers collaborating"
                    fill
                    loading="eager"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Stretched Animated Spiral Quote Card Below Section Columns */}
          <div
            className={`mt-9 w-full transition-all duration-700 delay-150 ease-out ${
              whereSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <SpiralDiaryCard
              ringCount={18}
              showTearLine={false}
              bodyClassName="pt-8 pb-6 px-6 sm:px-9"
            >
              <div className={styles.pond} aria-hidden="true">
                <span className={styles.water} />
                <ExplorerRig pose={0} />
              </div>
              <blockquote className="sm:pr-36 border-l-4 border-[#8AC63C] pl-4 sm:pl-5 font-prose text-[15px] sm:text-[16px] text-[#3F3F3F] leading-relaxed">
                Every contribution helps us grow with integrity—and when we have more than we need, we give back. Our long-term goal is to fund cultural education, support young storytellers, and keep the world a little more connected.
              </blockquote>
            </SpiralDiaryCard>
          </div>

          {/* Centered Donate Now CTA Below Full-Width Quote Card */}
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={scrollToForm}
              className={`btn-theme gap-2 active:scale-95 cursor-pointer ${styles.donateNow}`}
            >
              <Heart className="w-4 h-4 fill-current" />
              Donate Now
            </button>
          </div>
        </div>
      </section>

      {/* 5. Compact "Make Your Gift" Form with Rectangle-19 backdrop */}
      <section id="donate-form" ref={formSec.ref} className="scroll-mt-16 relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-white border-t border-secondary/15">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            loading="eager"
            className="object-cover opacity-85"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div
            className={`mb-8 text-center transition-all duration-700 ${
              formSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="font-display text-[34px] font-semibold leading-tight text-[#383838] sm:text-[40px]">
              Make Your Gift
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-1.svg"
                alt=""
                width={240}
                height={10}
              />
            </div>
          </div>

          <div className="mx-auto max-w-[700px] rounded-tl-[26px] rounded-br-[26px] rounded-tr-[12px] rounded-bl-[12px] bg-white px-5 py-6 sm:px-8 sm:py-7 card-hover-effect">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-3 text-secondary">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="font-display text-[22px] font-semibold text-[#1F1F1F] mb-2">
                  Your pledge is ready
                </h3>
                <p className="font-prose text-[14.5px] text-[#4B4B4B] max-w-md mx-auto">
                  Your pledge of ${finalAmount} ({frequency}) helps preserve living cultural voices around the globe. Contact the team to arrange payment.
                  <a className="block mt-4 text-primary font-semibold underline" href={`mailto:hello@geofroggy.com?subject=Donation%20pledge&body=${encodeURIComponent([finalAmount, frequency, paymentMethod, country, email, note].join("\n"))}`}>Open pledge email</a>
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-theme animate-btn-shake mt-6 active:scale-95 cursor-pointer"
                >
                  Edit pledge
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative space-y-4">
                <span key={reaction} className={styles.mascot} aria-hidden="true" />
                {/* Frequency Selector */}
                <div>
                  <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    Giving Frequency
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {frequencies.map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => { setFrequency(freq); setSelectedGivingWay(null); }}
                        className={`h-10 py-1.5 px-3 rounded-full text-[13px] font-display font-semibold border-2 transition-all cursor-pointer active:scale-95 ${
                          frequency === freq
                            ? "bg-primary border-primary text-white shadow-xs"
                            : "bg-white border-[#175883]/25 text-[#383838] hover:border-[#8ac63c]"
                        }`}
                      >
                        {freq}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Single-Row Amount Selector + Custom */}
                <div>
                  <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    Select Amount (USD)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {gifts.map(({ amount: amt }) => (
                      <button
                        key={amt}
                        type="button"
                        aria-pressed={selectedAmount === amt}
                        onPointerEnter={() => setReaction(value => value + 1)}
                        onFocus={() => setReaction(value => value + 1)}
                        onClick={() => {
                          setReaction(value => value + 1);
                          setSelectedAmount(amt);
                          setCustomAmount("");
                        }}
                        className={`h-10 rounded-xl text-[14.5px] font-display font-semibold border-2 transition-all cursor-pointer active:scale-95 ${
                          selectedAmount === amt
                            ? "bg-secondary border-secondary text-white shadow-sm"
                            : "bg-white border-[#175883]/25 text-[#383838] hover:border-secondary"
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                    <div className="relative col-span-2 sm:col-span-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5E5E5E] text-[13.5px] font-semibold pointer-events-none">
                        $
                      </span>
                      <input
                        type="number"
                        min="1"
                        placeholder="Custom"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(null);
                        }}
                        className={`w-full h-10 pl-7 pr-2.5 rounded-xl border-2 text-[13.5px] font-prose focus:outline-none transition-all ${
                          selectedAmount === null && customAmount
                            ? "border-secondary bg-[#F4FAE9] font-semibold text-[#175883]"
                            : "border-[#175883]/25 bg-white focus:border-secondary"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method, Country & Receipt Email in one clean balanced row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                      Payment Method
                    </label>
                    <div className="relative">
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full h-10 appearance-none rounded-xl border-2 border-[#175883]/20 bg-white pl-3 pr-8 font-prose text-[13.5px] text-[#1F1F1F] focus:border-secondary focus:outline-none"
                      >
                        {paymentMethods.map((pm) => (
                          <option key={pm} value={pm}>
                            {pm}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                      Country of Residence
                    </label>
                    <div className="relative">
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full h-10 appearance-none rounded-xl border-2 border-[#175883]/20 bg-white pl-3 pr-8 font-prose text-[13.5px] text-[#1F1F1F] focus:border-secondary focus:outline-none"
                      >
                        {countries.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                      Email address
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full h-10 rounded-xl border-2 border-[#175883]/20 bg-white px-3 font-prose text-[13.5px] text-[#1F1F1F] placeholder:text-[#9CA3AF] focus:border-secondary focus:outline-none"
                    />
                  </div>
                </div>

                {/* Dedication Note (Slightly taller: 3 rows) */}
                <div>
                  <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    Dedication Note (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="In honor of someone, or a message to our community..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-xl border-2 border-[#175883]/20 bg-white py-2 px-3 font-prose text-[13.5px] text-[#1F1F1F] placeholder:text-[#9CA3AF] focus:border-secondary focus:outline-none"
                  />
                </div>

                <div className={styles.unlock} aria-live="polite">
                  <span key={finalAmount} className={styles.giftStamp}>
                    <Heart size={18} fill="currentColor" />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-primary">What Your Gift Unlocks</p>
                    <p className="text-sm">
                      {milestone ? `Example: ${milestone.outcome}` : "Your gift supports community storytelling."}
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={finalAmount <= 0}
                  className="btn-theme w-full !py-3.5 !text-[15.5px] disabled:opacity-50 gap-2 active:scale-95 cursor-pointer"
                >
                  <Heart className="w-5 h-5 fill-current" />
                  Pledge ${finalAmount} {frequency === "One - Time" ? "Now" : `(${frequency})`}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. Real Stories, Real People: Faces Behind the Movement (Continuous Horizontal Elliptical Orbit) */}
      <section ref={facesSec.ref} className="relative overflow-hidden bg-white py-12 sm:py-16">
        <div
          className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-10 flex items-center justify-center transition-all duration-700 ease-out ${
            facesSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className={`${styles.orbit} relative flex items-center justify-center w-full md:h-[456px] lg:h-[505px] xl:h-[500px] [--orbit-rx:315px] [--orbit-ry:185px] lg:[--orbit-rx:420px] lg:[--orbit-ry:200px] xl:[--orbit-rx:510px] xl:[--orbit-ry:195px]`}>
            {/* Faint Concentric Elliptical Orbit Track Rings (Desktop/Tablet) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute w-[630px] h-[370px] lg:w-[840px] lg:h-[400px] xl:w-[1020px] xl:h-[390px] rounded-[50%] border border-dashed border-[#175883]/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute w-[500px] h-[296px] lg:w-[680px] lg:h-[322px] xl:w-[830px] xl:h-[314px] rounded-[50%] border border-[#8AC63C]/22"
            />

            {/* Continuously Revolving Elliptical Portraits (Never Pauses on Hover; Portraits Stay Circular & Upright) */}
            <div
              className="pointer-events-none hidden md:block absolute inset-0 z-20"
            >
              {communityFaces.map((face) => {
                const xDelay = -((face.angle / 360) * ORBIT_DURATION_SEC);
                const yDelay = -((((face.angle + 90) % 360) / 360) * ORBIT_DURATION_SEC);

                return (
                  <div key={face.avatar} className="absolute left-1/2 top-1/2">
                    <div
                      className="animate-ellipse-x"
                      style={{ animationDelay: `${xDelay.toFixed(3)}s` }}
                    >
                      <div
                        className="animate-ellipse-y"
                        style={{ animationDelay: `${yDelay.toFixed(3)}s` }}
                      >
                        <div className="-translate-x-1/2 -translate-y-1/2">
                          <Portrait person={face} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Centered Text Block */}
            <div className="relative z-10 text-center max-w-[360px] sm:max-w-[440px] md:max-w-[390px] lg:max-w-[500px] xl:max-w-[620px] mx-auto px-2">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
                <span className="font-display font-medium text-[20px] sm:text-[22px] text-secondary">
                  Real Stories, Real People
                </span>
              </div>
              <h2 className="font-display font-bold text-[32px] sm:text-[36px] lg:text-[38px] text-[#1F1F1F] leading-tight">
                Faces Behind the Movement
              </h2>
              <div className="mt-2.5 flex justify-center">
                <Image
                  src="/website-images/moreimages/Vector-4.png"
                  alt=""
                  width={212}
                  height={14}
                />
              </div>
              <p className="mt-4 font-prose text-[15px] sm:text-[15.5px] text-[#4B4B4B] leading-relaxed">
                Every story on Geofroggy is rooted in lived experience — from remote villages to vibrant cities. When you support us, you&apos;re empowering real people to share their truths, preserve their cultures, and connect us all through the power of storytelling.
              </p>

              {/* Mobile Portrait Cluster */}
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-10 mt-8 md:hidden">
                {communityFaces.map((face) => (
                  <Portrait key={face.avatar} person={face} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Global Impact Count-Up Stats Bar */}
      <section ref={statsSec.ref} className="bg-[#F6FAF4] border-t border-[#175883]/12 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {movementStats.map((stat, idx) => (
              <div
                key={stat.label}
                tabIndex={0}
                className={`${styles.stat} rounded-tl-[20px] rounded-br-[20px] rounded-tr-[8px] rounded-bl-[8px] bg-white border border-[#175883]/18 px-5 py-6 text-center shadow-[0_8px_22px_-8px_rgba(23,88,131,0.14)] hover:-translate-y-1 hover:border-[#8AC63C] transition-all duration-700 ease-out ${
                  statsSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <div className="font-display font-bold text-[34px] sm:text-[42px] text-[#8AC63C] leading-none">
                  {movementCounts[idx].toLocaleString()}
                  {stat.suffix}
                </div>
                <p className="font-prose text-[13.5px] sm:text-[14.5px] font-medium text-[#4B4B4B] mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
