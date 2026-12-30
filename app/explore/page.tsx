"use client";

import { Scout } from "@/components/explore/AtlasFrogs";
import LoadMoreBanner from "@/components/explore/LoadMoreBanner";
import { useCountryPassport } from "@/components/explore/useCountryPassport";
import styles from "@/components/explore/Atlas.module.css";
import CountryPhoto from "@/components/explore/CountryPhoto";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Compass, RotateCcw, Search, X } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import TwemojiFlag from "@/components/TwemojiFlag";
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
  const [surprise, setSurprise] = useState<{ slug: string; roll: number }>();
  const explored = countriesData.filter(country => passport[country.slug]).length;

  const gridSec = useSectionReveal(0.1);

  const allLanguages = useMemo(() => {
    const set = new Set<string>();
    countriesData.forEach((c) => c.languages.forEach((l) => set.add(l)));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const popTest =
    populationOptions.find((p) => p.value === selectedPopulation)?.test || (() => true);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return countriesData.filter((c) => {
      const matchRegion = selectedRegion === "All" || c.region === selectedRegion;
      const matchSearch =
        !q || c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
      const matchLanguage = selectedLanguage === "All" || c.languages.includes(selectedLanguage);
      const matchPop = popTest(c.population);
      const matchClimate = selectedClimate === "All" || c.climate === selectedClimate;
      return matchRegion && matchSearch && matchLanguage && matchPop && matchClimate;
    });
  }, [selectedRegion, searchQuery, selectedLanguage, selectedPopulation, selectedClimate, popTest]);

  const displayed = filteredCountries.slice(0, visibleCount);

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
    Boolean(searchQuery);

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
        description="Search by country, language, or region to discover lived traditions and local perspectives."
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

              <div className="flex flex-col sm:flex-row gap-3 lg:w-[480px] shrink-0">
                <div className="relative flex-1 min-w-0">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#175883]" />
                  <input
                    type="text"
                    aria-label="Search a country or tradition"
                    placeholder="Search a country or tradition..."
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
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="font-prose text-[14.5px] text-[#4B5563]">
              Showing <span className="font-semibold text-[#175883]">{displayed.length}</span> of{" "}
              {filteredCountries.length} countries
            </p>
            <span className="rounded-full border border-[#8ab85e] bg-[#f2f9e8] text-[#365d20] px-3 py-1 text-sm font-semibold">
              Countries Explored: {explored} / {countriesData.length}
            </span>
            {hasActiveFilters && (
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

          {displayed.length === 0 ? (
            <div className="max-w-md mx-auto my-10 rounded-3xl bg-white/95 border-2 border-[#175883]/20 p-8 text-center shadow-[0_18px_40px_-12px_rgba(23,88,131,0.18)]">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#8AC63C]/20 text-[#175883] flex items-center justify-center animate-float-gentle">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="font-display text-[20px] font-semibold text-[#1F1F1F]">
                No destinations match those filters
              </h3>
              <p className="font-prose text-[14px] text-[#5E5E5E] mt-1.5">
                Try clearing one of your region, climate, or search filters to view the full map again.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-theme mt-5 inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayed.map((country, idx) => (
                <InteractiveTiltCard
                  key={country.code}
                  revealed={gridSec.revealed}
                  delayMs={(idx % 4) * 90}
                >
                  <Link href={`/explore/${country.slug}`} className={`flex flex-col h-full cursor-pointer ${styles.country}`}>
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

                      <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed mb-4 flex-1 line-clamp-3">
                        {country.description}
                      </p>

                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs relative text-[#6E6E6E]">
                        <span className={styles.count}>{country.posts_count} stories</span>
                        <span className={styles.postmark} aria-hidden="true">{country.posts_count} stories</span>
                        <span className="text-[#72B01D] group-hover:text-[#5B8E14] font-display font-semibold text-[13.5px] transition-colors inline-flex items-center gap-1">
                          Explore
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 group-focus-within:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </InteractiveTiltCard>
              ))}
            </div>
          )}

          {displayed.length < filteredCountries.length && (
            <LoadMoreBanner
              remainingCount={filteredCountries.length - displayed.length}
              onLoadMore={() => setVisibleCount(prev => prev + INITIAL_VISIBLE_COUNT)}
            />
          )}
        </div>
      </section>
    </div>
  );
}
