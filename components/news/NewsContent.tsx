"use client";

import Explorer from "@/components/Explorer";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Eye,
  Globe2,
  MapPin,
  MessageSquare,
  PenTool,
  Share2,
  Users,
} from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import CornerSpiralRing from "@/components/CornerSpiralRing";
import SoftboardPin, { type PinColor } from "@/components/SoftboardPin";
import PinnedPaperCard, { type NotePaperTone } from "@/components/PinnedPaperCard";

const platformNews = [
  {
    title: "Global Story Map Now Live",
    description:
      "Explore stories across the globe using our new interactive map. Search by country, cultural tag, or contributor — and watch the world come to life.",
    date: "Nov 20, 2026",
    image: "/website-images/news_card1.png",
    href: "/explore",
  },
  {
    title: "Audio Narration Launch",
    description:
      "You can now listen to stories in their original language or translated audio. Available in 20+ languages, with more coming soon.",
    date: "Nov 15, 2026",
    image: "/website-images/news_card2.png",
    href: "/explore",
  },
  {
    title: "Cultural Documentation Grants",
    description:
      "Announcing micro-grants for local cultural storytellers documenting endangered indigenous traditions in South America and West Africa.",
    date: "Nov 08, 2026",
    image: "/website-images/news_card3.png",
    href: "/become-ambassador",
  },
  {
    title: "Community Milestone: 12,000 Stories",
    description:
      "Over 12,000 stories across 74 countries are now archived on Geofroggy, celebrating our shared human heritage.",
    date: "Nov 01, 2026",
    image: "/website-images/platform_4.png",
    href: "/contributors",
  },
];

const buzzingStories = [
  {
    badge: "Most Viewed Story This Week",
    hashtag: "#StreetArtMyanmar",
    title: "Street Art as Resistance in Myanmar",
    description:
      "A contributor’s photo essay from Yangon has become the most-read story of the week — sparking global discussions on youth expression, resilience, and creative cultural protest.",
    image: "/website-images/buzzing_1.png",
    alt: "Street Art as Resistance in Myanmar",
    views: "12,400 views",
    comments: "130 comments",
  },
  {
    badge: "Community Movement",
    hashtag: "#MigrationDiaries",
    title: "Migration Diaries Series Goes Global",
    description:
      "Over 40 contributors from 18 nations contributed personal letters documenting generational family migrations, tracing the paths that shaped modern cultural crossroads.",
    image: "/website-images/buzzing_2.png",
    alt: "#MigrationDiaries Series",
    views: "9,800 views",
    comments: "94 comments",
  },
];

const communityHighlights = [
  {
    eyebrow: "Comment of the Week",
    eyebrowColor: "text-sky-600",
    Icon: MessageSquare,
    quote:
      "“I didn’t even know this festival existed. It made me proud of my roots again.”",
    attribution: "— A reader from Morocco",
    footer: "Story: The Forgotten Fire Rituals of North Africa",
  },
  {
    eyebrow: "Fastest Growing Country Hub",
    eyebrowColor: "text-primary",
    Icon: MapPin,
    title: "United States Hub",
    metric: "+380% story submissions",
    description:
      "Thanks to new contributors and local outreach, the United States Hub has become one of the fastest-growing communities on the platform.",
  },
  {
    eyebrow: "Most Shared Moment",
    eyebrowColor: "text-[#5B8E14]",
    Icon: Share2,
    title: "“Tiny Village in Iceland Revives its Mythical Frog Festival”",
    metric: "2,100+ shares in 48 hours",
    description:
      "A quirky, heartfelt piece that brought readers together across generations and continents.",
  },
];

interface CultureSpotlightItem {
  title: string;
  excerpt: string;
  image: string;
  imageClass: string;
  pinColor: PinColor;
  pinAngle: string;
  paperTone: NotePaperTone;
  restingTiltDeg: number;
}

const featuredSpotlight: CultureSpotlightItem = {
  title: "Lunar New Year Across Asia",
  excerpt:
    "While the Lunar New Year is celebrated in many Asian countries, the details — from food and colors to rituals and meanings...",
  image: "/website-images/culture_lunar_new_year.jpg",
  imageClass: "object-cover object-center",
  pinColor: "red",
  pinAngle: "-rotate-6",
  paperTone: "cream",
  restingTiltDeg: -0.7,
};

const rightSpotlights: CultureSpotlightItem[] = [
  {
    title: "The Indigenous Language Revival",
    excerpt:
      "In classrooms, community centers, and online platforms, people are reviving languages that were once silenced. This story highlights efforts in Canada, Chile...",
    image: "/website-images/culture_about_2.png",
    imageClass: "object-cover object-top scale-[1.06]",
    pinColor: "green",
    pinAngle: "rotate-6",
    paperTone: "sage",
    restingTiltDeg: 0.75,
  },
  {
    title: "Diaspora Dialogues",
    excerpt:
      "For those living between worlds, culture isn’t a location — it’s a negotiation. In this piece, immigrants from Nigeria, Turkey, and El Salvador share how they express...",
    image: "/website-images/culture_about_3.png",
    imageClass: "object-cover object-[center_26%] scale-[1.06]",
    pinColor: "amber",
    pinAngle: "-rotate-3",
    paperTone: "butter",
    restingTiltDeg: -0.55,
  },
];

const ambassadorMetrics = [
  {
    title: "58+ Countries Represented",
    detail: "Our ambassador network spans continents — from remote villages to urban hubs.",
    Icon: Globe2,
  },
  {
    title: "1,200+ Stories Shared",
    detail: "Real voices and rich narratives that reflect lived culture from the ground up.",
    Icon: PenTool,
  },
  {
    title: "240+ Youth Ambassadors",
    detail: "Empowering the next generation to preserve and celebrate local identity.",
    Icon: Users,
  },
  {
    title: "12 New Regions Added in 2025",
    detail: "Growing our global footprint to amplify underrepresented communities.",
    Icon: MapPin,
  },
];

function FrogSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-8 10 128 108"
      fill="currentColor"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Pure tree-frog silhouette (outer contour only, no internal eyes or facial features) */}
      <path d="M58 18 C64 18 69 22 70 28 C76 26 83 28 87 34 C94 31 101 27 104 23 C106 20 110 21 110 24 C110 28 106 31 102 33 C107 34 111 37 110 40 C109 43 105 43 100 41 C103 45 104 49 101 51 C98 53 94 49 91 44 C88 47 84 52 80 57 C86 64 95 72 95 82 C95 90 88 95 81 95 C85 99 88 104 85 107 C82 110 77 107 74 102 C73 107 70 111 66 111 C62 111 60 105 62 98 C65 92 72 88 78 84 C77 77 72 72 67 68 C63 72 58 75 53 75 C48 75 43 72 39 68 C34 72 29 77 28 84 C34 88 41 92 44 98 C46 105 44 111 40 111 C36 111 33 107 32 102 C29 107 24 110 21 107 C18 104 21 99 25 95 C18 95 11 90 11 82 C11 72 20 64 26 57 C22 52 18 47 15 44 C12 49 8 53 5 51 C2 49 3 45 6 41 C1 43 -3 43 -4 40 C-5 37 -1 34 4 33 C0 31 -4 28 -4 24 C-4 21 0 20 2 23 C5 27 12 31 19 34 C23 28 30 26 36 28 C37 22 42 18 48 18 C51 14 55 14 58 18 Z" />
    </svg>
  );
}

export default function NewsContent() {
  const [expandedStories, setExpandedStories] = useState<Record<string, boolean>>({});

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      {/* 1. Hero Header: Geofroggy Newsroom */}
      <PageHeroBanner
        image="/website-images/Rectangle-86.jpg"
        imageAlt="Geofroggy Newsroom"
        badge="Geofroggy Newsroom"
        title="Geography Through Human Story"
        description="Platform updates, trending voices, cultural spotlights, and living community dispatches from every corner of the world."
      />

      {/* 2. Platform News & Updates (Plain White Background) */}
      <section className="relative bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div className="relative mb-12 text-center">
            <Explorer scene="headline" className="explorer-pin hidden xl:block right-0 top-0 !w-[134px]" />
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display text-[26px] font-medium text-secondary">
                Platform Updates
              </span>
            </div>
            <h2 className="font-display text-[36px] font-semibold leading-tight text-[#383838] lg:text-[42px]">
              Platform News &amp; Updates
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>
            <p className="mx-auto mt-5 max-w-[880px] font-prose text-[16.5px] leading-[28px] text-[#4B4B4B]">
              Stay informed about what&apos;s happening at Geofroggy — from exciting new features and rollouts to community growth and platform milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {platformNews.map((news) => (
              <InteractiveTiltCard
                key={news.title}
                variant="green-gradient"
              >
                <Link href={news.href} className="flex h-full flex-col">
                  <div className="px-3 pt-3">
                    <div className="relative aspect-[16/9] rounded-tl-[20px] rounded-br-[16px] rounded-tr-[8px] rounded-bl-[8px] overflow-hidden border border-[#175883]/20">
                      <Image
                        src={news.image}
                        alt={news.title}
                        fill
                        className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                      />
                    </div>
                  </div>
                  <div className="relative z-10 flex flex-1 flex-col px-5 pt-4 pb-5">
                    <div className="flex items-center justify-start mb-2.5 text-[12.5px] font-prose font-medium text-[#5E5E5E]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        {news.date}
                      </span>
                    </div>
                    <h3 className="mb-2 font-display text-[18px] font-semibold leading-tight text-[#383838] group-hover:text-primary transition-colors">
                      {news.title}
                    </h3>
                    <p className="font-prose text-[13.5px] leading-[21px] text-[#4B4B4B] flex-1">
                      {news.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-primary font-display font-semibold text-[14px] group-hover:text-[#5B8E14] transition-colors">
                      Explore more
                      <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Inside Geofroggy: What's Buzzing on Geofroggy (Green Frog Pattern PNG Background) */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/contributor-bgpattern.png"
            alt=""
            fill
            loading="eager"
            className="object-cover opacity-90"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display text-[28px] font-medium text-secondary">
                Inside Geofroggy
              </span>
            </div>
            <h2 className="mt-2 font-display text-[36px] font-semibold leading-tight text-[#383838] lg:text-[42px]">
              What&apos;s Buzzing on Geofroggy
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>
            <p className="mx-auto mt-5 max-w-[880px] font-prose text-[16.5px] leading-[28px] text-[#4B4B4B]">
              Discover trending cultural moments, viral stories, and community reactions that are lighting up the Geofroggy platform right now.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 pt-2">
            {buzzingStories.map((story) => {
              const isExpanded = Boolean(expandedStories[story.title]);
              const maxChars = 104;
              const isLong = story.description.length > maxChars;
              const previewText = isLong
                ? story.description.slice(0, maxChars).replace(/\s+\S*$/, "")
                : story.description;

              return (
                <InteractiveTiltCard
                  key={story.title}
                  allowOverflow
                >
                  {/* Punches cleanly through top-left corner of both card border & photo */}
                  <CornerSpiralRing className="left-4" />
                  <div className="flex flex-col sm:flex-row items-stretch h-full p-3 gap-4 sm:gap-5">
                    <div className="relative w-full sm:w-[202px] aspect-[248/329] shrink-0 self-start rounded-tl-[18px] rounded-br-[16px] rounded-tr-[8px] rounded-bl-[8px] overflow-hidden border border-[#175883]/20">
                      <Image
                        src={story.image}
                        alt={story.alt}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="relative z-10 flex flex-1 flex-col py-1.5 pr-2">
                      <div className="mb-2">
                        <span className="inline-block w-fit max-w-full font-display text-[12.5px] xl:text-[13px] font-bold text-white bg-gradient-to-b from-[#6FA523] to-[#4E7E0F] px-3 py-1 rounded-full sm:whitespace-nowrap shadow-sm">
                          {story.badge}
                        </span>
                      </div>
                      <p className="font-display text-[12.5px] font-semibold text-primary tracking-wide mb-0.5">
                        {story.hashtag}
                      </p>
                      <h3 className="mb-2 font-display text-[18.5px] sm:text-[19px] font-semibold leading-snug text-[#1F1F1F] group-hover:text-primary transition-colors">
                        {story.title}
                      </h3>
                      <p className="mb-3 font-prose text-[13.5px] leading-[20.5px] text-[#4B4B4B] flex-1">
                        {isExpanded || !isLong ? story.description : `${previewText}... `}
                        {isLong && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedStories((prev) => ({
                                ...prev,
                                [story.title]: !isExpanded,
                              }))
                            }
                            className="inline font-display font-semibold text-primary hover:text-[#5B8E14] underline underline-offset-2 ml-1 cursor-pointer"
                          >
                            {isExpanded ? "Show less" : "Read more"}
                          </button>
                        )}
                      </p>
                      <div className="pt-2.5 border-t border-gray-100 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] font-prose text-[#6E6E6E]">
                        <span className="inline-flex items-center gap-1.5">
                          <Eye className="w-4 h-4 text-primary shrink-0" />
                          {story.views}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MessageSquare className="w-4 h-4 text-secondary shrink-0" />
                          {story.comments}
                        </span>
                      </div>
                    </div>
                  </div>
                </InteractiveTiltCard>
              );
            })}
          </div>

          {/* 3 Community Buzz Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-7">
            {communityHighlights.map((item) => {
              const IconComp = item.Icon;
              return (
                <InteractiveTiltCard
                  key={item.eyebrow}
                  allowOverflow
                >
                  <CornerSpiralRing />
                  <div className="pt-8 px-5 pb-5 flex flex-col h-full">
                    <div className={`inline-flex items-center gap-2 font-display text-[14px] font-semibold mb-3 ${item.eyebrowColor}`}>
                      <IconComp className="w-4 h-4" />
                      <span>{item.eyebrow}</span>
                    </div>
                    {item.quote ? (
                      <>
                        <p className="font-prose italic text-[14.5px] text-[#383838] leading-relaxed mb-3 flex-1">
                          {item.quote}
                        </p>
                        <p className="font-display font-semibold text-[13px] text-[#5B8E14]">
                          {item.attribution}
                        </p>
                        <p className="font-prose text-[12px] text-[#6E6E6E] mt-1">
                          {item.footer}
                        </p>
                      </>
                    ) : (
                      <>
                        <h3 className="font-display font-semibold text-[18px] text-[#1F1F1F] leading-snug mb-1">
                          {item.title}
                        </h3>
                        <p className="font-display font-semibold text-[13.5px] text-[#5B8E14] mb-2">
                          {item.metric}
                        </p>
                        <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed flex-1">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>
                </InteractiveTiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Culture: Cultural Spotlights & Deep Dives (Softwood Softboard Bento Grid on Clean White Background) */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="relative text-left mb-10">
            <Explorer scene="fieldwork" className="explorer-pin hidden lg:block right-0 bottom-0 !w-[128px]" />
            <div className="flex items-center gap-2 mb-2">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display font-medium text-[26px] text-secondary">
                Culture
              </span>
            </div>
            <h2 className="font-display text-[36px] font-semibold leading-tight text-[#383838] lg:text-[42px]">
              Cultural Spotlights &amp; Deep Dives
            </h2>
            <div className="mt-2">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>
          </div>

          {/* GeoFroggy Sage-Felt Softboard Bulletin Panel holding the 3 torn sticky-note cards */}
          <div className="softboard-surface relative rounded-tl-[36px] rounded-br-[36px] rounded-tr-[16px] rounded-bl-[16px] border-[5px] border-[#175883]/85 pt-9 pb-8 px-5 sm:pt-10 sm:pb-9 sm:px-8">
            {/* Subtle brushed-chrome corner mounting studs on the board */}
            {[
              "top-3 left-3.5",
              "top-3 right-3.5",
              "bottom-3 left-3.5",
              "bottom-3 right-3.5",
            ].map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                className={`pointer-events-none hidden sm:block absolute ${pos} w-2.5 h-2.5 rounded-full bg-gradient-to-br from-white via-slate-300 to-slate-500 border border-[#175883]/35 shadow-sm`}
              />
            ))}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-7 items-stretch">
              {/* Left Featured Tall Torn-Paper Note: Lunar New Year Across Asia */}
              <div className="h-full grid">
                <PinnedPaperCard
                  tone={featuredSpotlight.paperTone}
                  restingTiltDeg={featuredSpotlight.restingTiltDeg}
                >
                  <SoftboardPin
                    color={featuredSpotlight.pinColor}
                    angleClass={featuredSpotlight.pinAngle}
                    className="-top-5"
                  />
                  <div className="flex flex-col h-full p-4 sm:p-5 pt-5">
                    <div className="relative w-full aspect-[16/9] lg:h-[268px] lg:aspect-auto shrink-0 rounded-[6px] overflow-hidden shadow-[0_3px_10px_rgba(15,35,55,0.14)] ring-1 ring-black/10">
                      <Image
                        src={featuredSpotlight.image}
                        alt={featuredSpotlight.title}
                        fill
                        loading="eager"
                        className={featuredSpotlight.imageClass}
                      />
                    </div>
                    <div className="pt-4 pb-1 flex flex-col flex-1 relative z-10">
                      <h3 className="font-display font-semibold text-[21px] sm:text-[22px] text-[#1F1F1F] leading-snug mb-2 group-hover:text-primary transition-colors">
                        {featuredSpotlight.title}
                      </h3>
                      <p className="font-prose text-[14px] text-[#4B4B4B] leading-[22px] mb-5 flex-1">
                        {featuredSpotlight.excerpt}
                      </p>
                      <div className="flex justify-end">
                        <span className="inline-flex items-center justify-center bg-[#6E7E93] group-hover:bg-[#5B6B80] text-white font-display font-medium text-[12.5px] px-4 py-1.5 rounded-full shadow-sm transition-colors">
                          Coming Soon
                        </span>
                      </div>
                    </div>
                  </div>
                </PinnedPaperCard>
              </div>

              {/* Right Column: Two Stacked Horizontal Pinned Sticky Notes */}
              <div className="flex flex-col gap-9 h-full">
                {rightSpotlights.map((spot) => (
                  <div key={spot.title} className="flex-1 grid">
                    <PinnedPaperCard
                      tone={spot.paperTone}
                      restingTiltDeg={spot.restingTiltDeg}
                    >
                      <SoftboardPin
                        color={spot.pinColor}
                        angleClass={spot.pinAngle}
                        className="-top-5"
                      />
                      <div className="flex flex-col sm:flex-row h-full p-3.5 pt-5 sm:pt-5 sm:pb-4 sm:px-4 gap-4 sm:gap-5">
                        <div className="relative w-full sm:w-[44%] min-h-[195px] sm:min-h-[178px] shrink-0 rounded-[6px] overflow-hidden shadow-[0_3px_10px_rgba(15,35,55,0.14)] ring-1 ring-black/10">
                          <Image
                            src={spot.image}
                            alt={spot.title}
                            fill
                            loading="eager"
                            className={spot.imageClass}
                          />
                        </div>
                        <div className="relative z-10 flex flex-1 flex-col justify-between py-1 pr-1">
                          <div>
                            <h3 className="font-display font-semibold text-[19px] sm:text-[19.5px] text-[#1F1F1F] leading-snug mb-2 group-hover:text-primary transition-colors">
                              {spot.title}
                            </h3>
                            <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-[20.5px]">
                              {spot.excerpt}
                            </p>
                          </div>
                          <div className="mt-3.5">
                            <span className="inline-flex items-center justify-center bg-[#6E7E93] group-hover:bg-[#5B6B80] text-white font-display font-medium text-[12.5px] px-4 py-1.5 rounded-full shadow-sm transition-colors">
                              Coming Soon
                            </span>
                          </div>
                        </div>
                      </div>
                    </PinnedPaperCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Ambassador Highlights: Global Voices in Action (Green Frog Pattern PNG Background) */}
      <section className="relative overflow-hidden bg-white py-12 sm:py-14 lg:py-16">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/contributor-bgpattern.png"
            alt=""
            fill
            loading="eager"
            className="object-cover opacity-90"
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          {/* Centered Top Header: green Ambassador Highlights eyebrow + black Global Voices in Action */}
          <div className="text-center mb-7 sm:mb-8">
            <div className="flex items-center justify-center gap-2 mb-1.5">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display text-[25px] font-medium text-secondary">
                Ambassador Highlights
              </span>
            </div>
            <h2 className="font-display text-[34px] font-semibold leading-tight text-[#383838] lg:text-[40px]">
              Global Voices in Action
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
            {/* Left Column: Intro copy + ONE unified card containing all 4 highlights with frog silhouette watermarks */}
            <div className="lg:col-span-5">
              <p className="font-prose text-[15px] sm:text-[15.5px] text-[#4B4B4B] leading-[24px] mb-4">
                Geofroggy Ambassadors are the heart of our global platform — cultural connectors who bring local stories to the world. From organizing story circles to mentoring youth contributors, these passionate individuals help build a more connected, compassionate planet.
              </p>

              <div className="relative overflow-hidden rounded-tl-[26px] rounded-br-[26px] rounded-tr-[10px] rounded-bl-[10px] bg-white/95 backdrop-blur-xs border-2 border-[#175883]/30 hover:border-[#8AC63C] shadow-[0_12px_30px_-6px_rgba(23,88,131,0.16)] hover:shadow-[0_20px_38px_-8px_rgba(23,88,131,0.22)] p-3.5 sm:p-4 transition-all duration-300">
                {/* Pure frog silhouette watermark overlays (full unclipped silhouette outline only, no facial features) */}
                <FrogSilhouette className="absolute top-3 right-3.5 w-[96px] h-[84px] -rotate-[12deg] text-[#8AC63C] opacity-[0.14] z-0" />
                <FrogSilhouette className="absolute bottom-2.5 right-10 w-[72px] h-[64px] rotate-[14deg] text-[#175883] opacity-[0.07] z-0" />

                <div className="relative z-10 divide-y divide-[#175883]/10">
                  {ambassadorMetrics.map((m) => {
                    const IconComp = m.Icon;
                    return (
                      <div
                        key={m.title}
                        className="group flex items-center gap-3 py-2.5 px-2 first:pt-1 last:pb-1 rounded-xl hover:bg-[#f4fae8]/85 transition-all duration-200"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#8ac63c]/20 text-[#175883] group-hover:bg-gradient-to-b group-hover:from-[#8AC63C] group-hover:to-[#5B8E14] group-hover:text-white group-hover:scale-105 group-hover:-rotate-6 flex items-center justify-center shrink-0 shadow-2xs transition-all duration-300 ease-out">
                          <IconComp className="w-[18px] h-[18px]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-display font-semibold text-[15px] text-[#1F1F1F] group-hover:text-primary transition-colors leading-tight">
                            {m.title}
                          </h3>
                          <p className="font-prose text-[12.5px] sm:text-[13px] text-[#5E5E5E] leading-snug mt-0.5">
                            {m.detail}
                          </p>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#8AC63C] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Enlarged animated Ambassadors holding continents PNG with background shadows & motion */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center relative py-2">
              {/* Ambient animated background shadow halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-6 bottom-6 rounded-full blur-2xl animate-aura-drift"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 60% at 50% 52%, rgba(23, 88, 131, 0.22) 0%, rgba(138, 198, 60, 0.20) 52%, transparent 80%)",
                }}
              />
              {/* Subtle slowly orbiting dashed ring accent behind figures */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[76%] max-w-[460px] aspect-square rounded-full border border-dashed border-[#175883]/18 animate-[spin_32s_linear_infinite]"
              />

              <div className="relative z-10 w-full max-w-[650px] animate-ambassador-float hover:scale-[1.025] transition-transform duration-500 ease-out">
                <Image
                  src="/website-images/group-business-people-1.png"
                  alt="GeoFroggy Ambassadors holding world map continents"
                  width={1278}
                  height={940}
                  loading="eager"
                  className="w-full h-auto object-contain drop-shadow-[0_22px_28px_rgba(12,38,62,0.28)] drop-shadow-[0_6px_14px_rgba(91,142,20,0.18)]"
                />
              </div>

              {/* Dynamic synced floor shadow underneath the base oval */}
              <div
                aria-hidden="true"
                className="pointer-events-none w-[74%] max-w-[470px] h-6 -mt-4 rounded-full bg-[#0f3d5c]/30 blur-md animate-ambassador-shadow"
              />
            </div>
          </div>

          {/* Centered Become an Ambassador CTA across the full section */}
          <div className="mt-7 sm:mt-8 flex justify-center">
            <Link
              href="/become-ambassador"
              className="btn-theme animate-btn-shake active:scale-95"
            >
              Become an Ambassador
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Your Story Belongs Here CTA Section */}
      <section className="bg-white py-12 lg:py-16 px-6 sm:px-10 lg:px-12">
        <div
          className="max-w-6xl mx-auto rounded-tl-[36px] rounded-br-[36px] rounded-tr-[14px] rounded-bl-[14px] border border-[#5B8E14]/35 shadow-[0_24px_56px_-14px_rgba(62,108,14,0.32)] py-10 sm:py-12 lg:py-14 px-7 sm:px-12 lg:px-14 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(128deg, #4E8212 0%, #68A31E 52%, #7BB82B 100%)",
          }}
        >
          {/* Ambient depth lighting + masked mandala watermark (avoids edge-cropped wheel artifacts) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-20 h-80 w-80 rounded-full bg-[#BCEB7A]/35 blur-3xl animate-aura-drift"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-[#175883]/28 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-soft-light"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 76% 78% at 50% 50%, #000 32%, transparent 92%)",
              maskImage:
                "radial-gradient(ellipse 76% 78% at 50% 50%, #000 32%, transparent 92%)",
            }}
          >
            <Image
              src="/website-images/story_belong_background.png"
              alt=""
              fill
              loading="eager"
              className="object-cover object-center scale-125 pointer-events-none"
            />
          </div>

          {/* Subtle GeoFroggy silhouette watermark in clean negative space */}
          <FrogSilhouette className="pointer-events-none absolute bottom-3 left-[50%] w-28 h-28 text-white/10 rotate-[14deg] hidden lg:block" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-center lg:text-left text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 backdrop-blur-xs px-3.5 py-1 font-display font-medium text-[13px] text-[#F5FCEB] tracking-wide mb-3.5 shadow-[0_2px_10px_rgba(24,52,6,0.14)]">
                <PenTool className="w-3.5 h-3.5 text-[#E8FAD0]" />
                Share Your Voice
              </span>
              <h2 className="font-display font-bold text-[32px] sm:text-[40px] lg:text-[42px] leading-[1.12] tracking-tight mb-3.5 drop-shadow-[0_2px_12px_rgba(26,54,6,0.28)]">
                Your Story Belongs Here
              </h2>
              <p className="font-prose text-[16px] sm:text-[17px] text-[#F4FBEC] leading-relaxed mb-5 max-w-xl mx-auto lg:mx-0">
                Every tradition, local memory, and personal journey adds depth to our living map of humanity. Submit your story or read dispatches contributed from every corner of the planet.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 mb-7 text-[13px] font-display font-medium text-[#ECF9D8]">
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-[#DCF4B8]" />
                  58+ Countries Connected
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#DCF4B8]" />
                  Firsthand Cultural Voices
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#DCF4B8]" />
                  Community Curated
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <Link
                  href="/submit-story"
                  className="btn-theme-blue shadow-[0_10px_24px_-6px_rgba(14,55,83,0.48)] transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  Share Your Story
                </Link>
                <Link
                  href="/explore"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/80 bg-white/14 hover:bg-white hover:text-[#175883] backdrop-blur-xs px-6 py-2.5 font-display font-semibold text-[15px] text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                >
                  Explore Stories
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="group relative w-[250px] sm:w-[290px] lg:w-[315px] aspect-square rounded-tl-[36px] rounded-br-[36px] rounded-tr-[14px] rounded-bl-[14px] bg-gradient-to-br from-[#FFFDF8] via-[#F7FBEF] to-[#EBF6DA] border-2 border-white/85 shadow-[0_24px_48px_-14px_rgba(22,52,8,0.42)] flex items-center justify-center p-5 overflow-hidden transition-transform duration-500 hover:-translate-y-1">
                {/* Warm cream-gold backdrop glow so vintage parchment, books & quill ink outlines pop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-radial from-[#FEF3C7]/65 via-[#F7FDE8]/35 to-transparent"
                />
                <FrogSilhouette className="pointer-events-none absolute -bottom-3 -right-3 w-20 h-20 text-[#5B8E14]/10 -rotate-12" />

                <div className="relative z-10 w-full h-full animate-ambassador-float">
                  <Image
                    src="/website-images/story_belong_1.png"
                    alt="Vintage scroll, books, and quill"
                    fill
                    loading="eager"
                    className="object-contain p-1 drop-shadow-[0_12px_18px_rgba(32,54,12,0.18)]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 w-[56%] h-4 rounded-full bg-[#355E0E]/18 blur-md animate-ambassador-shadow"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
