"use client";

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
import { useSectionReveal } from "@/lib/useSectionReveal";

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
  cardTilt: string;
}

const featuredSpotlight: CultureSpotlightItem = {
  title: "Lunar New Year Across Asia",
  excerpt:
    "While the Lunar New Year is celebrated in many Asian countries, the details — from food and colors to rituals and meanings...",
  image: "/website-images/culture_lunar_new_year.png",
  imageClass: "object-cover object-center",
  pinColor: "red",
  pinAngle: "-rotate-6",
  cardTilt: "lg:-rotate-[0.45deg]",
};

const rightSpotlights: CultureSpotlightItem[] = [
  {
    title: "The Indigenous Language Revival",
    excerpt:
      "In classrooms, community centers, and online platforms, people are reviving languages that were once silenced. This story highlights efforts in Canada, Chile...",
    image: "/website-images/culture_about_2.png",
    imageClass: "object-cover object-top scale-[1.05]",
    pinColor: "green",
    pinAngle: "rotate-6",
    cardTilt: "lg:rotate-[0.5deg]",
  },
  {
    title: "Diaspora Dialogues",
    excerpt:
      "For those living between worlds, culture isn’t a location — it’s a negotiation. In this piece, immigrants from Nigeria, Turkey, and El Salvador share how they express...",
    image: "/website-images/culture_about_3.png",
    imageClass: "object-cover object-[center_26%] scale-[1.05]",
    pinColor: "amber",
    pinAngle: "-rotate-3",
    cardTilt: "lg:-rotate-[0.4deg]",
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
];

export default function NewsContent() {
  const [expandedStories, setExpandedStories] = useState<Record<string, boolean>>({});
  const updates = useSectionReveal(0.12);
  const buzzing = useSectionReveal(0.12);
  const deepDives = useSectionReveal(0.12);
  const ambassadors = useSectionReveal(0.14);
  const storyBelongs = useSectionReveal(0.15);

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Hero Header: Geofroggy Newsroom */}
      <PageHeroBanner
        image="/website-images/Rectangle-86.jpg"
        imageAlt="Geofroggy Newsroom"
        badge="Geofroggy Newsroom"
        title="Geography Through Human Story"
        description="Platform updates, trending voices, cultural spotlights, and living community dispatches from every corner of the world."
      />

      {/* 2. Platform News & Updates (Plain White Background) */}
      <section ref={updates.ref} className="relative bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div
            className={`mb-12 text-center transition-all duration-700 ease-out ${
              updates.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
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
            {platformNews.map((news, i) => (
              <InteractiveTiltCard
                key={news.title}
                variant="green-gradient"
                revealed={updates.revealed}
                delayMs={i * 100}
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
      <section ref={buzzing.ref} className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/contributor-bgpattern.png"
            alt=""
            fill
            className="object-cover opacity-90"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div
            className={`mb-12 text-center transition-all duration-700 ease-out ${
              buzzing.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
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
            {buzzingStories.map((story, idx) => {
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
                  revealed={buzzing.revealed}
                  delayMs={idx * 140}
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
                        <span className="inline-block w-fit font-display text-[12.5px] xl:text-[13px] font-bold text-white bg-gradient-to-b from-[#6FA523] to-[#4E7E0F] px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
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
                      <div className="pt-2.5 border-t border-gray-100 flex items-center gap-5 text-[12.5px] font-prose text-[#6E6E6E] whitespace-nowrap">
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
            {communityHighlights.map((item, idx) => {
              const IconComp = item.Icon;
              return (
                <InteractiveTiltCard
                  key={item.eyebrow}
                  allowOverflow
                  revealed={buzzing.revealed}
                  delayMs={240 + idx * 100}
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
      <section ref={deepDives.ref} className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div
            className={`text-left mb-10 transition-all duration-700 ease-out ${
              deepDives.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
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

          {/* Warm Softwood / Softboard Bulletin Panel holding the 3 pinned bento cards */}
          <div className="softboard-surface relative rounded-tl-[36px] rounded-br-[36px] rounded-tr-[16px] rounded-bl-[16px] border-[5px] border-[#DFC49B] pt-8 pb-6 px-5 sm:pt-9 sm:pb-7 sm:px-7 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
              {/* Left Featured Tall Bento Card: Lunar New Year Across Asia */}
              <div
                className={`h-full grid transition-transform duration-300 ease-out ${featuredSpotlight.cardTilt} hover:rotate-0 drop-shadow-[0_10px_18px_rgba(74,48,16,0.18)]`}
              >
                <InteractiveTiltCard
                  allowOverflow
                  revealed={deepDives.revealed}
                  delayMs={80}
                >
                  <SoftboardPin
                    color={featuredSpotlight.pinColor}
                    angleClass={featuredSpotlight.pinAngle}
                  />
                  <div className="flex flex-col h-full p-4 sm:p-5">
                    <div className="relative w-full aspect-[16/9] lg:h-[268px] lg:aspect-auto shrink-0 rounded-tl-[20px] rounded-br-[20px] rounded-tr-[8px] rounded-bl-[8px] overflow-hidden border border-[#175883]/20 shadow-sm">
                      <Image
                        src={featuredSpotlight.image}
                        alt={featuredSpotlight.title}
                        fill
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
                </InteractiveTiltCard>
              </div>

              {/* Right Column: Two Stacked Horizontal Pinned Bento Cards */}
              <div className="flex flex-col gap-7 h-full">
                {rightSpotlights.map((spot, idx) => (
                  <div
                    key={spot.title}
                    className={`flex-1 grid transition-transform duration-300 ease-out ${spot.cardTilt} hover:rotate-0 drop-shadow-[0_10px_18px_rgba(74,48,16,0.18)]`}
                  >
                    <InteractiveTiltCard
                      allowOverflow
                      revealed={deepDives.revealed}
                      delayMs={180 + idx * 120}
                    >
                      <SoftboardPin
                        color={spot.pinColor}
                        angleClass={spot.pinAngle}
                      />
                      <div className="flex flex-col sm:flex-row h-full p-3.5 sm:p-4 gap-4 sm:gap-5">
                        <div className="relative w-full sm:w-[44%] min-h-[195px] sm:min-h-[178px] shrink-0 rounded-tl-[20px] rounded-br-[20px] rounded-tr-[8px] rounded-bl-[8px] overflow-hidden border border-[#175883]/20 shadow-sm">
                          <Image
                            src={spot.image}
                            alt={spot.title}
                            fill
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
                    </InteractiveTiltCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Global Voices in Action: Ambassador Highlights (Green Frog Pattern PNG Background) */}
      <section ref={ambassadors.ref} className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/contributor-bgpattern.png"
            alt=""
            fill
            className="object-cover opacity-90"
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-700 ease-out ${
                ambassadors.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
                <span className="text-secondary font-display font-medium text-[24px]">
                  Global Voices in Action
                </span>
              </div>
              <h2 className="font-display font-semibold text-[34px] sm:text-[42px] text-[#383838] leading-tight mt-1">
                Ambassador Highlights
              </h2>
              <div className="mt-2 mb-5">
                <Image
                  src="/website-images/moreimages/Vector-4.png"
                  alt=""
                  width={212}
                  height={14}
                />
              </div>
              <p className="font-prose text-[16.5px] text-[#4B4B4B] leading-relaxed mb-6">
                Geofroggy Ambassadors bridge local communities with the global stage — hosting regional storytelling circles, translating oral folklore, and mentoring new voices so indigenous perspectives are heard with dignity.
              </p>

              <div className="space-y-3.5 mb-8">
                {ambassadorMetrics.map((m) => {
                  const IconComp = m.Icon;
                  return (
                    <div
                      key={m.title}
                      className="flex items-start gap-3.5 bg-white/95 rounded-2xl px-4 py-3 border border-[#175883]/20 shadow-sm"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#8ac63c]/20 text-[#175883] flex items-center justify-center shrink-0 mt-0.5">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-[15.5px] text-[#1F1F1F]">
                          {m.title}
                        </h3>
                        <p className="font-prose text-[13.5px] text-[#5E5E5E] leading-snug">
                          {m.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href="/become-ambassador"
                className="btn-theme animate-btn-shake active:scale-95"
              >
                Become an Ambassador
              </Link>
            </div>

            {/* Ambassador bento-grid cards */}
            <div
              className={`transition-all duration-700 delay-150 ease-out ${
                ambassadors.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="grid grid-cols-2 gap-3.5">
                {/* Card 1 */}
                <div className="bg-white/90 backdrop-blur-sm rounded-tl-[22px] rounded-br-[22px] rounded-tr-[10px] rounded-bl-[10px] border border-[#175883]/20 shadow-sm p-4 flex flex-col gap-2.5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#175883] to-[#0e3a5a] flex items-center justify-center text-white font-display font-bold text-[17px] shrink-0 shadow-sm">A</div>
                    <div>
                      <p className="font-display font-semibold text-[14px] text-[#1F1F1F] leading-tight">Amara Diallo</p>
                      <p className="font-prose text-[12px] text-[#6E6E6E]">🇸🇳 Senegal</p>
                    </div>
                  </div>
                  <p className="font-prose text-[12.5px] text-[#4B4B4B] leading-relaxed">"Preserving oral traditions through digital storytelling."</p>
                  <span className="inline-flex items-center gap-1 font-display text-[11.5px] font-semibold text-primary"><PenTool className="w-3 h-3" /> 42 stories shared</span>
                </div>

                {/* Card 2 */}
                <div className="bg-white/90 backdrop-blur-sm rounded-tl-[22px] rounded-br-[22px] rounded-tr-[10px] rounded-bl-[10px] border border-[#175883]/20 shadow-sm p-4 flex flex-col gap-2.5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#5B8E14] to-[#3d6010] flex items-center justify-center text-white font-display font-bold text-[17px] shrink-0 shadow-sm">L</div>
                    <div>
                      <p className="font-display font-semibold text-[14px] text-[#1F1F1F] leading-tight">Lena Hoffmann</p>
                      <p className="font-prose text-[12px] text-[#6E6E6E]">🇩🇪 Germany</p>
                    </div>
                  </div>
                  <p className="font-prose text-[12.5px] text-[#4B4B4B] leading-relaxed">"Bridging diaspora voices across Europe and Africa."</p>
                  <span className="inline-flex items-center gap-1 font-display text-[11.5px] font-semibold text-primary"><PenTool className="w-3 h-3" /> 61 stories shared</span>
                </div>

                {/* Card 3 */}
                <div className="bg-white/90 backdrop-blur-sm rounded-tl-[22px] rounded-br-[22px] rounded-tr-[10px] rounded-bl-[10px] border border-[#175883]/20 shadow-sm p-4 flex flex-col gap-2.5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#b45309] to-[#7c3d0d] flex items-center justify-center text-white font-display font-bold text-[17px] shrink-0 shadow-sm">R</div>
                    <div>
                      <p className="font-display font-semibold text-[14px] text-[#1F1F1F] leading-tight">Riya Krishnan</p>
                      <p className="font-prose text-[12px] text-[#6E6E6E]">🇮🇳 India</p>
                    </div>
                  </div>
                  <p className="font-prose text-[12.5px] text-[#4B4B4B] leading-relaxed">"Documenting folk rituals before they're lost to time."</p>
                  <span className="inline-flex items-center gap-1 font-display text-[11.5px] font-semibold text-primary"><PenTool className="w-3 h-3" /> 78 stories shared</span>
                </div>

                {/* Card 4 — CTA card */}
                <div className="bg-gradient-to-br from-[#175883] to-[#0e3a5a] rounded-tl-[22px] rounded-br-[22px] rounded-tr-[10px] rounded-bl-[10px] shadow-md p-4 flex flex-col justify-between hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                  <div>
                    <div className="flex gap-1 mb-3">
                      {["🇧🇷","🇯🇵","🇳🇬","🇵🇪","🇰🇷"].map((flag) => (
                        <span key={flag} className="text-[18px]">{flag}</span>
                      ))}
                    </div>
                    <p className="font-display font-semibold text-[15px] text-white leading-snug mb-1">58+ countries, one global story</p>
                    <p className="font-prose text-[12px] text-white/75 leading-relaxed">Join our growing network of cultural ambassadors.</p>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 font-display font-semibold text-[13px] text-[#8ac63c]">
                    <Users className="w-3.5 h-3.5" />
                    <span>240+ Youth Ambassadors</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Your Story Belongs Here CTA Section */}
      <section ref={storyBelongs.ref} className="bg-white py-20 lg:py-24 px-6 sm:px-10 lg:px-12">
        <div className="max-w-6xl mx-auto rounded-tl-[32px] rounded-br-[32px] rounded-tr-[14px] rounded-bl-[14px] bg-[#8dc640] border-2 border-[#6fa523]/55 shadow-[0_18px_42px_-8px_rgba(91,142,20,0.34)] py-14 sm:py-16 lg:py-20 px-8 sm:px-14 relative overflow-hidden">
          <Image
            src="/website-images/story_belong_background.png"
            alt=""
            fill
            className="object-cover object-center brightness-[0.92] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 82% at 38% 50%, rgba(44, 82, 12, 0.72) 0%, rgba(56, 102, 16, 0.42) 56%, transparent 100%)",
            }}
          />

          <div
            className={`relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-all duration-700 ease-out ${
              storyBelongs.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="lg:col-span-7 text-center lg:text-left text-white">
              <span className="inline-block font-display font-medium text-[18px] text-[#f0fbe0] tracking-wide mb-2">
                Share Your Voice
              </span>
              <h2 className="font-display font-semibold text-[34px] sm:text-[42px] leading-tight mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
                Your Story Belongs Here
              </h2>
              <p className="font-prose text-[16.5px] sm:text-[17.5px] text-white/95 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0 drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
                Every tradition, local memory, and personal journey adds depth to our living map of humanity. Submit your story or read dispatches contributed from every corner of the planet.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/submit-story"
                  className="btn-theme-blue animate-btn-shake active:scale-95"
                >
                  Share Your Story
                </Link>
                <Link
                  href="/explore"
                  className="inline-flex items-center justify-center rounded-full border-2 border-white/85 bg-white/15 hover:bg-white/25 px-7 py-2.5 font-display font-semibold text-[15.5px] text-white transition-all active:scale-95"
                >
                  Explore Stories
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-[220px] sm:w-[260px] lg:w-[280px] aspect-square">
                <Image
                  src="/website-images/story_belong_1.png"
                  alt="Vintage scroll, books, and quill"
                  fill
                  className="object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
