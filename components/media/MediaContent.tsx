"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, Mail, ExternalLink, Check, ArrowUpRight } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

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
    format: "PDF Document (12 MB)",
    desc: "Our ethos, editorial guidelines, interview principles, and community storytelling values.",
    icon: "/website-images/brand_asset_icon4.png",
  },
];

const mediaCoverage = [
  {
    outlet: "Global Culture Weekly",
    date: "Oct 24, 2026",
    title: "How Geofroggy Is Turning Geographic Curiosity into Borderless Human Empathy",
    href: "/about",
  },
  {
    outlet: "Storytellers Digest",
    date: "Sep 18, 2026",
    title: "The Digital Platform Archiving Oral Traditions Before They Fade",
    href: "/news",
  },
  {
    outlet: "Tech & Society Review",
    date: "Aug 05, 2026",
    title: "Decentralized Storytelling: Geofroggy's Ambassador Network in Underserved Regions",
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
        imageAlt="Media & Brand Assets"
        badge="Press & Media"
        title="Assets to Amplify Geofroggy"
        description="Use our approved brand assets to accurately represent Geofroggy in media, press, or collaboration."
      />

      {/* Download toast feedback */}
      {downloadedPack && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#175883] text-white px-5 py-3 rounded-full shadow-2xl border-2 border-[#8ac63c] font-display text-[14px]">
          <Check className="w-4 h-4 text-[#8ac63c]" />
          <span>Prepared download: {downloadedPack}</span>
        </div>
      )}

      {/* 2. Official Brand Assets (Split with Laptop Mockup & Chamfered 3D Gradient Cards) */}
      <section ref={assetsSec.ref} className="py-16 lg:py-20 bg-white relative overflow-hidden">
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
          className="pointer-events-none absolute -top-16 left-2"
        >
          <Image
            src="/website-images/abstractart2.png"
            alt=""
            width={220}
            height={220}
            className="rotate-[-1.39deg] opacity-80"
          />
        </ParallaxAccent>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            className={`text-center mb-12 transition-all duration-700 ease-out ${
              assetsSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: 4 Chamfered White-to-Green Gradient Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {brandAssets.map((asset, i) => (
                <InteractiveTiltCard
                  key={asset.title}
                  variant="green-gradient"
                  revealed={assetsSec.revealed}
                  delayMs={i * 100}
                  onClick={() => handleDownloadTrigger(asset.title)}
                  className="p-6 flex flex-col cursor-pointer"
                >
                  <div className="relative z-10 w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4 transition-transform group-hover:scale-110 group-hover:rotate-6">
                    <Image
                      src={asset.icon}
                      alt=""
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                  <h3 className="relative z-10 font-display font-semibold text-[17.5px] text-[#1F1F1F] group-hover:text-primary transition-colors mb-1">
                    {asset.title}
                  </h3>
                  <span className="relative z-10 text-[12px] font-semibold text-secondary mb-2">
                    {asset.format}
                  </span>
                  <p className="relative z-10 font-prose text-[13px] text-[#4B4B4B] leading-relaxed mb-4 flex-1">
                    {asset.desc}
                  </p>
                  <button
                    type="button"
                    className="relative z-10 inline-flex items-center gap-1.5 text-[12.5px] font-display font-semibold text-primary group-hover:text-[#5B8E14] transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> Download Pack
                  </button>
                </InteractiveTiltCard>
              ))}
            </div>

            {/* Right: Floating Laptop Mockup */}
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-[540px] aspect-[16/11] animate-float-gentle">
                <Image
                  src="/website-images/laptop_mockup.png"
                  alt="Geofroggy on laptop"
                  fill
                  className="object-contain drop-shadow-[0_18px_36px_rgba(23,88,131,0.22)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Press Kit Showcase & Inquiries */}
      <section ref={pressKitSec.ref} className="py-16 lg:py-20 bg-[#f8fbff] relative overflow-hidden">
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-700 ease-out ${
                pressKitSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="group relative aspect-[4/3] rounded-tl-[28px] rounded-br-[28px] rounded-tr-[12px] rounded-bl-[12px] overflow-hidden border-2 border-[#175883]/45 hover:border-[#8ac63c] shadow-[0_12px_30px_-4px_rgba(0,0,0,0.18)] hover:shadow-[0_26px_46px_-8px_rgba(0,0,0,0.28)] transition-all duration-300">
                <Image
                  src="/website-images/presskit_feature_image.png"
                  alt="Geofroggy Press Kit"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div
              className={`transition-all duration-700 delay-150 ease-out ${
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
                Everything You Need to Cover Geofroggy
              </h2>
              <div className="mt-2 mb-5">
                <Image
                  src="/website-images/moreimages/Vector-4.png"
                  alt=""
                  width={212}
                  height={14}
                />
              </div>
              <p className="font-prose text-[16px] text-[#4B4B4B] leading-relaxed mb-7">
                Our press kit includes executive bios, founder photos, platform fact sheets, high-resolution product screenshots, and statistical growth milestones.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <button
                  type="button"
                  onClick={() => handleDownloadTrigger("Complete Press Kit (45 MB)")}
                  className="btn-theme animate-btn-shake gap-2 active:scale-95 cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Download Complete Press Kit (45 MB)
                </button>
              </div>

              <div className="p-5 bg-white rounded-tl-[22px] rounded-br-[22px] rounded-tr-[8px] rounded-bl-[8px] card-hover-effect flex items-center gap-4">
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
            </div>
          </div>
        </div>
      </section>

      {/* 4. Recent Media Mentions */}
      <section ref={mentionsSec.ref} className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-12 transition-all duration-700 ease-out ${
              mentionsSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mediaCoverage.map((m, i) => (
              <InteractiveTiltCard
                key={m.title}
                revealed={mentionsSec.revealed}
                delayMs={i * 120}
              >
                <Link href={m.href} className="p-6 flex flex-col h-full relative z-10">
                  <div className="flex items-center justify-between text-xs text-[#6E6E6E] mb-3 font-prose">
                    <span className="font-semibold text-white bg-secondary px-2.5 py-0.5 rounded-full">
                      {m.outlet}
                    </span>
                    <span>{m.date}</span>
                  </div>
                  <h3 className="font-display font-semibold text-[18.5px] text-[#1F1F1F] group-hover:text-primary transition-colors leading-snug flex-1">
                    {m.title}
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] text-primary font-display font-semibold group-hover:text-[#5B8E14] transition-colors">
                    Read article <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Approved Photography Gallery */}
      <section ref={gallerySec.ref} className="py-16 lg:py-20 green-patch-bg border-t border-secondary/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-10 transition-all duration-700 ease-out ${
              gallerySec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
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
            <p className="font-prose text-[15px] text-[#4B4B4B] mt-3 max-w-xl mx-auto">
              High-resolution cultural photographs cleared for editorial and press usage with attribution to Geofroggy.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {galleryImages.map((img, idx) => (
              <div
                key={img.src}
                className={`group relative aspect-[4/3] rounded-tl-[24px] rounded-br-[24px] rounded-tr-[10px] rounded-bl-[10px] overflow-hidden border-2 border-[#175883]/45 hover:border-[#8ac63c] shadow-[0_10px_24px_-4px_rgba(0,0,0,0.16)] hover:shadow-[0_22px_38px_-6px_rgba(0,0,0,0.28)] transition-all duration-500 ease-out ${
                  gallerySec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <Image
                  src={img.src}
                  alt={img.caption}
                  fill
                  className="object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex items-end p-4">
                  <div className="flex items-center justify-between w-full gap-2">
                    <p className="text-white text-xs sm:text-sm font-prose drop-shadow-sm">
                      {img.caption}
                    </p>
                    <ArrowUpRight className="w-4 h-4 text-[#8ac63c] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
