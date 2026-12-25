"use client";

import Explorer from "../Explorer";
import NewsHopGrid, { NewsPeek } from "./NewsHopGrid";
import NewsLetterFrog from "./NewsLetterFrog";
import notebookStyles from "./FieldNotebook.module.css";
import FieldNotebook from "./FieldNotebook";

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
    letter: {
      name: "Leila Benali",
      location: "Marseille, France",
      paragraphs: [
        "Dear Mama,",
        "This morning I found the little blue notebook you packed when we left Oran. On the first page, in your handwriting, is the address of our apartment in Marseille. Underneath it, in mine, are the directions to the bakery.",
        "I remember how you let me lead the way that first Saturday. I was eight. We turned left at the pharmacy, crossed the square and followed the smell of warm bread. I got us lost twice. You bought me a pastry anyway.",
        "Yesterday I took my daughter along the same route. The pharmacy is a flower shop now, but the baker still wraps the bread in brown paper. On the way home she asked if she could draw the map.",
        "I left the next page blank for her.",
        "With love,",
      ],
    },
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
    value: "58+",
    label: "Countries Represented",
    detail: "Our ambassador network spans continents — from remote villages to urban hubs.",
  },
  {
    value: "1,200+",
    label: "Stories Shared",
    detail: "Real voices and rich narratives that reflect lived culture from the ground up.",
  },
  {
    value: "240+",
    label: "Youth Ambassadors",
    detail: "Empowering the next generation to preserve and celebrate local identity.",
  },
  {
    value: "12",
    label: "New Regions Added in 2025",
    detail: "Growing our global footprint to amplify underrepresented communities.",
  },
];

export default function NewsContent() {
  const submitStory = React.useRef<HTMLAnchorElement>(null);
  const migrationButton = React.useRef<HTMLButtonElement>(null);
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

          <NewsHopGrid>
            {platformNews.map((news) => (
                <Link key={news.title} href={news.href} className="group flex h-full flex-col">
                  <NewsPeek />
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
            ))}
          </NewsHopGrid>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 pt-2">
            {buzzingStories.map((story) => {
              const isExpanded = Boolean(expandedStories[story.title]);
              const maxChars = 104;
              const isLong = story.description.length > maxChars;
              const previewText = isLong
                ? story.description.slice(0, maxChars).replace(/\s+\S*$/, "")
                : story.description;

              return (
                <FieldNotebook key={story.title} expanded={isExpanded}>
                  {story.letter && isExpanded ? (
                    <section className={notebookStyles.letter} aria-label="Migration Diaries">
                      <button
                        type="button"
                        className="font-semibold text-primary underline underline-offset-4"
                        onClick={() => {
                          setExpandedStories(prev => ({ ...prev, [story.title]: false }));
                          requestAnimationFrame(() => migrationButton.current?.focus());
                        }}
                      >
                        ← Back to story
                      </button>
                      <p className="mt-5 text-sm text-[#675b45]">Migration Diaries · Fictional sample</p>
                      <h3
                        tabIndex={-1}
                        ref={heading => heading?.focus()}
                        className="font-display text-2xl font-semibold text-primary"
                      >
                        {story.letter.name}
                      </h3>
                      <p className="text-sm text-[#675b45]">{story.letter.location}</p>
                      <div className="mt-5 space-y-3 font-prose text-base leading-7">
                        {story.letter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                      <p className="font-script text-3xl text-primary mt-1">{story.letter.name}</p>
                    </section>
                  ) : (
                    <div className={notebookStyles.featuredStory}>
                      <div className={notebookStyles.storyPhoto}>
                        <Image src={story.image} alt={story.alt} fill className="object-cover"
                          sizes="(min-width: 1200px) 480px, (min-width: 768px) 42vw, 85vw" />
                      </div>
                      <div className="flex flex-col">
                        <div className="mb-2">
                          <span className="inline-block w-fit max-w-full font-display text-[12.5px] xl:text-[13px] font-bold text-white bg-gradient-to-b from-[#6FA523] to-[#4E7E0F] px-3 py-1 rounded-full  shadow-sm">
                            {story.badge}
                          </span>
                        </div>
                        <p className="font-display text-[12.5px] font-semibold text-primary tracking-wide mb-0.5">
                          {story.hashtag}
                        </p>
                        <h3 className="mb-2 font-display text-[18.5px] sm:text-[19px] font-semibold leading-snug text-[#383838] group-hover:text-primary transition-colors">
                          {story.title}
                        </h3>
                        <p className="mb-3 font-prose text-[13.5px] leading-[20.5px] text-[#383838] flex-1">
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
                              ref={story.letter ? migrationButton : undefined}
                              aria-expanded={isExpanded}
                              className="inline font-display font-semibold text-primary hover:text-[#476b18] underline underline-offset-2 ml-1 cursor-pointer"
                            >
                              {isExpanded ? "Show less" : "Read more"}
                            </button>
                          )}
                        </p>
                        <div className="pt-2.5 border-t border-[#c7b894] flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] font-prose text-[#52594d]">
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
                  )}
                </FieldNotebook>
              );
            })}
          </div>

          {/* 3 Community Buzz Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-7">
            {communityHighlights.map((item) => {
              const IconComp = item.Icon;
              return (
                <FieldNotebook key={item.eyebrow}>
                  <div className="flex flex-col">
                    <div className={`inline-flex items-center gap-2 font-display text-[14px] font-semibold mb-3 text-primary`}>
                      <IconComp className="w-4 h-4" />
                      <span>{item.eyebrow}</span>
                    </div>
                    {item.quote ? (
                      <>
                        <p className="font-prose italic text-[14.5px] text-[#383838] leading-relaxed mb-3 flex-1">
                          {item.quote}
                        </p>
                        <p className="font-display font-semibold text-[13px] text-primary">
                          {item.attribution}
                        </p>
                        <p className="font-prose text-[12px] text-[#52594d] mt-1">
                          {item.footer}
                        </p>
                      </>
                    ) : (
                      <>
                        <h3 className="font-display font-semibold text-[18px] text-[#383838] leading-snug mb-1">
                          {item.title}
                        </h3>
                        <p className="font-display font-semibold text-[13.5px] text-primary mb-2">
                          {item.metric}
                        </p>
                        <p className="font-prose text-[13.5px] text-[#383838] leading-relaxed flex-1">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>
                </FieldNotebook>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Culture: Cultural Spotlights & Deep Dives (Softwood Softboard Bento Grid on Clean White Background) */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="relative text-left mb-10 pr-24 sm:pr-40">
            <Explorer scene="fieldwork" className="explorer-pin right-0 top-1/2 -translate-y-1/2 !w-[96px] sm:!w-[148px]" />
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

      <section aria-labelledby="ambassador-highlights" className="relative isolate w-full overflow-hidden bg-white py-12 sm:py-14 lg:py-16">
        <Image src="/website-images/contributor-bgpattern.png" alt="" fill sizes="100vw"
          className="pointer-events-none -z-10 object-cover opacity-90" />
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
                <span className="font-display text-[27px] font-medium text-secondary">Ambassador Highlights</span>
              </div>
              <h2 id="ambassador-highlights" className="font-display text-[40px] font-semibold leading-tight text-[#383838] lg:text-[50px]">
                Global Voices in Action
              </h2>
              <Image src="/website-images/moreimages/Vector-4.png" alt="" width={212} height={14} className="mt-2 mb-5" />
              <p className="font-prose text-[17px] sm:text-[18px] text-[#4B4B4B] leading-[28px] mb-4">
                Geofroggy Ambassadors are the heart of our global platform — cultural connectors who bring local stories to the world. From organizing story circles to mentoring youth contributors, these passionate individuals help build a more connected, compassionate planet.
              </p>
              <Link href="/become-ambassador" className="btn-theme animate-btn-shake active:scale-95">Become an Ambassador</Link>
            </div>

            <div className="relative aspect-[720/355]">
              <Image src="/website-images/ambassador-world-map.svg" alt="" width={720} height={300} className="absolute top-0 w-full" />
              <svg viewBox="0 0 720 355" aria-hidden="true" className="absolute inset-0 h-full w-full">
                <path d="M212 160C242 228 306 122 376 148S397 207 410 226" fill="none" stroke="#78ac42" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
                <path d="M376 148L376 138 M410 226Q458 261 504 256" fill="none" stroke="#78ac42" strokeWidth="2" strokeDasharray="2 6" />
              </svg>
              {[
                { name: "Mateo Silva, Colombia", photo: "ambassador_testimonoal2.png", x: 29.4, y: 45 },
                { name: "Amina Diallo, Nigeria", photo: "ambassador_testimonoal3.png", x: 52.2, y: 39 },
                { name: "Zanele Khoza, South Africa", photo: "ambassador_testimonoal1.png", x: 70, y: 72 },
              ].map(({ name, photo, x, y }) => (
                <div key={name} className="absolute w-[12%] aspect-[98/150] -translate-x-1/2 -translate-y-full" style={{ left: x + "%", top: y + "%" }}>
                  <Image src={`/website-images/${photo}`} alt={name} fill sizes="(min-width: 1024px) 76px, 12vw" className="rounded-full border-[3px] border-white bg-white object-contain shadow-md" />
                  <span aria-hidden="true" className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 h-3 w-3 rounded-full border-2 border-white bg-[#83b942]" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8">
            <ul aria-label="Ambassador highlights" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {ambassadorMetrics.map(({ value, label, detail }) => (
                <li key={label} className="rounded-[24px_7px_24px_7px] border border-[#c7d9b6] border-t-[3px] border-t-[#8ac63c] bg-[#f5faed] px-4 py-5 shadow-sm">
                  <h3 className="font-display font-semibold leading-tight text-[#214a32]">
                    <span className="block text-[32px] lg:text-[38px]">{value}</span>
                    <span className="mt-1 block text-[16px]">{label}</span>
                  </h3>
                  <p className="mt-2 font-prose text-[14px] leading-snug text-[#505b50]">{detail}</p>
                </li>
              ))}
            </ul>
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
                  ref={submitStory}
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

            <div className="relative lg:col-span-5 flex justify-center lg:justify-end">
              <NewsLetterFrog target={submitStory} />
              <div className="group relative w-[250px] sm:w-[290px] lg:w-[315px] aspect-square rounded-tl-[36px] rounded-br-[36px] rounded-tr-[14px] rounded-bl-[14px] bg-gradient-to-br from-[#FFFDF8] via-[#F7FBEF] to-[#EBF6DA] border-2 border-white/85 shadow-[0_24px_48px_-14px_rgba(22,52,8,0.42)] flex items-center justify-center p-5 overflow-hidden transition-transform duration-500 hover:-translate-y-1">
                {/* Warm cream-gold backdrop glow so vintage parchment, books & quill ink outlines pop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-radial from-[#FEF3C7]/65 via-[#F7FDE8]/35 to-transparent"
                />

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
