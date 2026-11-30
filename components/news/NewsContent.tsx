"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Eye, MessageSquare } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import { useSectionReveal } from "@/lib/useSectionReveal";

const newsCategories = ["All", "FEATURE", "AUDIO", "GRANTS", "MILESTONE"];

const platformNews = [
  {
    title: "Global Story Map Now Live",
    description:
      "Explore stories across the globe using our new interactive map. Search by country, cultural tag, or contributor — and watch the world come to life.",
    tag: "FEATURE",
    date: "Nov 20, 2026",
    image: "/website-images/news_card1.png",
    href: "/explore",
  },
  {
    title: "Audio Narration Launch",
    description:
      "You can now listen to stories in their original language or translated audio. Available in 20+ languages, with more coming soon.",
    tag: "AUDIO",
    date: "Nov 15, 2026",
    image: "/website-images/news_card2.png",
    href: "/explore",
  },
  {
    title: "Cultural Documentation Grants",
    description:
      "Announcing micro-grants for local cultural storytellers documenting endangered indigenous traditions in South America and West Africa.",
    tag: "GRANTS",
    date: "Nov 08, 2026",
    image: "/website-images/news_card3.png",
    href: "/become-ambassador",
  },
  {
    title: "Community Milestone: 12,000 Stories",
    description:
      "Over 12,000 stories across 74 countries are now archived on Geofroggy, celebrating our shared human heritage.",
    tag: "MILESTONE",
    date: "Nov 01, 2026",
    image: "/website-images/platform_4.png",
    href: "/contributors",
  },
];

const buzzingStories = [
  {
    badge: "Most Viewed Story This Week",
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
    title: "#MigrationDiaries Series Goes Global",
    description:
      "Over 40 contributors from 18 nations contributed personal letters documenting generational family migrations, tracing the paths that shaped modern cultural crossroads.",
    image: "/website-images/buzzing_2.png",
    alt: "#MigrationDiaries Series",
    views: "9,800 views",
    comments: "94 comments",
  },
];

const spotlights = [
  {
    title: "Lunar New Year Across the Global Diaspora",
    excerpt:
      "From San Francisco's Chinatown to Singapore's River Hongbao, discover how generational families keep ancient reunion dinners alive.",
    image: "/website-images/hero/chinese_new_year.png",
    region: "EAST ASIA & DIASPORA",
    readTime: "6 min read",
  },
  {
    title: "Indigenous Language Revival in the High Andes",
    excerpt:
      "How youth in Peru and Bolivia are pairing modern hip-hop with Quechua and Aymara dialects to inspire language preservation.",
    image: "/website-images/hero/dia_de_los_muertos_mexico.png",
    region: "SOUTH AMERICA",
    readTime: "8 min read",
  },
  {
    title: "Diaspora Dialogues: Memory, Food, and Home",
    excerpt:
      "Third-generation culinary storytellers reconstruct ancestral recipes that traveled across oceans during major migration waves.",
    image: "/website-images/hero/timkat_ethiopia.png",
    region: "GLOBAL VOICES",
    readTime: "5 min read",
  },
];

export default function NewsContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const updates = useSectionReveal(0.12);
  const buzzing = useSectionReveal(0.12);
  const deepDives = useSectionReveal(0.12);
  const ambassadors = useSectionReveal(0.15);

  const visibleNews =
    activeCategory === "All"
      ? platformNews
      : platformNews.filter((n) => n.tag === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Header Banner */}
      <PageHeroBanner
        image="/website-images/Rectangle-86.jpg"
        imageAlt="News & Dispatches"
        badge="Geography Through Human Story"
        title="News & Platform Dispatches"
        description="Platform updates, cultural spotlights, and living community dispatches from every corner of the world."
      />

      {/* 2. Platform News & Updates (Opaque White-to-Green Chamfered 3D Tilt Cards) */}
      <section
        ref={updates.ref}
        className="relative overflow-hidden bg-white py-16 lg:py-20"
      >
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>

        <ParallaxAccent
          speed={-0.08}
          className="absolute -top-16 left-2 pointer-events-none"
        >
          <Image
            src="/website-images/abstractart2.png"
            alt=""
            width={184}
            height={186}
            className="rotate-[-1.39deg]"
          />
        </ParallaxAccent>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`mb-10 text-center transition-all duration-700 ease-out ${
              updates.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image
                src="/website-images/globeicon.png"
                alt=""
                width={22}
                height={22}
              />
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

            {/* Category Filter Pills */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              {newsCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full font-display text-[13.5px] font-semibold border-2 transition-all active:scale-95 cursor-pointer ${
                    activeCategory === cat
                      ? "bg-primary border-primary text-white shadow-md"
                      : "bg-white border-[#175883]/30 text-[#383838] hover:border-[#8ac63c] hover:text-primary"
                  }`}
                >
                  {cat === "All" ? "All Updates" : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleNews.map((news, i) => (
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
                    <div className="flex items-center justify-between mb-2.5 text-[11.5px] font-prose text-[#6E6E6E]">
                      <span className="font-semibold text-white bg-secondary px-2.5 py-0.5 rounded-full">
                        {news.tag}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-primary" />
                        {news.date}
                      </span>
                    </div>
                    <h3 className="mb-2 font-display text-[18px] font-semibold leading-tight text-[#383838] group-hover:text-primary transition-colors">
                      {news.title}
                    </h3>
                    <p className="font-prose text-[13.5px] leading-[21px] text-[#4B4B4B] flex-1">
                      {news.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-primary font-display font-semibold text-[13px] group-hover:text-[#5B8E14] transition-colors">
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

      {/* 3. Inside Geofroggy: What's Buzzing (Chamfered 3D Cards + Minimal Frog Silhouette) */}
      <section
        ref={buzzing.ref}
        className="relative overflow-hidden py-16 lg:py-20 bg-[#f8fbff]"
      >
        <ParallaxAccent
          speed={-0.07}
          className="hidden lg:block absolute -top-12 right-6 pointer-events-none"
        >
          <Image
            src="/website-images/abstractart2.png"
            alt=""
            width={175}
            height={177}
            className="rotate-[18deg] scale-x-[-1] opacity-80"
          />
        </ParallaxAccent>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`mb-12 text-center transition-all duration-700 ease-out ${
              buzzing.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="inline-flex items-center gap-2">
              <Image
                src="/website-images/globeicon.png"
                alt=""
                width={22}
                height={22}
              />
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {buzzingStories.map((story, idx) => (
              <InteractiveTiltCard
                key={story.title}
                revealed={buzzing.revealed}
                delayMs={idx * 140}
              >
                <div className="flex flex-col sm:flex-row h-full">
                  <div className="relative aspect-[248/329] sm:w-[240px] sm:shrink-0 sm:m-2.5 sm:rounded-tl-[20px] sm:rounded-br-[16px] sm:rounded-tr-[8px] sm:rounded-bl-[8px] overflow-hidden border border-[#175883]/20">
                    <Image
                      src={story.image}
                      alt={story.alt}
                      fill
                      className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                    />
                  </div>
                  <div className="relative z-10 flex flex-1 flex-col p-5 sm:py-6 sm:pr-6 sm:pl-4">
                    <div className="mb-3 flex items-center gap-2">
                      <Image
                        src="/website-images/3d-fire.png"
                        alt=""
                        width={26}
                        height={26}
                        className="group-hover:scale-110 transition-transform"
                      />
                      <span className="font-display text-[15px] font-semibold text-secondary bg-secondary/10 px-3 py-0.5 rounded-full">
                        {story.badge}
                      </span>
                    </div>
                    <h3 className="mb-3 font-display text-[21px] font-semibold leading-snug text-[#1F1F1F] group-hover:text-primary transition-colors">
                      {story.title}
                    </h3>
                    <p className="mb-5 font-prose text-[14.5px] leading-[22px] text-[#4B4B4B] flex-1">
                      {story.description}
                    </p>
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[12.5px] font-prose text-[#6E6E6E]">
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <Eye className="w-4 h-4 text-primary" />
                          {story.views}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MessageSquare className="w-4 h-4 text-secondary" />
                          {story.comments}
                        </span>
                      </div>
                      <Link
                        href="/explore"
                        className="inline-flex items-center gap-1 font-display font-semibold text-primary group-hover:text-[#5B8E14] transition-colors"
                      >
                        Read
                        <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Cultural Spotlights & Deep Dives (AroundTheWorldSection Style) */}
      <section ref={deepDives.ref} className="py-16 lg:py-20 bg-white relative overflow-hidden">
        <ParallaxAccent
          speed={0.07}
          className="hidden lg:block absolute -bottom-12 left-4 pointer-events-none"
        >
          <Image
            src="/website-images/abstractart2.png"
            alt=""
            width={165}
            height={167}
            className="rotate-[-12deg] opacity-75"
          />
        </ParallaxAccent>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className={`text-center mb-12 transition-all duration-700 ease-out ${
              deepDives.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image
                src="/website-images/globeicon.png"
                alt=""
                width={22}
                height={22}
              />
              <span className="font-display font-medium text-[26px] text-secondary">
                Deep Dives
              </span>
            </div>
            <h2 className="font-display text-[36px] font-semibold leading-tight text-[#383838] lg:text-[42px]">
              Cultural Spotlights &amp; Deep Dives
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {spotlights.map((spot, idx) => (
              <InteractiveTiltCard
                key={spot.title}
                revealed={deepDives.revealed}
                delayMs={idx * 130}
              >
                <Link href="/explore" className="flex flex-col h-full">
                  <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-[#175883]/20">
                    <Image
                      src={spot.image}
                      alt={spot.title}
                      fill
                      className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 relative z-10">
                    <div className="flex items-center justify-between text-xs font-semibold text-secondary mb-2.5">
                      <span className="bg-secondary/10 px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                        {spot.region}
                      </span>
                      <span className="text-[#6E6E6E] font-prose font-normal">
                        {spot.readTime}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-[20px] text-[#1F1F1F] leading-snug mb-2 group-hover:text-primary transition-colors">
                      {spot.title}
                    </h3>
                    <p className="font-prose text-[14px] text-[#4B4B4B] leading-relaxed mb-4 flex-1">
                      {spot.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1 text-secondary font-display font-semibold text-[14px] group-hover:text-primary transition-colors">
                      Read story
                      <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ambassador Highlights */}
      <section
        ref={ambassadors.ref}
        className="py-16 lg:py-20 green-patch-bg border-t border-secondary/15 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-700 ease-out ${
                ambassadors.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Image
                  src="/website-images/globeicon.png"
                  alt=""
                  width={22}
                  height={22}
                />
                <span className="text-secondary font-display font-medium text-[22px]">
                  Global Voices in Action
                </span>
              </div>
              <h2 className="font-display font-semibold text-[32px] sm:text-[40px] text-[#383838] leading-tight mt-1">
                Empowering Regional Ambassadors
              </h2>
              <div className="mt-2 mb-5">
                <Image
                  src="/website-images/moreimages/Vector-4.png"
                  alt=""
                  width={212}
                  height={14}
                />
              </div>
              <p className="font-prose text-[16.5px] text-[#4B4B4B] leading-relaxed mb-7">
                Our ambassadors bridge local communities with the global stage. They host regional storytelling workshops, translate oral folklore, and ensure that indigenous perspectives are heard with dignity.
              </p>
              <Link
                href="/become-ambassador"
                className="btn-theme animate-btn-shake active:scale-95"
              >
                Become an Ambassador
              </Link>
            </div>

            <div
              className={`transition-all duration-700 delay-150 ease-out ${
                ambassadors.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="group relative aspect-[4/3] rounded-tl-[28px] rounded-br-[28px] rounded-tr-[12px] rounded-bl-[12px] overflow-hidden border-2 border-[#175883]/45 hover:border-[#8ac63c] shadow-[0_12px_30px_-4px_rgba(0,0,0,0.18)] hover:shadow-[0_26px_46px_-8px_rgba(0,0,0,0.28)] transition-all duration-300">
                <Image
                  src="/website-images/group-business-people-1.png"
                  alt="Ambassadors in action"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
