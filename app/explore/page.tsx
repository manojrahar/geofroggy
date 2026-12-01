"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, RotateCcw, Search, X } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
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

function TwemojiFlag({ code, size = 24 }: { code: string; size?: number }) {
  const n = code?.toUpperCase();
  if (!n || n.length !== 2) return null;
  const i = (127462 + n.charCodeAt(0) - 65).toString(16);
  const l = (127462 + n.charCodeAt(1) - 65).toString(16);
  const s = `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/${i}-${l}.png`;
  return (
    <img
      src={s}
      alt={n}
      width={size}
      height={size}
      className="rounded-sm inline-block"
      loading="lazy"
    />
  );
}

const initialCountries = [
  {
    code: "NG",
    name: "Nigeria",
    region: "Africa",
    description:
      "Vibrant home to Nollywood, Afrobeat rhythms, Kano dye pits, and over 250 diverse ethnic traditions.",
    posts_count: 24,
    languages: ["English", "Yoruba", "Hausa", "Igbo"],
    population: 218541000,
    climate: "Tropical",
    image: "/website-images/contributor1.png",
  },
  {
    code: "JP",
    name: "Japan",
    region: "Asia",
    description:
      "Harmonious balance of ancient Shinto shrines, Zen gardens, tea ceremonies, and futuristic innovation.",
    posts_count: 38,
    languages: ["Japanese"],
    population: 125120000,
    climate: "Temperate",
    image: "/website-images/gallery6.png",
  },
  {
    code: "BR",
    name: "Brazil",
    region: "Americas",
    description:
      "Land of samba, Amazonian biodiversity, world-famous Rio Carnival, and rich regional culinary heritage.",
    posts_count: 31,
    languages: ["Portuguese"],
    population: 214300000,
    climate: "Tropical",
    image: "/website-images/around-the-world-2.jpg",
  },
  {
    code: "IN",
    name: "India",
    region: "Asia",
    description:
      "Subcontinent of ancient philosophical roots, dazzling festivals like Diwali, and vibrant cultural diversity.",
    posts_count: 52,
    languages: ["Hindi", "English", "Bengali"],
    population: 1417000000,
    climate: "Tropical",
    image: "/website-images/hero/diwali_india.png",
  },
  {
    code: "IT",
    name: "Italy",
    region: "Europe",
    description:
      "Cradle of Renaissance art, timeless Roman ruins, coastal culinary traditions, and passionate local heritage.",
    posts_count: 27,
    languages: ["Italian"],
    population: 58850000,
    climate: "Mediterranean",
    image: "/website-images/contributor2.png",
  },
  {
    code: "KE",
    name: "Kenya",
    region: "Africa",
    description:
      "Majestic Great Rift Valley, Swahili coastal poetry, Maasai beadwork, and world-class athletic heritage.",
    posts_count: 19,
    languages: ["Swahili", "English"],
    population: 54030000,
    climate: "Tropical",
    image: "/website-images/geo_1.png",
  },
  {
    code: "MX",
    name: "Mexico",
    region: "Americas",
    description:
      "Color-drenched Día de los Muertos, ancient Mayan pyramids, artisanal textiles, and UNESCO gastronomy.",
    posts_count: 29,
    languages: ["Spanish", "Nahuatl"],
    population: 128500000,
    climate: "Tropical",
    image: "/website-images/hero/dia_de_los_muertos_mexico.png",
  },
  {
    code: "FI",
    name: "Finland",
    region: "Europe",
    description:
      "Lapland aurora borealis, sauna culture, serene thousand lakes, and innovative sustainable Nordic living.",
    posts_count: 14,
    languages: ["Finnish", "Swedish"],
    population: 5541000,
    climate: "Polar",
    image: "/website-images/geo_2.png",
  },
  {
    code: "MA",
    name: "Morocco",
    region: "Africa",
    description:
      "Intricate mosaic zellige tilework, bustling historic medinas, aromatic tagines, and Atlas mountain valleys.",
    posts_count: 22,
    languages: ["Arabic", "Berber", "French"],
    population: 37460000,
    climate: "Mediterranean",
    image: "/website-images/geo_3.png",
  },
  {
    code: "ET",
    name: "Ethiopia",
    region: "Africa",
    description:
      "Birthplace of coffee, rock-hewn churches of Lalibela, vibrant Timkat celebrations, and ancient script.",
    posts_count: 16,
    languages: ["Amharic", "Oromo"],
    population: 123400000,
    climate: "Mountain",
    image: "/website-images/hero/timkat_ethiopia.png",
  },
  {
    code: "AU",
    name: "Australia",
    region: "Oceania",
    description:
      "65,000 years of Indigenous First Nations songlines, red desert outback, and the Great Barrier Reef.",
    posts_count: 18,
    languages: ["English"],
    population: 26000000,
    climate: "Temperate",
    image: "/website-images/geo_4.png",
  },
  {
    code: "PE",
    name: "Peru",
    region: "Americas",
    description:
      "Ancient Incan citadel of Machu Picchu, vibrant Andean weaving, ceviche gastronomy, and Amazon rainforest.",
    posts_count: 21,
    languages: ["Spanish", "Quechua", "Aymara"],
    population: 34000000,
    climate: "Mountain",
    image: "/website-images/Rectangle-86.jpg",
  },
];

export default function ExplorePage() {
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [selectedPopulation, setSelectedPopulation] = useState("all");
  const [selectedClimate, setSelectedClimate] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const gridSec = useSectionReveal(0.1);

  const allLanguages = useMemo(() => {
    const set = new Set<string>();
    initialCountries.forEach((c) => c.languages.forEach((l) => set.add(l)));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const popTest =
    populationOptions.find((p) => p.value === selectedPopulation)?.test || (() => true);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialCountries.filter((c) => {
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

  const resetFilters = () => {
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
      {/* 1. Hero Header with Ken Burns zoom & dark readability vignette */}
      <PageHeroBanner
        image="/website-images/slide3-20260213.jpg"
        imageAlt="Explore the World"
        badge="Global Explorer"
        title="Explore the World by Country"
        description="Every country has its own heartbeat — a blend of people, culture, landscapes, and traditions."
      />

      {/* 2. Search & Filter Bar */}
      <section className="pt-7 pb-5 sm:pt-8 sm:pb-6 bg-white relative z-10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div
            className="rounded-tl-[24px] rounded-br-[24px] rounded-tr-[12px] rounded-bl-[12px] border border-[#175883] shadow-[0_16px_38px_-12px_rgba(23,88,131,0.38)] p-4 sm:p-5 lg:p-6"
            style={{
              background: "linear-gradient(125deg, #134B70 0%, #175883 55%, #1D689B 100%)",
            }}
          >
            {/* Row 1: High-visibility Search on left, Region tabs on right */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
              <div className="relative w-full lg:w-[370px] xl:w-[410px]">
                <Search
                  strokeWidth={2.25}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#175883] pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search countries or traditions..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleCount(INITIAL_VISIBLE_COUNT);
                  }}
                  className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border-2 border-white text-[14.5px] font-prose text-[#111827] placeholder:text-[#4B5563] shadow-[0_4px_14px_rgba(9,39,60,0.22)] focus:outline-none focus:border-[#8AC63C] focus:ring-2 focus:ring-[#8AC63C]/45 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearchQuery("");
                      setVisibleCount(INITIAL_VISIBLE_COUNT);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4B5563] hover:text-[#175883] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2">
                {regions.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setSelectedRegion(r);
                      setVisibleCount(INITIAL_VISIBLE_COUNT);
                    }}
                    className={`h-10 px-4 rounded-xl text-[13.5px] font-display font-semibold border transition-all active:scale-95 cursor-pointer ${
                      selectedRegion === r
                        ? "bg-[#8AC63C] border-[#9EE042] text-white shadow-[0_4px_14px_-2px_rgba(0,0,0,0.25)]"
                        : "bg-white/12 text-white border-white/30 hover:bg-white/22 hover:border-white/60"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 2: Full-width crisp 3-column filter selects */}
            <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {filterSelects.map((filter) => {
                const isFiltered = filter.value !== filter.defaultValue;
                return (
                  <label
                    key={filter.id}
                    className={`relative flex items-center h-11 rounded-xl px-3.5 border-2 shadow-[0_2px_10px_rgba(9,39,60,0.18)] transition-all cursor-pointer focus-within:ring-2 focus-within:ring-[#8AC63C]/40 ${
                      isFiltered
                        ? "bg-[#F4FAE9] border-[#8AC63C] focus-within:border-[#8AC63C]"
                        : "bg-white border-white/90 hover:border-[#BCEB7A] focus-within:border-[#8AC63C]"
                    }`}
                  >
                    <span className="text-[11.5px] font-display font-bold uppercase tracking-wide text-[#64748B] mr-2 select-none whitespace-nowrap">
                      {filter.label}:
                    </span>
                    <select
                      value={filter.value}
                      onChange={(e) => filter.onChange(e.target.value)}
                      className="flex-1 appearance-none bg-transparent pr-7 py-1 text-[13.5px] font-display font-semibold text-[#175883] focus:outline-none cursor-pointer"
                    >
                      {filter.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#175883] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </label>
                );
              })}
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
            <div className="text-center py-16 text-gray-500 font-prose">
              No countries match your filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayed.map((country, idx) => (
                <InteractiveTiltCard
                  key={country.code}
                  revealed={gridSec.revealed}
                  delayMs={(idx % 4) * 90}
                >
                  <div className="flex flex-col h-full cursor-pointer">
                    <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[#175883]/20">
                      <Image
                        src={country.image}
                        alt={country.name}
                        fill
                        className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                      />
                      <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 z-10 flex items-center gap-2.5">
                        <TwemojiFlag code={country.code} size={22} />
                        <h3 className="font-display font-bold text-[19px] leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
                          {country.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-1 relative z-10">
                      <span className="inline-block font-display font-semibold text-[12.5px] uppercase tracking-wider text-primary mb-2">
                        {country.region}
                      </span>

                      <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed mb-4 flex-1 line-clamp-3">
                        {country.description}
                      </p>

                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#6E6E6E]">
                        <span className="font-prose">{country.posts_count} stories</span>
                        <Link
                          href="/submit-story"
                          className="text-[#72B01D] hover:text-[#5B8E14] font-display font-semibold text-[13.5px] transition-colors inline-flex items-center gap-1"
                        >
                          Explore
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </InteractiveTiltCard>
              ))}
            </div>
          )}

          {displayed.length < filteredCountries.length && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + INITIAL_VISIBLE_COUNT)}
                className="btn-theme-blue cursor-pointer active:scale-95 shadow-[0_10px_24px_-6px_rgba(23,88,131,0.42)]"
              >
                Load More Countries
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
