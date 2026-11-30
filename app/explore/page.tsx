"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import { useCountUp, useSectionReveal } from "@/lib/useSectionReveal";

const regions = ["All", "Africa", "Asia", "Europe", "Americas", "Oceania"];
const climates = ["All", "Tropical", "Desert", "Temperate", "Mediterranean", "Polar", "Mountain"];

const populationOptions = [
  { value: "all", label: "Any size", test: () => true },
  { value: "under1m", label: "Under 1M", test: (p: number) => p < 1000000 },
  { value: "1m-10m", label: "1M – 10M", test: (p: number) => p >= 1000000 && p < 10000000 },
  { value: "10m-100m", label: "10M – 100M", test: (p: number) => p >= 10000000 && p < 100000000 },
  { value: "over100m", label: "Over 100M", test: (p: number) => p >= 100000000 },
];

const exploreStats = [
  { target: 195, suffix: "+", label: "Countries & Regions" },
  { target: 250, suffix: "+", label: "Living Traditions" },
  { target: 12000, suffix: "+", label: "Cultural Stories" },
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
  const [visibleCount, setVisibleCount] = useState(12);

  const statsSec = useSectionReveal(0.15);
  const gridSec = useSectionReveal(0.1);
  const counts = useCountUp(
    exploreStats.map((s) => s.target),
    statsSec.revealed
  );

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
    setVisibleCount(12);
  };

  const hasActiveFilters =
    selectedRegion !== "All" ||
    selectedLanguage !== "All" ||
    selectedPopulation !== "all" ||
    selectedClimate !== "All" ||
    Boolean(searchQuery);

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

      {/* 2. Geofroggy Brand Header & Count-Up Explorer Stats */}
      <section ref={statsSec.ref} className="pt-12 pb-8 bg-white relative overflow-hidden">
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="relative inline-block mb-1">
            <Image
              src="/website-images/froggy-icon.png"
              alt=""
              width={52}
              height={52}
              className="pointer-events-none absolute -top-5 -left-5 sm:-top-6 sm:-left-6 w-10 h-10 sm:w-13 sm:h-13 object-contain"
            />
            <span className="font-display font-semibold text-[36px] sm:text-[44px] text-secondary leading-tight">
              Geofroggy
            </span>
          </div>
          <h2 className="font-display font-semibold text-[30px] sm:text-[38px] text-[#383838] leading-tight">
            Cultures Waiting to Be Discovered
          </h2>
          <div className="flex justify-center mt-2 mb-7">
            <Image
              src="/website-images/moreimages/Vector-1.svg"
              alt=""
              width={210}
              height={10}
            />
          </div>

          <div
            className={`max-w-[1100px] mx-auto grid grid-cols-3 gap-4 sm:gap-8 pt-6 pb-8 px-6 sm:px-12 rounded-t-2xl rounded-b-[50%_36px] bg-[#f8fbff] border-2 border-[#175883]/25 shadow-[0_8px_24px_-6px_rgba(23,88,131,0.14)] transition-all duration-700 ${
              statsSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {exploreStats.map((s, idx) => (
              <div key={s.label} className="text-center">
                <div className="font-display font-bold text-[24px] sm:text-[32px] text-[#175883] leading-none">
                  {counts[idx].toLocaleString()}
                  <span className="text-[#8ac63c]">{s.suffix}</span>
                </div>
                <div className="font-prose text-[12px] sm:text-[13.5px] text-[#5E5E5E] mt-1.5 font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Search & Filter Bar */}
      <section className="py-7 bg-white border-y border-[#175883]/15 shadow-2xs relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6E6E6E]" />
              <input
                type="text"
                placeholder="Search countries or traditions..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(12);
                }}
                className="w-full pl-11 pr-4 py-2.5 border-2 border-[#175883]/25 rounded-full text-sm font-prose focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
              />
            </div>

            {/* Region Pills */}
            <div className="flex flex-wrap gap-2.5 justify-center">
              {regions.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setSelectedRegion(r);
                    setVisibleCount(12);
                  }}
                  className={`px-5 py-2 rounded-full text-[14px] font-display font-semibold border-2 transition-all active:scale-95 cursor-pointer ${
                    selectedRegion === r
                      ? "bg-primary border-primary text-white shadow-md scale-102"
                      : "bg-white text-[#383838] border-[#175883]/25 hover:border-[#8ac63c] hover:text-primary"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Additional Filter Selects */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-end mt-4">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <span className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Language</span>
              <select
                value={selectedLanguage}
                onChange={(e) => {
                  setSelectedLanguage(e.target.value);
                  setVisibleCount(12);
                }}
                className="h-9 rounded-lg border-2 border-[#175883]/20 bg-white px-3 text-sm text-gray-900 focus:outline-none focus:border-secondary"
              >
                {allLanguages.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <span className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Population</span>
              <select
                value={selectedPopulation}
                onChange={(e) => {
                  setSelectedPopulation(e.target.value);
                  setVisibleCount(12);
                }}
                className="h-9 rounded-lg border-2 border-[#175883]/20 bg-white px-3 text-sm text-gray-900 focus:outline-none focus:border-secondary"
              >
                {populationOptions.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <span className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Climate</span>
              <select
                value={selectedClimate}
                onChange={(e) => {
                  setSelectedClimate(e.target.value);
                  setVisibleCount(12);
                }}
                className="h-9 rounded-lg border-2 border-[#175883]/20 bg-white px-3 text-sm text-gray-900 focus:outline-none focus:border-secondary"
              >
                {climates.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm text-primary hover:text-[#5B8E14] font-display font-semibold ml-2 underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          <p className="mt-4 text-center text-sm font-prose text-[#5E5E5E]">
            Showing <span className="font-semibold text-primary">{displayed.length}</span> of{" "}
            {filteredCountries.length} countries
          </p>
        </div>
      </section>

      {/* 4. Country Cards Grid with Rectangle-19 backdrop & 3D Chamfered Tilt Cards */}
      <section ref={gridSec.ref} className="py-14 lg:py-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>

        <ParallaxAccent
          speed={0.07}
          className="hidden lg:block absolute -bottom-12 right-6 pointer-events-none"
        >
          <Image
            src="/website-images/abstractart2.png"
            alt=""
            width={170}
            height={172}
            className="rotate-[165deg] opacity-75"
          />
        </ParallaxAccent>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1.5 z-10 border border-[#175883]/25">
                        <TwemojiFlag code={country.code} size={16} />
                        <span className="text-[11px] font-bold text-[#175883]">{country.code}</span>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-1 relative z-10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <TwemojiFlag code={country.code} size={22} />
                          <h3 className="font-display font-semibold text-[18px] text-[#1F1F1F] group-hover:text-primary transition-colors">
                            {country.name}
                          </h3>
                        </div>
                        <span className="text-[11px] font-semibold text-white uppercase bg-secondary px-2.5 py-0.5 rounded-full">
                          {country.region}
                        </span>
                      </div>

                      <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed mb-4 flex-1 line-clamp-3">
                        {country.description}
                      </p>

                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#6E6E6E]">
                        <span className="font-prose">{country.posts_count} stories shared</span>
                        <Link
                          href="/submit-story"
                          className="text-primary font-display font-semibold group-hover:text-[#5B8E14] transition-colors inline-flex items-center gap-1"
                        >
                          Share story
                          <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </InteractiveTiltCard>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
