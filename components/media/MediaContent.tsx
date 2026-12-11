"use client";

import Explorer from "@/components/Explorer";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Camera,
  Check,
  Download,
  FileText,
  Mail,
  Megaphone,
  Newspaper,
} from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

const pressKitHighlights = [
  { label: "Company Overview PDF", Icon: FileText },
  { label: "Founding Story + Mission", Icon: BookOpen },
  { label: "Fast Facts & Stats (reach, users, stories)", Icon: BarChart3 },
  { label: "Notable Press Mentions", Icon: Newspaper },
];

const brandAssets = [
  {
    title: "Primary Brand Logos",
    format: "PNG, SVG, WebP",
    desc: "Horizontal lockups, isolated frog icon, and monochrome versions for light and dark backgrounds.",
    icon: "/website-images/brand_asset_icon1.png",
  },
  {
    title: "Color Palette Guide",
    format: "HEX, RGB, CMYK",
    desc: "Primary Deep Blue (#175883), Emerald Green (#8AC63C), Golden Sun (#FFC107), and neutral shades.",
    icon: "/website-images/brand_asset_icon2.png",
  },
  {
    title: "Typography Standards",
    format: "OTF, TTF, WebFonts",
    desc: "Guidance on pairing Clash Display, Poppins, Roboto, and Yellowtail for editorial storytelling.",
    icon: "/website-images/brand_asset_icon3.png",
  },
  {
    title: "Brand Voice & Standards",
    format: "PDF (12 MB)",
    desc: "Our ethos, editorial guidelines, interview principles, and community storytelling values.",
    icon: "/website-images/brand_asset_icon4.png",
  },
];

const mediaCoverage = [
  {
    outlet: "Global Explorer Journal",
    title: "“Geofroggy Named Top Cultural Startup”",
    image: "/website-images/press_mention_1.png",
    href: "/about",
  },
  {
    outlet: "The Culture Times",
    title: "“Storytelling that Unites Borders”",
    image: "/website-images/press_mention_2.png",
    href: "/news",
  },
  {
    outlet: "WorldEd News",
    title: "“Youth Voices Take Center Stage on Geofroggy”",
    image: "/website-images/press_mention_3.png",
    href: "/become-ambassador",
  },
];

const galleryImages = [
  { src: "/website-images/gallery1.png", caption: "Cultural workshop in Nairobi" },
  { src: "/website-images/gallery2.png", caption: "Community storytelling circle" },
  { src: "/website-images/gallery3.png", caption: "Field recording in Rajasthan" },
  { src: "/website-images/gallery4.png", caption: "Youth folklore gathering" },
  { src: "/website-images/gallery5.png", caption: "Artisanal textile documentation" },
  { src: "/website-images/gallery6.png", caption: "Traditional harvest celebration" },
];

const partnerHighlights = [
  { label: "Request Interview or Speaker", Icon: Briefcase },
  { label: "Media Partnership Proposal", Icon: Megaphone },
  { label: "Use Case or Showcase Story", Icon: Camera },
];

export default function MediaContent() {
  const [downloadedPack, setDownloadedPack] = useState<string | null>(null);
  const assetsSec = useSectionReveal(0.12);
  const pressKitSec = useSectionReveal(0.12);
  const mentionsSec = useSectionReveal(0.12);
  const gallerySec = useSectionReveal(0.12);

  const handleDownloadTrigger = (packName: string) => {
    unlockAudio();
    playSuccessChime();
    setDownloadedPack(packName);
    setTimeout(() => setDownloadedPack(null), 3200);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Hero Banner with dark vignette & Ken Burns zoom */}
      <PageHeroBanner
        image="/website-images/media_hero.png"
        imageAlt="Geofroggy Media Hub"
        badge="Geofroggy Media Hub"
        title="Assets to Amplify Geofroggy."
      />

      {/* Download toast feedback */}
      {downloadedPack && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#175883] text-white px-5 py-3 rounded-full shadow-2xl border-2 border-[#8ac63c] font-display text-[14px]">
          <Check className="w-4 h-4 text-[#8ac63c]" />
          <span>Prepared download: {downloadedPack}</span>
        </div>
      )}

      {/* 2. About Geofroggy */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 text-center relative z-10">
          <h2 className="font-display font-semibold text-[34px] sm:text-[40px] lg:text-[42px] text-[#383838] leading-tight">
            About Geofroggy
          </h2>
          <div className="mt-2 flex justify-center">
            <Image
              src="/website-images/moreimages/Vector-4.png"
              alt=""
              width={212}
              height={14}
            />
          </div>
          <p className="mt-6 font-prose text-[16px] sm:text-[17px] text-[#4B4B4B] leading-[1.8]">
            Geofroggy is a global storytelling platform that brings geography to life through cultural experiences, personal stories, and human connection. We empower contributors from around the world to share insights that transcend borders, spark empathy, and celebrate the beauty of our shared humanity. From everyday voices to extraordinary journeys, Geofroggy is where culture becomes connection — one story at a time.
          </p>
        </div>
      </section>

      {/* 3. Official Brand Assets (Rectangle-19.png backdrop) */}
      <section ref={assetsSec.ref} className="py-20 sm:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            loading="eager"
            className="object-cover opacity-85"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div
            className={`relative text-center mb-12 transition-all duration-700 ease-out ${
              assetsSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Explorer scene="outreach" className="explorer-pin hidden xl:block right-0 top-0 !w-[130px]" />
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display font-medium text-[26px] text-secondary">
                Brand Toolkit
              </span>
            </div>
            <h2 className="font-display font-semibold text-[36px] lg:text-[42px] text-[#383838] leading-tight">
              Official Brand Assets
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>
            <p className="font-prose text-[16.5px] text-[#4B4B4B] max-w-2xl mx-auto mt-4">
              Download high-resolution logos, brand guidelines, color palettes, and typography packages.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: 4 Cleanly Outlined Mac/Desktop Folders */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {brandAssets.map((asset, i) => (
                <button
                  key={asset.title}
                  type="button"
                  onClick={() => handleDownloadTrigger(asset.title)}
                  onMouseDown={(e) => e.preventDefault()}
                  className={`group relative block w-full text-left min-h-[214px] cursor-pointer select-none outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 transition-all duration-700 ease-out ${
                    assetsSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{
                    transitionDelay: `${i * 90}ms`,
                    outline: "none",
                    WebkitTapHighlightColor: "transparent",
                  }}
                >
                  {/* Unified Outlined Folder Stack */}
                  <div className="relative h-full w-full pt-[40px] transition-transform duration-300 group-hover:-translate-y-1">
                    {/* Folder Backplate Body (from shoulder at y=22px down to bottom) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-[22px] bottom-0 rounded-tr-[14px] rounded-b-[16px] rounded-tl-none border-[1.5px] border-[#0E3B5A] bg-[#16537C] group-hover:bg-[#1D699B] transition-colors duration-300"
                    />

                    {/* Exact 1:1 Unstretched SVG Folder Tab Joining Backplate Seamlessly */}
                    <svg
                      aria-hidden="true"
                      width="126"
                      height="25"
                      viewBox="0 0 126 25"
                      className="pointer-events-none absolute top-0 left-0 text-[#16537C] group-hover:text-[#1D699B] transition-colors duration-300"
                    >
                      <path
                        fill="currentColor"
                        d="M 0.75 24.5 L 0.75 11 C 0.75 5.34 5.34 0.75 11 0.75 L 72 0.75 C 82 0.75 88 4 96 13 C 101.5 19.2 107 22.75 116 22.75 L 124 22.75 L 124 24.5 Z"
                      />
                      <path
                        fill="none"
                        stroke="#0E3B5A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        d="M 0.75 24 L 0.75 11 C 0.75 5.34 5.34 0.75 11 0.75 L 72 0.75 C 82 0.75 88 4 96 13 C 101.5 19.2 107 22.75 116 22.75 L 125 22.75"
                      />
                    </svg>

                    {/* Peeking White Paper File Tucked Inside Folder */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[29px] left-[18px] right-[18px] h-6 rounded-t-[7px] bg-white border border-[#0E3B5A]/30 shadow-[0_-1px_4px_rgba(12,44,68,0.12)] transition-transform duration-300 group-hover:-translate-y-1"
                    />

                    {/* Folder Front Pocket (Uniform Outline + Inner White Highlight Rim) */}
                    <div
                      className="relative z-10 min-h-[174px] rounded-b-[16px] rounded-t-[12px] border-[1.5px] border-[#0E3B5A] p-4 flex flex-col justify-between transition-all duration-300 group-hover:shadow-[0_18px_32px_-8px_rgba(23,88,131,0.34)]"
                      style={{
                        background:
                          "linear-gradient(180deg, #DDF1FD 0%, #C0E2F8 52%, #A2D2F2 100%)",
                        boxShadow:
                          "inset 0 2px 0 rgba(255,255,255,0.92), 0 12px 24px -8px rgba(19,67,99,0.28)",
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <div className="w-8 h-8 rounded-lg bg-white/95 border border-[#175883]/18 shadow-2xs flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                            <Image
                              src={asset.icon}
                              alt=""
                              width={20}
                              height={20}
                              className="object-contain"
                            />
                          </div>
                          <span className="text-[10.5px] font-display font-bold text-[#124263] bg-white/85 border border-[#175883]/20 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                            {asset.format}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-[15.5px] leading-tight text-[#0D2E46] mb-1.5 truncate">
                          {asset.title}
                        </h3>
                        <p className="font-prose text-[12.5px] text-[#1E4766] leading-snug line-clamp-2 min-h-[36px]">
                          {asset.desc}
                        </p>
                      </div>

                      <div className="pt-2.5 mt-2 border-t border-[#175883]/15 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-display font-bold text-[#124263] group-hover:text-[#082236] transition-colors">
                          <Download className="w-3.5 h-3.5" /> Download Pack
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Right: Enlarged Floating Laptop Mockup Shifted Right */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[780px] lg:w-[118%] lg:max-w-none aspect-[16/11] animate-float-gentle lg:translate-x-8 xl:translate-x-12">
                <Image
                  src="/website-images/laptop_mockup.png"
                  alt="Geofroggy on laptop"
                  fill
                  loading="eager"
                  className="object-contain drop-shadow-[0_22px_40px_rgba(23,88,131,0.24)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Press Kit Showcase & Overview */}
      <section ref={pressKitSec.ref} className="py-20 sm:py-24 lg:py-28 bg-[#f8fbff] relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div
              className={`lg:col-span-5 transition-all duration-700 ease-out ${
                pressKitSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative mx-auto w-full max-w-[440px] aspect-[4/4.2] animate-float-gentle">
                <Image
                  src="/website-images/presskit_feature_image.png"
                  alt="Geofroggy Press Kit"
                  fill
                  loading="eager"
                  className="object-contain drop-shadow-[0_22px_36px_rgba(23,88,131,0.2)]"
                />
              </div>
            </div>

            <div
              className={`lg:col-span-7 transition-all duration-700 delay-150 ease-out ${
                pressKitSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
                <span className="text-secondary font-display font-medium text-[22px]">
                  Press Kit
                </span>
              </div>
              <h2 className="font-display font-semibold text-[32px] sm:text-[40px] text-[#383838] leading-tight mt-1">
                Press Kit &amp; Overview
              </h2>
              <div className="mt-2 mb-5">
                <Image
                  src="/website-images/moreimages/Vector-4.png"
                  alt=""
                  width={212}
                  height={14}
                />
              </div>
              <p className="font-prose text-[16px] text-[#4B4B4B] leading-relaxed mb-6">
                Download our official press materials to include Geofroggy in articles, features, or event coverage.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {pressKitHighlights.map(({ label, Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl bg-white border border-[#175883]/20 px-3.5 py-2.5 shadow-2xs"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#8AC63C]/18 text-[#5B8E14] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="font-prose text-[13.5px] font-medium text-[#2E2E2E] leading-snug">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-white rounded-tl-[20px] rounded-br-[20px] rounded-tr-[8px] rounded-bl-[8px] border border-[#175883]/20 shadow-xs flex items-center gap-4 mb-6">
                <div className="w-11 h-11 rounded-full bg-secondary/20 flex items-center justify-center text-secondary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-[15.5px] text-[#1F1F1F]">
                    Direct Media Inquiries
                  </h4>
                  <a
                    href="mailto:press@geofroggy.com"
                    className="font-prose text-[14px] text-primary hover:underline font-medium"
                  >
                    press@geofroggy.com
                  </a>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => handleDownloadTrigger("Complete Press Kit (45 MB)")}
                  className="btn-theme gap-2 active:scale-95 cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Download Complete Press Kit (45 MB)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. In the News: Recent Press & Mentions */}
      <section ref={mentionsSec.ref} className="py-20 sm:py-24 lg:py-28 bg-white relative overflow-hidden">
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

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div
            className={`text-center mb-12 transition-all duration-700 ease-out ${
              mentionsSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display font-medium text-[26px] text-secondary">
                In the News
              </span>
            </div>
            <h2 className="font-display font-semibold text-[34px] sm:text-[40px] text-[#383838]">
              Recent Press &amp; Mentions
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>
            <p className="font-prose text-[15.5px] sm:text-[16.5px] text-[#4B4B4B] mt-4 max-w-2xl mx-auto">
              See where Geofroggy is making headlines. We&apos;re proud to be featured by cultural and media voices around the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mediaCoverage.map((m, i) => (
              <InteractiveTiltCard
                key={m.title}
                revealed={mentionsSec.revealed}
                delayMs={i * 120}
              >
                <Link href={m.href} className="p-4 flex flex-col h-full relative z-10">
                  <div className="relative aspect-[16/10] w-full rounded-tl-[18px] rounded-br-[18px] rounded-tr-[8px] rounded-bl-[8px] overflow-hidden border border-[#175883]/15 mb-4">
                    <Image
                      src={m.image}
                      alt={m.outlet}
                      fill
                      loading="eager"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>
                  <h3 className="font-display font-semibold text-[18px] text-primary group-hover:text-[#5B8E14] transition-colors leading-snug mb-4 flex-1 px-1">
                    {m.title}
                  </h3>
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3 px-1">
                    <span className="text-[13px] font-display font-semibold text-[#175883]">
                      {m.outlet}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#6FA523] group-hover:bg-[#5B8E14] px-3 py-1.5 text-[12px] font-display font-semibold text-white shadow-xs transition-colors shrink-0">
                      Read article
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Approved Photography Gallery */}
      <section ref={gallerySec.ref} className="py-20 sm:py-24 lg:py-28 green-patch-bg border-t border-secondary/15">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div
            className={`relative text-center mb-12 transition-all duration-700 ease-out ${
              gallerySec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <Explorer scene="gallery" className="explorer-pin hidden xl:block right-0 bottom-0 !w-[136px]" />
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
              <span className="font-display font-medium text-[26px] text-secondary">
                Press Gallery
              </span>
            </div>
            <h2 className="font-display font-semibold text-[34px] sm:text-[40px] text-[#383838]">
              Approved Imagery &amp; Photography
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>
            <p className="font-prose text-[15.5px] sm:text-[16.5px] text-[#4B4B4B] mt-3 max-w-2xl mx-auto">
              High-resolution cultural photographs cleared for editorial and press usage with attribution to Geofroggy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <div
                key={img.src}
                className={`group rounded-tl-[24px] rounded-br-[24px] rounded-tr-[10px] rounded-bl-[10px] overflow-hidden bg-white border-2 border-[#175883]/35 hover:border-[#8AC63C] shadow-[0_12px_28px_-6px_rgba(23,88,131,0.16)] hover:shadow-[0_22px_40px_-8px_rgba(23,88,131,0.26)] transition-all duration-500 ease-out flex flex-col ${
                  gallerySec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#175883]/15">
                  <Image
                    src={img.src}
                    alt={img.caption}
                    fill
                    loading="eager"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="p-4 flex items-center justify-between gap-3 flex-1">
                  <div>
                    <h3 className="font-display font-semibold text-[14.5px] text-[#1F1F1F] leading-snug">
                      {img.caption}
                    </h3>
                    <p className="font-prose text-[11.5px] text-[#6E6E6E] mt-0.5">
                      Press Editorial · High-Res JPG
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownloadTrigger(`${img.caption} (High-Res JPG)`)}
                    aria-label={`Download ${img.caption}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#175883]/10 hover:bg-[#175883] text-[#175883] hover:text-white px-3 py-1.5 text-[12px] font-display font-semibold transition-colors shrink-0 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Save
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Partner or Feature Geofroggy CTA */}
      <section className="bg-white py-16 sm:py-20 px-6 sm:px-10 lg:px-12">
        <div className="max-w-6xl mx-auto rounded-tl-[32px] rounded-br-[32px] rounded-tr-[14px] rounded-bl-[14px] bg-[#175883] border border-[#175883] shadow-[0_24px_54px_-14px_rgba(19,75,112,0.42)] py-12 sm:py-14 px-8 sm:px-12 lg:px-14 relative overflow-hidden">
          <Image
            src="/website-images/partner_bg.png"
            alt=""
            fill
            loading="eager"
            className="object-cover object-center pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(16, 63, 94, 0.72) 0%, rgba(23, 88, 131, 0.35) 55%, transparent 100%)",
            }}
          />

          <div className="relative z-10 max-w-2xl text-white">
            <h2 className="font-display font-bold text-[32px] sm:text-[38px] lg:text-[40px] leading-tight">
              Partner or Feature Geofroggy
            </h2>
            <div className="mt-2 mb-5">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={212}
                height={14}
              />
            </div>
            <p className="font-prose text-[16px] sm:text-[17px] text-white/95 leading-relaxed mb-6">
              Want to collaborate, host an event, or interview our team? We&apos;d love to connect.
            </p>

            <div className="space-y-3 mb-8">
              {partnerHighlights.map(({ label, Icon }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#8AC63C]/25 border border-[#8AC63C]/45 flex items-center justify-center text-[#BCEB7A] shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-prose text-[15px] text-white/95 font-medium">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/submit-story"
              className="btn-theme active:scale-95"
            >
              Become a Contributor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
