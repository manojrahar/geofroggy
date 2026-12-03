"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, RotateCcw, Search, X } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import { useSectionReveal } from "@/lib/useSectionReveal";

interface Contributor {
  id: string;
  name: string;
  country: string;
  countrySlug: string;
  region: "Africa" | "Asia" | "Europe" | "Americas";
  focus: string;
  bio: string;
  avatar: string;
  storiesCount: number;
}

const contributorsData: Contributor[] = [
  {
    id: "1",
    name: "Adam Watts",
    country: "USA",
    countrySlug: "nigeria",
    region: "Americas",
    focus: "Colors of Kano",
    bio: "Documentary photographer and cultural archivist focusing on West African craft traditions.",
    avatar: "/website-images/contributor1.png",
    storiesCount: 18,
  },
  {
    id: "2",
    name: "Luca Romano",
    country: "Italy",
    countrySlug: "italy",
    region: "Europe",
    focus: "Mediterranean Roots",
    bio: "Culinary anthropologist exploring ancestral recipes and seasonal food traditions across coastal Italy.",
    avatar: "/website-images/contributor2.png",
    storiesCount: 24,
  },
  {
    id: "3",
    name: "Anaya Patel",
    country: "India",
    countrySlug: "india",
    region: "Asia",
    focus: "Diwali Jaipur",
    bio: "Cultural journalist capturing living folk traditions, craft communities, and regional festival rituals.",
    avatar: "/website-images/contributor3.png",
    storiesCount: 31,
  },
  {
    id: "4",
    name: "Diego Rojas",
    country: "Mexico",
    countrySlug: "mexico",
    region: "Americas",
    focus: "Oaxaca Weavers",
    bio: "Writer and educator documenting indigenous Zapotec and Mixtec textile collectives in southern Mexico.",
    avatar: "/website-images/contributor4.png",
    storiesCount: 15,
  },
  {
    id: "5",
    name: "Zanele Khoza",
    country: "South Africa",
    countrySlug: "kenya",
    region: "Africa",
    focus: "Oral Heritage",
    bio: "Community archivist and regional ambassador curating oral history recordings across southern Africa.",
    avatar: "/website-images/faces1.png",
    storiesCount: 12,
  },
  {
    id: "6",
    name: "Kenji Sato",
    country: "Japan",
    countrySlug: "japan",
    region: "Asia",
    focus: "Kyoto Timber Craft",
    bio: "Preserving timber joinery and neighborhood temple festival chronologies through detailed photo essays.",
    avatar: "/website-images/faces2.png",
    storiesCount: 22,
  },
  {
    id: "7",
    name: "Elena Rostova",
    country: "Finland",
    countrySlug: "finland",
    region: "Europe",
    focus: "Nordic Winter Lore",
    bio: "Folklore researcher chronicling Arctic resilience, wooden sauna traditions, and winter gatherings.",
    avatar: "/website-images/faces3.png",
    storiesCount: 14,
  },
  {
    id: "8",
    name: "Amina Diallo",
    country: "Nigeria",
    countrySlug: "nigeria",
    region: "Africa",
    focus: "Kano Dyeing",
    bio: "Documentary storyteller recording centuries-old indigo dye pit craftsmanship in northern Nigeria.",
    avatar: "/website-images/faces4.png",
    storiesCount: 27,
  },
];

const regionFilters = ["All", "Africa", "Asia", "Europe", "Americas"] as const;

export default function ContributorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<(typeof regionFilters)[number]>("All");
  const [activeContributor, setActiveContributor] = useState<Contributor | null>(null);

  const gridSec = useSectionReveal(0.1);

  const filteredContributors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return contributorsData.filter((c) => {
      const matchRegion = selectedRegion === "All" || c.region === selectedRegion;
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.focus.toLowerCase().includes(q) ||
        c.bio.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });
  }, [searchQuery, selectedRegion]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedRegion("All");
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* 1. Hero Header */}
      <PageHeroBanner
        image="/website-images/slide3-20260213.jpg"
        imageAlt="Geofroggy Contributors"
        badge="Meet the Contributors"
        title="Voices Bringing Culture to Life"
        description="Ambassadors, archivists, and community writers sharing real stories from every corner of the world."
      />

      {/* 2. Search & Region Filter Card */}
      <section className="relative z-20 -mt-10 pb-8">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div
            className="rounded-tl-[26px] rounded-br-[26px] rounded-tr-[12px] rounded-bl-[12px] border-2 border-[#8AC63C]/70 p-5 sm:p-6 shadow-[0_20px_44px_-12px_rgba(14,56,86,0.38)] flex flex-col md:flex-row md:items-center justify-between gap-4"
            style={{
              background: "linear-gradient(135deg, #0E3C5C 0%, #175883 58%, #1D6898 100%)",
            }}
          >
            <div className="flex flex-wrap items-center gap-2">
              {regionFilters.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-1.5 rounded-full text-[13.5px] font-display font-medium transition-all cursor-pointer ${
                    selectedRegion === region
                      ? "bg-[#8AC63C] text-[#0E2F45] font-bold shadow-sm"
                      : "bg-white/12 text-white border border-white/25 hover:bg-white/22"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-[320px] shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#175883]" />
              <input
                type="text"
                placeholder="Search by name, country, or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-white text-[14.5px] font-prose text-[#111827] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#8AC63C]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4B5563] hover:text-[#175883] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Contributor Cards Grid on Rectangle-19 backdrop */}
      <section ref={gridSec.ref} className="relative pt-8 pb-20 lg:pb-24 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          {filteredContributors.length === 0 ? (
            <div className="max-w-md mx-auto my-8 rounded-3xl bg-white/95 border-2 border-[#175883]/20 p-8 text-center shadow-[0_18px_40px_-12px_rgba(23,88,131,0.16)]">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#8AC63C]/20 text-[#175883] flex items-center justify-center animate-float-gentle">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="font-display text-[20px] font-semibold text-[#1F1F1F]">
                No contributors found
              </h3>
              <p className="font-prose text-[14px] text-[#5E5E5E] mt-1.5">
                Reset your search or region filter to view all storytellers.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-theme mt-5 inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredContributors.map((c, idx) => (
                <InteractiveTiltCard
                  key={c.id}
                  revealed={gridSec.revealed}
                  delayMs={(idx % 4) * 90}
                  onClick={() => setActiveContributor(c)}
                  className="cursor-pointer"
                >
                  <div className="flex flex-col h-full text-center">
                    <div className="bg-gradient-to-b from-[#EDF5FA] via-[#F4FAF0] to-white pt-6 pb-3 px-5 flex justify-center">
                      <div className="relative w-24 h-24 rounded-full overflow-hidden border-[3px] border-white ring-2 ring-[#8AC63C]/55 shadow-[0_8px_20px_-4px_rgba(23,88,131,0.28)] group-hover:scale-105 transition-transform duration-500 ease-out bg-white">
                        <Image
                          src={c.avatar}
                          alt={c.name}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                    </div>

                    <div className="p-5 pt-2 flex flex-col flex-1 text-left">
                      <span className="font-display text-[11.5px] font-semibold uppercase tracking-wider text-[#5B8E14]">
                        {c.focus}
                      </span>
                      <h3 className="font-display font-semibold text-[18px] text-[#1F1F1F] group-hover:text-[#175883] transition-colors mt-0.5 mb-2">
                        {c.name}
                      </h3>

                      <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed mb-4 flex-1 line-clamp-3">
                        {c.bio}
                      </p>

                      {/* Bottom count & country bar */}
                      <div className="pt-3 border-t border-[#175883]/12 flex items-center justify-between">
                        <div>
                          <div className="font-display text-[13px] font-semibold text-[#175883]">
                            {c.country}
                          </div>
                          <div className="font-prose text-[11.5px] text-[#5E5E5E]">
                            {c.storiesCount} published stories
                          </div>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-[#8AC63C]/20 text-[#5B8E14] group-hover:bg-[#175883] group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </InteractiveTiltCard>
              ))}
            </div>
          )}

          {/* Call to Action Strip */}
          <div className="mt-14 rounded-3xl bg-white/95 border-2 border-[#175883]/18 p-7 sm:p-9 shadow-[0_14px_34px_-12px_rgba(23,88,131,0.14)] flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-display font-semibold text-[24px] sm:text-[28px] text-[#175883]">
                Want to Join Our Contributor Roster?
              </h2>
              <p className="font-prose text-[15px] text-[#4B4B4B] mt-1">
                Share stories, photo series, or traditions from your hometown with readers around the world.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/submit-story" className="btn-theme animate-btn-shake">
                Submit a Story
              </Link>
              <Link href="/become-ambassador" className="btn-theme-blue">
                Become an Ambassador
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contributor Spotlight Drawer Modal */}
      {activeContributor && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveContributor(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden border-2 border-[#8AC63C] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full">
              <Image
                src={activeContributor.avatar}
                alt={activeContributor.name}
                fill
                className="object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setActiveContributor(null)}
                aria-label="Close contributor profile"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 text-white hover:bg-black/75 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <div className="p-6 sm:p-7">
              <span className="font-display text-[12px] font-bold uppercase tracking-wider text-[#5B8E14]">
                {activeContributor.focus} • {activeContributor.country}
              </span>
              <h3 className="font-display text-[26px] font-semibold text-[#175883] mt-1">
                {activeContributor.name}
              </h3>
              <p className="font-prose text-[15px] text-[#4B4B4B] leading-relaxed mt-3">
                {activeContributor.bio}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#175883]/15">
                <span className="font-display font-semibold text-[14px] text-[#175883]">
                  {activeContributor.storiesCount} published stories
                </span>
                <Link
                  href={`/explore/${activeContributor.countrySlug}`}
                  className="btn-theme inline-flex items-center gap-1.5"
                >
                  Explore Region <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
