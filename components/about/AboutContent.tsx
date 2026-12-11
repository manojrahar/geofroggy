"use client";

import Explorer from "@/components/Explorer";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Globe2, BookOpen, Tags, Languages, Users } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";
import AboutBannerShowcase from "@/components/about/AboutBannerShowcase";
import { useCountUp, useSectionReveal } from "@/lib/useSectionReveal";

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

const philosophyCircles = [
  { src: "/website-images/culture_about_3.png", title: "Shared Gatherings" },
  { src: "/website-images/around-the-world-2.jpg", title: "Living Heritage" },
  { src: "/website-images/hero/mardi_gras.png", title: "Vibrant Festivals" },
  { src: "/website-images/around-the-world-1.jpg", title: "Cultural Expression" },
];

export default function AboutContent() {
  const explore = useSectionReveal(0.14);
  const phil = useSectionReveal(0.12);
  const statsSec = useSectionReveal(0.14);
  const mission = useSectionReveal(0.14);
  const vision = useSectionReveal(0.14);
  const banner = useSectionReveal(0.2);

  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [hoveredCircle, setHoveredCircle] = useState<number | null>(null);
  const [circleTilt, setCircleTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (!phil.revealed || hoveredCircle !== null) return;
    const timer = setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % philosophyCircles.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [phil.revealed, hoveredCircle]);

  const explorePeopleCount = useCountUp([5000], explore.revealed)[0];
  const statCounts = useCountUp(
    stats.map((s) => s.target),
    statsSec.revealed
  );

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Hero Header: Behind the Frog / The Heart of Geofroggy */}
      <PageHeroBanner
        image="/website-images/Rectangle-86.jpg"
        imageAlt="Geofroggy Community"
        badge="Behind the Frog"
        title="The Heart of Geofroggy"
      />

      {/* 2. Explore the World Through Human Stories (White section -> frog accent on LEFT only) */}
      <section
        ref={explore.ref}
        className="py-20 sm:py-24 lg:py-28 bg-white relative overflow-hidden"
      >
        <ParallaxAccent
          speed={-0.06}
          className="hidden lg:block absolute -top-10 -left-4 pointer-events-none"
        >
          <Image
            src="/website-images/abstractart2.png"
            alt=""
            width={136}
            height={138}
            className="rotate-[-6deg] opacity-55"
          />
        </ParallaxAccent>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Puzzle Collage + 5000+ People Connected Counter */}
            <div
              className={`relative flex justify-center lg:justify-start group transition-all duration-700 ease-out pt-4 ${
                explore.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative w-full max-w-[520px]">
                <div className="absolute top-2 left-0 sm:top-4 sm:left-2 z-10 pointer-events-none">
                  <div className="font-display font-bold text-[34px] sm:text-[42px] text-[#8AC63C] leading-none">
                    {explorePeopleCount}
                    <span className="ml-1.5 sm:ml-2">+</span>
                  </div>
                  <div className="font-display font-semibold text-[16px] sm:text-[18px] text-[#1F1F1F] mt-1">
                    People Connected
                  </div>
                </div>
                <Image
                  src="/website-images/about_explore.png"
                  alt="Explore the world through human stories"
                  width={560}
                  height={500}
                  className="w-full h-auto object-contain drop-shadow-[0_14px_30px_rgba(23,88,131,0.16)]"
                />
              </div>
            </div>

            {/* Right: Narrative Copy */}
            <div
              className={`transition-all duration-700 delay-150 ease-out ${
                explore.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-2 mb-2.5">
                <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
                <span className="font-display font-medium text-[24px] text-secondary">
                  Explore Cultures
                </span>
              </div>

              <h2 className="font-display font-semibold text-[34px] sm:text-[42px] text-[#383838] leading-tight">
                Explore the World Through Human Stories
              </h2>

              <div className="mt-3 mb-7">
                <Image
                  src="/website-images/moreimages/Vector-4.png"
                  alt=""
                  width={212}
                  height={14}
                />
              </div>

              <p className="font-prose text-[16.5px] text-[#4B4B4B] leading-[28px] mb-5">
                Welcome to Geofroggy — where the map comes alive through the stories of real people. We believe geography isn&apos;t just about borders and cities; it&apos;s about the laughter, challenges, traditions, and triumphs of everyday life around the world. Whether you&apos;re from a bustling capital or a quiet countryside, your story helps paint the full picture of our planet.
              </p>
              <p className="font-prose text-[16.5px] text-[#4B4B4B] leading-[28px] mb-8">
                Join a movement where culture isn&apos;t just consumed — it&apos;s shared, celebrated, and made personal.
              </p>

              <Link href="/explore" className="btn-theme animate-btn-shake active:scale-95">
                Start Exploring
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Philosophy: Geography as Story (contributor-bgpattern.png PNG background -> NO abstractart2) */}
      <section ref={phil.ref} className="relative bg-white overflow-hidden py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/contributor-bgpattern.png"
            alt=""
            fill
            className="object-cover opacity-90"
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div
            className={`relative text-center mb-14 transition-all duration-700 ease-out ${
              phil.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Explorer scene="travel" className="explorer-pin hidden xl:block right-0 top-0 !w-[138px]" />
            <div className="flex items-center justify-center gap-2 mb-2.5">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display font-medium text-[28px] text-secondary">
                Our Philosophy
              </span>
            </div>

            <h2 className="font-display font-semibold text-[36px] lg:text-[42px] text-[#383838] leading-tight">
              Geography as Story
            </h2>

            <div className="mt-3 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>

            <div className="mt-7 font-prose text-[17px] text-[#4B4B4B] leading-8 max-w-[880px] mx-auto space-y-5">
              <p>
                We look beyond the coordinates. To us, geography is made up of the stories that unfold in each corner of the world — from sunlit markets in Morocco to snow-covered towns in Finland.
              </p>
              <p>
                Geofroggy is a space where people don&apos;t just mark locations; they bring them to life through memories, voices, and lived experiences. This philosophy shapes everything we do — and it&apos;s what makes our global archive unlike any other.
              </p>
            </div>
          </div>

          {/* 4 Editorial Cultural Medallions (clean photos at rest; centered bold title over black backdrop on hover) */}
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10 mt-14">
            {philosophyCircles.map((c, i) => {
              const isHovered = hoveredCircle === i;
              const isSpotlit = hoveredCircle === null ? spotlightIdx === i : isHovered;
              return (
                <div
                  key={c.title}
                  className={`flex flex-col items-center justify-center transition-all duration-700 ease-out ${
                    phil.revealed
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 translate-y-10 scale-90"
                  }`}
                  style={{ transitionDelay: `${i * 120}ms`, perspective: "900px" }}
                >
                  <div
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = (e.clientX - rect.left) / rect.width;
                      const y = (e.clientY - rect.top) / rect.height;
                      setHoveredCircle(i);
                      setCircleTilt({
                        rx: (0.5 - y) * 12,
                        ry: (x - 0.5) * 12,
                      });
                    }}
                    onMouseLeave={() => {
                      setHoveredCircle(null);
                      setCircleTilt({ rx: 0, ry: 0 });
                    }}
                    className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60 rounded-full overflow-hidden transition-all duration-500 ease-out cursor-pointer"
                    style={{
                      borderWidth: "4px",
                      borderStyle: "solid",
                      borderColor: isSpotlit ? "#8AC63C" : "rgba(255, 255, 255, 0.95)",
                      boxShadow: isSpotlit
                        ? "0 22px 44px -8px rgba(138, 198, 60, 0.35), 0 14px 26px -6px rgba(0, 0, 0, 0.26)"
                        : "0 12px 28px -6px rgba(0, 0, 0, 0.18)",
                      transform: isHovered
                        ? `rotateX(${circleTilt.rx.toFixed(2)}deg) rotateY(${circleTilt.ry.toFixed(2)}deg) translateY(-10px) scale(1.03)`
                        : isSpotlit
                        ? "translateY(-8px) scale(1.02)"
                        : "translateY(0px) scale(1)",
                    }}
                  >
                    <Image
                      src={c.src}
                      alt={c.title}
                      fill
                      className={`object-cover transition-all duration-300 ease-out ${
                        isHovered ? "scale-105 brightness-[0.65] saturate-[0.82]" : "scale-100 brightness-100"
                      }`}
                    />

                    {/* Dark black backdrop overlay on hover so photo steps back and centered title pops */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out"
                      style={{
                        opacity: isHovered ? 1 : 0,
                        background:
                          "radial-gradient(circle at center, rgba(0, 0, 0, 0.66) 0%, rgba(0, 0, 0, 0.52) 100%)",
                      }}
                    />

                    {/* Centered bold heading with deep black shadow (strictly visible on hover) */}
                    <div
                      className={`pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center transition-all duration-300 ease-out ${
                        isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
                      }`}
                    >
                      <span
                        className="font-display font-bold text-[17px] sm:text-[19px] leading-snug text-white tracking-wide"
                        style={{
                          textShadow:
                            "0 2px 10px rgba(0, 0, 0, 0.95), 0 4px 22px rgba(0, 0, 0, 0.85)",
                        }}
                      >
                        {c.title}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3b. Custom Animated Frog Banner Telling the GeoFroggy Story */}
      <AboutBannerShowcase />

      {/* 3c. Stats Cards Section right below Our Philosophy (Rich Icon + Gradient Cards) */}
      <section ref={statsSec.ref} className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 text-center">
            {stats.map((s, idx) => {
              const IconComp = s.Icon;
              return (
                <InteractiveTiltCard
                  key={s.label}
                  variant="green-gradient"
                  revealed={statsSec.revealed}
                  delayMs={idx * 90}
                  className="px-4 py-7 flex flex-col items-center justify-center"
                >
                  <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#8AC63C]/20 text-[#175883] group-hover:bg-[#8AC63C] group-hover:text-white flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-2xs">
                    <IconComp className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div className="relative z-10 font-display font-bold text-[34px] sm:text-[38px] text-[#175883] leading-none">
                    {statCounts[idx].toLocaleString()}
                    <span className="text-[#8ac63c] ml-1.5 sm:ml-2">{s.suffix}</span>
                  </div>
                  <h3 className="relative z-10 font-display font-semibold text-[15px] text-[#1F1F1F] group-hover:text-primary transition-colors mt-3 leading-snug">
                    {s.label}
                  </h3>
                  <p className="relative z-10 font-prose text-[12.5px] text-[#5E5E5E] mt-1">
                    {s.subtitle}
                  </p>
                </InteractiveTiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Our Mission: Why We Exist (White section -> frog accent on LEFT only) */}
      <section
        ref={mission.ref}
        className="py-20 sm:py-24 lg:py-28 bg-white relative overflow-hidden"
      >
        <ParallaxAccent
          speed={-0.06}
          className="hidden lg:block absolute -top-10 -left-4 pointer-events-none"
        >
          <Image
            src="/website-images/abstractart2.png"
            alt=""
            width={136}
            height={138}
            className="rotate-[-6deg] opacity-55"
          />
        </ParallaxAccent>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div
              className={`transition-all duration-700 ease-out ${
                mission.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-2 mb-2.5">
                <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
                <span className="font-display font-medium text-[24px] text-secondary">
                  Our Mission
                </span>
              </div>

              <h2 className="font-display font-semibold text-[34px] sm:text-[42px] text-[#383838] leading-tight">
                Why We Exist
              </h2>

              <div className="mt-3 mb-7">
                <Image
                  src="/website-images/moreimages/Vector-4.png"
                  alt=""
                  width={212}
                  height={14}
                />
              </div>

              <p className="font-prose text-[16.5px] text-[#4B4B4B] leading-[28px] mb-5">
                <strong className="font-semibold text-[#1F1F1F]">Geofroggy</strong> was created to bridge the distance between cultures by empowering people to tell their stories. Our goal is to cultivate empathy, curiosity, and shared humanity — one voice at a time. Through the lens of storytelling, we foster respect for diversity, challenge cultural stereotypes, and amplify the perspectives that make the world richer and more connected.
              </p>
              <p className="font-prose text-[16.5px] text-[#4B4B4B] leading-[28px]">
                This isn&apos;t just a platform — it&apos;s a global movement for cultural literacy and human connection.
              </p>
            </div>

            <div
              className={`transition-all duration-700 delay-150 ease-out ${
                mission.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <InteractiveTiltCard className="!rounded-[20px]">
                <div className="relative w-full">
                  <Image
                    src="/website-images/our_mission_image.png"
                    alt="Our Global Community"
                    width={1240}
                    height={790}
                    className="w-full h-auto block object-contain"
                  />
                </div>
              </InteractiveTiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Vision: A Connected World, One Story at a Time (contributor-bgpattern.png PNG background -> NO abstractart2) */}
      <section ref={vision.ref} className="relative py-20 sm:py-24 lg:py-28 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/contributor-bgpattern.png"
            alt=""
            fill
            className="object-cover opacity-90"
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div
            className={`text-center mb-12 transition-all duration-700 ease-out ${
              vision.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="flex items-center justify-center gap-2 mb-2.5">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display font-medium text-[28px] text-secondary">
                Our Vision
              </span>
            </div>

            <h2 className="font-display font-semibold text-[36px] lg:text-[42px] text-[#383838] leading-tight">
              A Connected World, One Story at a Time
            </h2>

            <div className="mt-3 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>

            <div className="mt-7 font-prose text-[17px] text-[#4B4B4B] leading-8 max-w-[880px] mx-auto space-y-5">
              <p>
                We dream of a world where borders don&apos;t divide — they inspire conversation. Where learning about another culture is just a scroll away. Our vision is a global tapestry stitched together with authentic voices from all walks of life — people sharing festivals, family meals, traditions, migrations, milestones, and everything in between.
              </p>
              <p>
                No matter where you&apos;re from, your story has a place here — and it might just change someone&apos;s view of the world.
              </p>
            </div>
          </div>

          {/* Featured Quote Card: Straight Top-Spiral Diary Page (equally rounded, stationary) */}
          <div
            className={`max-w-[920px] mx-auto mt-16 transition-all duration-700 delay-150 ${
              vision.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <SpiralDiaryCard
              ringCount={14}
              bodyClassName="pt-11 sm:pt-12 pb-9 sm:pb-11 px-7 sm:px-14"
            >
              <div className="flex items-start gap-5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 28"
                  className="w-8 h-6 sm:w-9 sm:h-7 shrink-0 mt-1 text-[#8AC63C]"
                  fill="currentColor"
                >
                  <path d="M0 16.5C0 8.8 4.9 2.6 13.8 0l1.9 3.8C10.5 5.4 8 9.1 7.6 13.4H15V28H0V16.5Zm21 0C21 8.8 25.9 2.6 34.8 0l1.9 3.8c-5.2 1.6-7.7 5.3-8.1 9.6H36V28H21V16.5Z" />
                </svg>
                <div>
                  <p className="font-prose font-medium italic text-[17.5px] sm:text-[18.5px] text-[#383838] leading-8">
                    “Geofroggy helped me rediscover the stories of my hometown — and connect with people who&apos;ve never even heard of it. It reminded me that every place has a voice, and every voice deserves to be heard.”
                  </p>
                  <p className="font-script text-[28px] text-primary mt-5">
                    A Geofroggy Contributor from Kenya
                  </p>
                </div>
              </div>
            </SpiralDiaryCard>
          </div>
        </div>
      </section>

      {/* 6. Join Our Global Movement Banner (static uncorrupted bg_global_movement.png + centered text scrim, no hover zoom or pointer glow) */}
      <section ref={banner.ref} className="bg-white py-20 lg:py-24 px-6 sm:px-10 lg:px-12">
        <div className="max-w-6xl mx-auto rounded-tl-[32px] rounded-br-[32px] rounded-tr-[14px] rounded-bl-[14px] bg-[#175883] border-2 border-[#175883]/40 shadow-[0_18px_42px_-8px_rgba(23,88,131,0.38)] py-20 sm:py-24 px-8 sm:px-14 text-center text-white relative overflow-hidden">
          <Image
            src="/website-images/bg_global_movement.png"
            alt=""
            fill
            className="object-cover object-center brightness-[0.86] pointer-events-none"
          />
          {/* Focused dark contrast scrim strictly behind the centered text block so heading & copy stay readable over the dreamcatcher */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 58% 76% at 50% 48%, rgba(8, 34, 54, 0.84) 0%, rgba(12, 46, 72, 0.56) 52%, rgba(16, 65, 96, 0.14) 80%, transparent 100%)",
            }}
          />
          <div className="pointer-events-none hidden xl:block absolute right-6 bottom-2 w-[156px] aspect-[420/560] animate-float-gentle z-10">
            <Image
              src="/explorer/about-storyteller-frog.png"
              alt=""
              width={420}
              height={560}
              className="w-full h-full object-contain drop-shadow-[0_12px_22px_rgba(8,34,54,0.38)]"
            />
          </div>
          <div
            className={`max-w-3xl mx-auto relative z-10 transition-all duration-700 ease-out ${
              banner.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="font-display font-semibold text-[34px] sm:text-[42px] mb-5 leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              Join Our Global Movement
            </h2>
            <p className="font-prose text-[16.5px] sm:text-[17.5px] text-white/95 mb-9 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
              Whether it&apos;s a childhood tradition, a local custom, or a moment that changed your view of the world — every story helps build a more connected and compassionate planet. Join thousands of voices shaping a global archive that educates, inspires, and brings us all closer together.
            </p>
            <Link href="/submit-story" className="btn-theme animate-btn-shake active:scale-95">
              Become a Contributor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
