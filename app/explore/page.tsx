"use client";

import { Scout } from "@/components/explore/AtlasFrogs";
import { useCountryPassport } from "@/components/explore/useCountryPassport";
import styles from "@/components/explore/Atlas.module.css";
import { ExplorerPassport, usePassport } from "@/components/ExplorerPassport";
import { FeaturedStory } from "@/components/explore/TrailStory";
import CountryPhoto from "@/components/explore/CountryPhoto";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Compass, RotateCcw, Search, X } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import TwemojiFlag from "@/components/TwemojiFlag";
import { searchCountry } from "@/lib/storyTrail";
import { countriesData } from "@/lib/countriesData";
import { useSectionReveal } from "@/lib/useSectionReveal";

const INITIAL_VISIBLE_COUNT = 8;
const regions = ["All", "Africa", "Asia", "Europe", "Americas", "Oceania"];
const climates = ["All", "Tropical", "Desert", "Temperate", "Mediterranean", "Polar", "Mountain"];

const populationOptions = [
  { value: "all", label: "Any size", test: () => true },
  { value: "under1m", label: "Under 1M", test: (p: number) => p < 1000000 },
  { value: "1m-10m", label: "1M – 10M", test: (p: number) => p >= 1000000 && p < 10000000 },
  { value: "10m-100m", label: "10M – 100M", test: (p: number) => p >= 10000000 && p < 100000000 },
  { value: "over100m", label: "Over 100M", test: (p: number) => p >= 100000000 },
];

export default function ExplorePage() {
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [selectedPopulation, setSelectedPopulation] = useState("all");
  const [selectedClimate, setSelectedClimate] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const { passport } = useCountryPassport();
  const storyPassport = usePassport();
  const [surprise, setSurprise] = useState<{ slug: string; roll: number }>();


  const gridSec = useSectionReveal(0.1);

  const allLanguages = useMemo(() => {
    const set = new Set<string>();
    countriesData.forEach((c) => c.languages.forEach((l) => set.add(l)));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const popTest =
    populationOptions.find((p) => p.value === selectedPopulation)?.test || (() => true);

  const filteredCountries = useMemo(() => {

    return countriesData.flatMap((c) => {
      const matchRegion = selectedRegion === "All" || c.region === selectedRegion;
      const matchSearch = searchCountry(c, searchQuery);
      const matchLanguage = selectedLanguage === "All" || c.languages.includes(selectedLanguage);
      const matchPop = popTest(c.population);
      const matchClimate = selectedClimate === "All" || c.climate === selectedClimate;
      return matchRegion && matchSearch && matchLanguage && matchPop && matchClimate
        ? [{ ...c, match: matchSearch }]
        : [];
    });
  }, [selectedRegion, searchQuery, selectedLanguage, selectedPopulation, selectedClimate, popTest]);

  const displayed = filteredCountries.slice(0, visibleCount);
  const remaining = filteredCountries.length - displayed.length;
  const firstNewCard = React.useRef<HTMLAnchorElement>(null);

  React.useEffect(() => {
    if (visibleCount > INITIAL_VISIBLE_COUNT) firstNewCard.current?.focus();
  }, [visibleCount]);

  const nextStop = filteredCountries.find(country => country.slug === surprise?.slug);
  function chooseDestination() {
    const choices = filteredCountries.length > 1
      ? filteredCountries.filter(country => country.slug !== nextStop?.slug)
      : filteredCountries;
    const pick = choices[Math.floor(Math.random() * choices.length)];
    if (pick) setSurprise({ slug: pick.slug, roll: (surprise?.roll ?? 0) + 1 });
  }

  const resetFilters = () => {
    setSurprise(undefined);
    setSelectedRegion("All");
    setSelectedLanguage("All");
    setSelectedPopulation("all");
    setSelectedClimate("All");
    setSearchQuery("");
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const hasActiveFilters =
    selectedRegion !== "All" ||
    selectedLanguage !== "All" ||
    selectedPopulation !== "all" ||
    selectedClimate !== "All" ||
    Boolean(searchQuery.trim());
  const singleStory = filteredCountries.length === 1 && displayed[0].match.story;

  const filterSelects = [
    {
      id: "language",
      label: "Language",
      value: selectedLanguage,
      defaultValue: "All",
      onChange: (value: string) => {
        setSelectedLanguage(value);
        setVisibleCount(INITIAL_VISIBLE_COUNT);
      },
      options: allLanguages.map((l) => ({ value: l, label: l })),
    },
    {
      id: "population",
      label: "Population",
      value: selectedPopulation,
      defaultValue: "all",
      onChange: (value: string) => {
        setSelectedPopulation(value);
        setVisibleCount(INITIAL_VISIBLE_COUNT);
      },
      options: populationOptions.map((p) => ({ value: p.value, label: p.label })),
    },
    {
      id: "climate",
      label: "Climate",
      value: selectedClimate,
      defaultValue: "All",
      onChange: (value: string) => {
        setSelectedClimate(value);
        setVisibleCount(INITIAL_VISIBLE_COUNT);
      },
      options: climates.map((c) => ({ value: c, label: c })),
    },
  ];

  return (
    <div className="overflow-hidden min-h-screen bg-white">
      {/* 1. Opening Banner */}
      <PageHeroBanner
        image="/website-images/about_explore.png"
        imageAlt="Explore the World"
        badge="World Showcase"
        title="Explore Stories & Cultures Around the Globe"
        description="Search for a country, tradition, or story. Try Timkat, weaving, or rangoli."
      />

      {/* 2. Prominent Blue Header Card for Search, Region Chips & Filters */}
      <section className="relative z-20 mt-24 sm:mt-32 pb-8 xl:mt-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div
            className={`rounded-tl-[26px] rounded-br-[26px] rounded-tr-[12px] rounded-bl-[12px] border-2 border-[#8AC63C]/70 p-6 sm:p-7 shadow-[0_22px_48px_-12px_rgba(14,56,86,0.45)] relative ${styles.atlas}`}
            style={{
              background: "linear-gradient(135deg, #0E3C5C 0%, #175883 58%, #1D6898 100%)",
            }}
          >
            <Scout region={selectedRegion} />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 mb-1.5">
                  <Image src="/website-images/globeicon.png" alt="" width={20} height={20} />
                  <span className="font-display font-medium text-[15px] text-[#BCEB7A] tracking-wide uppercase">
                    Interactive Atlas
                  </span>
                </div>
                <h2 className="font-display text-[22px] sm:text-[26px] font-bold text-white leading-snug">
                  Filter Destinations by Culture & Geography
                </h2>
              </div>

              <div className="lg:w-[480px] shrink-0">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1 min-w-0">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#175883]" />
                    <input
                      type="text"
                      aria-label="Search a country or tradition"
                      placeholder="Search a country or tradition…"
                      value={searchQuery}
                      onChange={(e) => {
                        setSurprise(undefined);
                        setSearchQuery(e.target.value);
                        setVisibleCount(INITIAL_VISIBLE_COUNT);
                      }}
                      className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border-2 border-white text-[14.5px] font-prose text-[#111827] placeholder:text-[#4B5563] shadow-[0_4px_14px_rgba(9,39,60,0.22)] focus:outline-none focus:border-[#8AC63C] focus:ring-2 focus:ring-[#8AC63C]/45 transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => { setSearchQuery(""); setSurprise(undefined); }}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4B5563] hover:text-[#175883] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    className={styles.compass}
                    disabled={!filteredCountries.length}
                    onClick={chooseDestination}
                  >
                    <Compass size={21} />
                    Mystery Destination
                  </button>
                </div>
                <div role="status">
                  {!filteredCountries.length && (
                    <div className="mt-3 flex flex-wrap gap-2 items-center text-sm text-white">
                      No matching destinations.
                      <button type="button" className="font-semibold underline underline-offset-4" onClick={resetFilters}>
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-5 pt-5 border-t border-white/15 flex flex-wrap items-center gap-2">
              {regions.map((region) => (
                <button
                  key={region}
                  aria-pressed={region === selectedRegion}
                  type="button"
                  onClick={() => {
                    setSurprise(undefined);
                    setSelectedRegion(region);
                    setVisibleCount(INITIAL_VISIBLE_COUNT);
                  }}
                  className={`px-4 py-1.5 rounded-full text-[13.5px] font-display font-medium transition-all cursor-pointer ${
                    selectedRegion === region
                      ? "bg-[#8AC63C] text-[#0E2F45] font-bold shadow-[0_6px_16px_rgba(138,198,60,0.4)]"
                      : "bg-white/12 text-white border border-white/25 hover:bg-white/22"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="relative z-10 mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {filterSelects.map((f) => {
                const isModified = f.value !== f.defaultValue;
                return (
                  <div
                    key={f.id}
                    className={`relative flex items-center h-11 rounded-xl px-3.5 border-2 shadow-[0_2px_10px_rgba(9,39,60,0.18)] transition-all cursor-pointer focus-within:ring-2 focus-within:ring-[#8AC63C]/40 ${
                      isModified
                        ? "bg-[#F4FAE9] border-[#8AC63C] focus-within:border-[#8AC63C]"
                        : "bg-white border-white/90 hover:border-[#BCEB7A] focus-within:border-[#8AC63C]"
                    }`}
                  >
                    <label
                      htmlFor={`filter-${f.id}`}
                      className="font-display text-[12px] font-semibold uppercase tracking-wide text-[#4B5563] shrink-0 mr-2"
                    >
                      {f.label}:
                    </label>
                    <select
                      id={`filter-${f.id}`}
                      value={f.value}
                      onChange={(e) => { setSurprise(undefined); f.onChange(e.target.value); }}
                      className="min-w-0 flex-1 appearance-none bg-transparent pr-7 py-1 text-[13.5px] font-display font-semibold text-[#175883] focus:outline-none cursor-pointer"
                    >
                      {f.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#175883] pointer-events-none shrink-0" />
                  </div>
                );
              })}
            </div>
            <div aria-live="polite">
              {nextStop && (
                <div className={styles.preview} key={surprise?.roll}>
                  <span className={styles.seal}>Next Stop</span>
                  <TwemojiFlag code={nextStop.code} size={24} />
                  <Link href={`/explore/${nextStop.slug}`} className="font-semibold underline underline-offset-4">
                    Explore {nextStop.name} →
                  </Link>
                  <button type="button" aria-label="Dismiss destination" onClick={() => setSurprise(undefined)}>
                    <X size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {!hasActiveFilters && <FeaturedStory />}
      {singleStory && <FeaturedStory country={displayed[0]} href={displayed[0].match.href} />}

      {/* 3. Country Cards Grid with Rectangle-19 backdrop */}
      <section ref={gridSec.ref} className="pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-10 lg:pb-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 [&>button]:mt-0">
            {!singleStory && displayed.length > 0 && (
              <p aria-live="polite" className="font-prose text-[14.5px] text-[#4B5563]">
                {displayed.length < filteredCountries.length
                  ? `Showing ${displayed.length} of ${filteredCountries.length} countries`
                  : `${displayed.length} ${displayed.length === 1 ? "country" : "countries"}`}
              </p>
            )}
            <ExplorerPassport passport={storyPassport} home />
            {hasActiveFilters && displayed.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-display font-semibold text-[#175883] hover:text-[#5B8E14] underline underline-offset-4 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset filters
              </button>
            )}
          </div>

          {!singleStory && displayed.length > 0 && (
            <div className={styles.countryGrid}>
              {displayed.map((country, idx) => {
                const { match } = country;
                return (
                <InteractiveTiltCard
                  key={country.code}
                  revealed={gridSec.revealed}
                  delayMs={(idx % 4) * 90}
                >
                  <Link ref={idx === visibleCount - INITIAL_VISIBLE_COUNT ? firstNewCard : undefined} href={match.href} className={`flex flex-col h-full cursor-pointer ${styles.country}`}>
                    <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[#175883]/20">
                      <CountryPhoto country={country} />
                      {passport[country.slug] && (
                        <span className={styles.stamp} data-status={passport[country.slug]}>
                          {passport[country.slug]}
                        </span>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                      />
                      <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 z-10 flex items-center gap-2.5">
                        <span className={styles.flag}><TwemojiFlag code={country.code} size={22} /></span>
                        <h3 className="font-display font-bold text-[19px] leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
                          {country.name}
                        </h3>
                      </div>
                      <span className={styles.hint}>{country.capital} • {country.climate}</span>
                    </div>

                    <div className="p-5 flex flex-col flex-1 relative z-10">
                      <span className="inline-block font-display font-semibold text-[12.5px] uppercase tracking-wider text-primary mb-2">
                        {country.region}
                      </span>

                      <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed mb-4 flex-1">
                        {match.label || country.cardDescription}
                      </p>

                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs relative text-[#6E6E6E]">
                        <span className={styles.count}>{country.posts_count} stories</span>
                        <span className={styles.postmark} aria-hidden="true">{country.posts_count} stories</span>
                        <span className="text-[#72B01D] group-hover:text-[#5B8E14] font-display font-semibold text-[13.5px] transition-colors inline-flex items-center gap-1">
                          {match.story ? "Read" : "Explore"}
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 group-focus-within:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </InteractiveTiltCard>
                );
              })}
            </div>
          )}

          {remaining > 0 && (
            <div className="mt-9 flex items-center justify-center gap-5">
              <span aria-hidden="true" className="hidden sm:block w-24 border-t-2 border-dashed border-[#adc9b0]" />
              <button
                type="button"
                onClick={() => setVisibleCount(prev => prev + INITIAL_VISIBLE_COUNT)}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#175883] px-6 py-3.5 font-display text-[15px] font-semibold text-white shadow-md transition-colors hover:bg-[#104568] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#175883]"
              >
                <Compass aria-hidden="true" className="size-5 shrink-0 text-[#b9e67b] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-45" />
                Show {remaining} more {remaining === 1 ? "country" : "countries"}
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
              </button>
              <span aria-hidden="true" className="hidden sm:block w-24 border-t-2 border-dashed border-[#adc9b0]" />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
