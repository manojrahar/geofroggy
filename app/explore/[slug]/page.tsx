"use client";

import { StoryActions } from "@/components/StoryActions";
import { ExplorerPassport, usePassport } from "@/components/ExplorerPassport";
import { contributorsData } from "@/lib/contributorsData";
import { X } from "lucide-react";
import { trail } from "@/lib/storyTrail";
import { PhotoCredit, TrailStory } from "@/components/explore/TrailStory";
import { MapReader } from "@/components/explore/AtlasFrogs";
import { useCountryPassport } from "@/components/explore/useCountryPassport";
import styles from "@/components/explore/Atlas.module.css";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Globe,
  Languages,
  MapPin,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import { countriesData, getCountryBySlug, type CountryEntry } from "@/lib/countriesData";
import TwemojiFlag from "@/components/TwemojiFlag";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";
import PinnedPaperCard from "@/components/PinnedPaperCard";
import SoftboardPin from "@/components/SoftboardPin";
import ParallaxAccent from "@/components/ParallaxAccent";
import { useCountUp, useSectionReveal } from "@/lib/useSectionReveal";

const topicFilters = ["All", "Traditions", "Cuisine", "Heritage"] as const;

export default function CountryDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const country: CountryEntry | undefined = getCountryBySlug(slug);

  const storyPassport = usePassport();
  const reader = React.useRef<HTMLDialogElement>(null);
  const [storyIndex, setStoryIndex] = useState<number>();
  const story = country?.featuredStories[storyIndex ?? -1];
  const author = contributorsData.find(person => person.name === story?.author);
  React.useEffect(() => {
    const title = new URLSearchParams(window.location.search).get("story");
    const index = country?.featuredStories.findIndex(entry => entry.title === title) ?? -1;
    if (index < 0) {
      setStoryIndex(undefined);
      return;
    }
    setStoryIndex(index);
    reader.current?.showModal();
  }, [country]);

  const [activeTopic, setActiveTopic] = useState<(typeof topicFilters)[number]>("All");
  const { passport, stamp } = useCountryPassport(country?.slug);
  const [highlight, setHighlight] = useState<string>();
  const [selectedHighlight, setSelectedHighlight] = useState<string>();
  const overviewSec = useSectionReveal(0.1);
  const storiesSec = useSectionReveal(0.1);
  const nearbySec = useSectionReveal(0.1);

  const targetCounts = useMemo(
    () =>
      country
        ? [country.posts_count, country.languages.length, Math.round(country.population / 1000)]
        : [0, 0, 0],
    [country]
  );
  const animatedCounts = useCountUp(targetCounts, overviewSec.revealed);

  if (!country) {
    return (
      <div className="min-h-[75vh] bg-white flex flex-col items-center justify-center px-6 text-center py-20">
        <div className="w-16 h-16 rounded-2xl bg-[#175883]/10 text-[#175883] flex items-center justify-center mb-5 animate-pulse">
          <Compass className="w-8 h-8" />
        </div>
        <h1 className="font-display text-[32px] sm:text-[38px] font-semibold text-[#1F1F1F]">
          Destination Not Found
        </h1>
        <p className="font-prose text-[15.5px] text-[#5E5E5E] max-w-md mt-2">
          We couldn&apos;t find this country profile yet. Return to Explore to browse all featured countries and cultural regions.
        </p>
        <Link href="/explore" className="btn-theme mt-6 inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Explore
        </Link>
      </div>
    );
  }

  const stamped = passport[country.slug] === "stamped";
  const filteredStories =
    activeTopic === "All"
      ? country.featuredStories
      : country.featuredStories.filter((s) => s.topic === activeTopic);

  const nearbyCountries = countriesData
    .filter((c) => c.slug !== country.slug)
    .sort((a, b) => (a.region === country.region ? -1 : b.region === country.region ? 1 : 0))
    .slice(0, 3);

  const popDisplay =
    country.population >= 1000000
      ? `${(country.population / 1000000).toFixed(1)}M`
      : animatedCounts[2] > 0
        ? `${animatedCounts[2].toLocaleString()}k`
        : `${Math.round(country.population / 1000)}k`;

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* 1. Bright Brand-Aligned Country Hero with Ken Burns Zoom */}
      <section className="relative w-full h-[310px] sm:h-[360px] lg:h-[400px] overflow-hidden group">
        <Image
          src={country.image}
          alt={country.photo.caption}
          fill
          priority
          className="object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/80 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.25) 68%, transparent 100%)",
          }}
        />

        <div className="relative z-10 h-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col justify-between py-6 sm:py-8">
          <div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 px-3.5 py-1.5 font-display text-[13px] font-medium text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Countries
            </Link>
          </div>

          <div className="text-center max-w-3xl mx-auto my-auto pb-4">
            <div className="inline-flex items-center gap-2.5 bg-linear-to-r from-secondary/0 via-secondary to-secondary/0 px-10 py-1 mb-2.5">
              <TwemojiFlag code={country.code} size={24} />
              <span className="font-display font-semibold text-[18px] sm:text-[22px] text-white">
                {country.region}
              </span>
            </div>
            <h1 className="font-display font-bold text-[36px] sm:text-[48px] lg:text-[54px] text-white leading-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.92)]">
              {country.name}
            </h1>
            <p className="mt-2 font-prose text-[15.5px] sm:text-[17px] text-white/95 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {country.description}
            </p>
          </div>

          <div />
        </div>
      </section>

      {trail.some(stop => stop.slug === country.slug) ? <TrailStory country={country} /> : (
        <figure className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <PhotoCredit country={country} />
        </figure>
      )}

      {/* 2. Country Overview Spiral Card + Animated Cultural Pulse Bars (White bg -> frog on top-left) */}
      <section ref={overviewSec.ref} className="relative bg-white pt-32 pb-16 sm:pt-40 sm:pb-20 overflow-hidden">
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

        <div
          className={`relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 transition-all duration-700 ease-out ${
            overviewSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Spiral Field Journal Card */}
            <div className="lg:col-span-6 relative">
              <MapReader />
              <SpiralDiaryCard ringCount={11} bodyClassName="pt-10 pb-8 px-7 sm:px-9 h-full flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <button
                      type="button"
                      className={styles.passportButton}
                      onClick={() => stamp(country.slug)}
                      disabled={stamped}
                    >
                      {stamped ? `${country.name} stamped ✓` : `Stamp ${country.name} in Passport`}
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Image src="/website-images/globeicon.png" alt="" width={20} height={20} />
                    <span className="font-display font-medium text-[20px] text-secondary">
                      Country Field Notes
                    </span>
                  </div>
                  <h2 className="font-display text-[28px] sm:text-[32px] font-semibold text-[#1F1F1F] leading-tight">
                    Life & Traditions in {country.name}
                  </h2>
                  <p className="mt-4 font-prose text-[15.5px] text-[#4B4B4B] leading-relaxed">
                    {country.overview}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-[#F4F9FC] border border-[#175883]/18 px-3 py-3 text-center">
                    <MapPin className="w-4 h-4 text-[#175883] mx-auto mb-1" />
                    <div className="font-display font-bold text-[13px] text-[#175883] truncate">
                      {country.capital}
                    </div>
                    <div className="font-prose text-[11px] text-[#5E5E5E]">Capital</div>
                  </div>
                  <div className="rounded-xl bg-[#F4F9FC] border border-[#175883]/18 px-3 py-3 text-center">
                    <Users className="w-4 h-4 text-[#175883] mx-auto mb-1" />
                    <div className="font-display font-bold text-[14px] text-[#175883]">
                      {popDisplay}
                    </div>
                    <div className="font-prose text-[11px] text-[#5E5E5E]">Population</div>
                  </div>
                  <div className="rounded-xl bg-[#F4F9FC] border border-[#175883]/18 px-3 py-3 text-center">
                    <Sun className="w-4 h-4 text-[#175883] mx-auto mb-1" />
                    <div className="font-display font-bold text-[13px] text-[#175883]">
                      {country.climate}
                    </div>
                    <div className="font-prose text-[11px] text-[#5E5E5E]">Climate</div>
                  </div>
                  <div className="rounded-xl bg-[#F4FAF0] border border-[#8AC63C]/35 px-3 py-3 text-center">
                    <Globe className="w-4 h-4 text-[#5B8E14] mx-auto mb-1" />
                    <div className="font-display font-bold text-[15px] text-[#5B8E14]">
                      {animatedCounts[0]}
                    </div>
                    <div className="font-prose text-[11px] text-[#5E5E5E]">Stories</div>
                  </div>
                </div>
              </SpiralDiaryCard>
            </div>

            {/* Right: Animated Cultural Pulse & Languages Card */}
            <div id="culture-profile" className="scroll-mt-24 lg:col-span-6">
              <InteractiveTiltCard variant="green-gradient" revealed={overviewSec.revealed} delayMs={120}>
                <div className="p-7 sm:p-9 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-[24px] font-semibold text-[#1F1F1F]">
                      Cultural Highlights Profile
                    </h3>
                    <p className="font-prose text-[14px] text-[#4B4B4B] mt-1">
                      Top cultural themes documented by local writers and ambassadors.
                    </p>

                    <div className="mt-6 space-y-4">
                      {country.culturalBreakdown.map((metric, idx) => (
                        <button
                          key={metric.label}
                          type="button"
                          className={styles.metric}
                          onPointerEnter={() => setHighlight(metric.topic)}
                          onPointerLeave={() => setHighlight(undefined)}
                          onFocus={() => setHighlight(metric.topic)}
                          onBlur={() => setHighlight(undefined)}
                          onClick={() => {
                            setActiveTopic("All");
                            setSelectedHighlight(metric.topic);
                            document.getElementById("country-stories")?.scrollIntoView({ block: "start" });
                          }}
                          aria-label={`${metric.label}, ${metric.pct}%. Show related ${metric.topic} stories`}
                        >
                          <div className="flex items-center justify-between text-[13.5px] font-display font-semibold text-[#175883] mb-1.5">
                            <span>{metric.label}</span>
                            <span>{metric.pct}%</span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-white/90 border border-[#175883]/15">
                            <div
                              className="relative h-full rounded-full transition-all duration-1000 ease-out"
                              style={{
                                width: overviewSec.revealed ? `${metric.pct}%` : "0%",
                                transitionDelay: `${200 + idx * 120}ms`,
                                background: "linear-gradient(90deg, #175883 0%, #8AC63C 100%)",
                              }}
                            >
                              <span className={styles.marker} />
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#175883]/15 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[13.5px] font-prose text-[#383838]">
                      <Languages className="w-4 h-4 text-[#175883]" />
                      <span className="font-semibold text-[#175883]">Languages:</span>
                      <span>{country.languages.join(", ")}</span>
                    </div>
                    <span className="font-prose text-[13px] text-[#4B4B4B]">
                      {country.currency}
                    </span>
                  </div>
                </div>
              </InteractiveTiltCard>
            </div>
          </div>

          {/* 3 Concise Quick Facts Cards */}
          <div id="country-facts" className="scroll-mt-24 mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {country.quickFacts.map((fact) => (
              <div
                key={fact.title}
                className="rounded-tl-[20px] rounded-br-[20px] rounded-tr-[8px] rounded-bl-[8px] bg-[#F8FBFF] border border-[#175883]/18 p-5 shadow-[0_8px_20px_-8px_rgba(23,88,131,0.12)] hover:-translate-y-1 hover:border-[#8AC63C] transition-all duration-300"
              >
                <h4 className="font-display font-semibold text-[16.5px] text-[#175883] mb-1.5">
                  {fact.title}
                </h4>
                <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed">
                  {fact.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Stories & Local Traditions on Soft Pattern Backdrop */}
      <section id="country-stories" ref={storiesSec.ref} className="scroll-mt-20 relative py-16 sm:py-20 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>

        <div
          className={`relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 transition-all duration-700 ease-out ${
            storiesSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
            <div>
              <h2 className="font-display text-[32px] sm:text-[38px] font-semibold text-[#2B2B2B] leading-tight">
                Stories & Traditions from {country.name}
              </h2>
              <div className="mt-2">
                <Image
                  src="/website-images/moreimages/Vector-4.png"
                  alt=""
                  width={200}
                  height={12}
                />
              </div>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap shrink-0 gap-2">
              {topicFilters.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => { setSelectedHighlight(undefined); setActiveTopic(topic); }}
                  className={`px-3.5 py-1.5 rounded-full font-display text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    activeTopic === topic
                      ? "bg-[#175883] text-white shadow-sm"
                      : "bg-white/95 text-[#175883] border border-[#175883]/20 hover:border-[#8AC63C]"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 pt-2">
            {filteredStories.map((story, idx) => (
              <div
                key={story.title}
                className={`relative pt-3 ${styles.note} ${(highlight ?? selectedHighlight) === story.topic ? styles.related : ""} transition-all duration-700 ease-out ${
                  storiesSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <PinnedPaperCard
                  tone={idx === 0 ? "cream" : idx === 1 ? "sage" : "butter"}
                  restingTiltDeg={idx === 0 ? -1 : idx === 1 ? 0.6 : 1.1}
                >
                  <SoftboardPin
                    color={idx === 0 ? "blue" : idx === 1 ? "green" : "amber"}
                    className="-top-5"
                  />
                  <div className="p-5 pt-6 flex flex-col h-full">
                    <span className={styles.seal} aria-hidden="true">
                      Field Note #{String(country.featuredStories.indexOf(story) + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.fold} aria-hidden="true" />
                    <span className="font-display text-[11.5px] font-bold uppercase tracking-wider text-[#175883]">
                      {story.topic}
                    </span>
                    <h3 className="font-display text-[19px] font-semibold text-[#1F1F1F] mt-1.5 mb-2">
                      {story.title}
                    </h3>
                    <p className="font-prose text-[14px] text-[#444444] leading-relaxed flex-1">
                      {story.summary}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#175883]/15 font-display text-[12.5px] font-medium text-[#175883]">
                      Shared by {story.author}
                      <button type="button" className="mt-3 block font-semibold underline underline-offset-4"
                        onClick={() => {
                          setStoryIndex(country.featuredStories.indexOf(story));
                          reader.current?.showModal();
                        }}>
                        Open field note →
                      </button>
                    </div>
                  </div>
                </PinnedPaperCard>
              </div>
            ))}
          </div>

          <dialog ref={reader} aria-labelledby="field-note-title"
            className="m-auto w-[92%] max-w-xl max-h-[88dvh] rounded-3xl bg-[#fffdf6] p-6 sm:p-9 backdrop:bg-[#082d4966]">
            {story && <>
              <button type="button" aria-label="Close field note" className="absolute right-4 top-4 p-2 text-primary"
                onClick={() => reader.current?.close()}><X /></button>
              <p className="text-sm font-semibold text-primary">{country.name} · {story.topic}</p>
              <h2 id="field-note-title" className="mt-3 text-3xl font-display font-semibold">{story.title}</h2>
              <p className="mt-2 text-primary">Shared by {story.author}</p>
              {author && <p className="mt-3 text-sm text-[#4B4B4B]">{author.bio}</p>}
              <p className="mt-5 font-prose text-lg leading-8">{story.summary}</p>
              <StoryActions title={story.title} place={country.name}
                href={`/explore/${country.slug}?story=${encodeURIComponent(story.title)}#country-stories`} />
            </>}
          </dialog>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <ExplorerPassport passport={storyPassport} home />
            <Link
              href={`/submit-story?country=${encodeURIComponent(country.name)}`}
              className="btn-theme animate-btn-shake inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Share a Story From {country.name}
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Keep Exploring Nearby & Featured Countries */}
      <section ref={nearbySec.ref} className="bg-[#F6FAF4] border-t border-[#175883]/12 py-16 sm:py-20">
        <div
          className={`mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 transition-all duration-700 ease-out ${
            nearbySec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-[28px] sm:text-[34px] font-semibold text-[#1F1F1F]">
              More Places to Explore
            </h2>
            <Link
              href="/explore"
              className="font-display text-[14px] font-semibold text-[#175883] hover:text-[#5B8E14] inline-flex items-center gap-1 transition-colors"
            >
              All countries <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nearbyCountries.map((other, idx) => (
              <InteractiveTiltCard key={other.slug} revealed={nearbySec.revealed} delayMs={idx * 90}>
                <Link href={`/explore/${other.slug}`} className="flex flex-col h-full group">
                  <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-[#175883]/20">
                    <Image
                      src={other.image}
                      alt={other.photo.caption}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-2">
                      <TwemojiFlag code={other.code} size={20} />
                      <span className="font-display font-bold text-[18px] text-white">
                        {other.name}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed line-clamp-2">
                      {other.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 font-display text-[13px] font-semibold text-[#175883] group-hover:text-[#5B8E14]">
                      Explore {other.name} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
