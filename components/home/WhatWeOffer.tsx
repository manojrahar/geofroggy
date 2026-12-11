"use client";

import Explorer from "@/components/Explorer";

import React from "react";
import Image from "next/image";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";
import { useSectionReveal } from "@/lib/useSectionReveal";

const offers = [
  {
    icon: "/website-images/Frame-20.png",
    hasCircle: true,
    title: "Connect Across Cultures",
    description:
      "Engage with a vibrant global community, exchanging stories and perspectives that help foster understanding and unity.",
  },
  {
    icon: "/website-images/Simplification.png",
    hasCircle: false,
    title: "Discover New Perspectives",
    description:
      "Browse personal narratives, images, and videos that explore the beauty and complexity of our world's cultures.",
  },
  {
    icon: "/website-images/Simplification-1.png",
    hasCircle: false,
    title: "Share Your Story",
    description:
      "Whether it's a travel tale, local tradition, or personal milestone — your story helps us all see the world a little more clearly.",
  },
];

export default function WhatWeOffer() {
  const { ref, revealed } = useSectionReveal(0.15);

  return (
    <section ref={ref} className="bg-white pb-20 lg:pb-24 pt-16 relative overflow-hidden">
      {/* Geometric star art in top left */}
      <Image
        src="/website-images/abstractart1.png"
        alt=""
        width={170}
        height={160}
        className="absolute -top-6 left-4 pointer-events-none rotate-[-55.39deg] opacity-75"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative">
        <div
          className={`text-center mb-4 transition-all duration-700 ease-out ${
            revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="font-display font-semibold text-[36px] sm:text-[44px] text-[#383838]">
            What We Offer
          </h2>
          <div className="flex justify-center mt-2 mb-4">
            <Image
              src="/website-images/moreimages/Vector-2.svg"
              alt=""
              width={160}
              height={12}
            />
          </div>
          <p className="font-prose text-[16px] text-[#5E5E5E] max-w-179.5 mx-auto leading-6.25">
            A home for the stories, voices, and traditions that don&apos;t make the headlines. Follow the cultures that move you, share what your corner of the world looks like, and discover places through the people who actually live there.
          </p>
        </div>

        {/* 3 Top-Spiral Diary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pt-2">
          {offers.map((offer, idx) => (
            <div
              key={offer.title}
              className={`frog-card transition-all duration-700 ease-out ${
                revealed
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-10 scale-[0.96]"
              }`}
              style={{ transitionDelay: `${idx * 130}ms` }}
            >
              <Explorer scene={(["listen", "discover", "note"] as const)[idx]} />
              <SpiralDiaryCard
                ringCount={8}
                bodyClassName="pt-11 pb-10 px-7 sm:px-8 flex flex-col items-center text-center h-full"
              >
                <div
                  className={`w-18.5 h-18.5 mx-auto mb-5 rounded-full flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-110 group-hover:[transform:rotateY(360deg)_scale(1.1)] ${
                    offer.hasCircle ? "" : "bg-[#8ac63c]/25"
                  }`}
                >
                  <Image
                    src={offer.icon}
                    alt={offer.title}
                    width={offer.hasCircle ? 74 : 36}
                    height={offer.hasCircle ? 74 : 36}
                    className="object-contain transition-transform duration-500 group-hover:rotate-12"
                  />
                </div>

                <h3 className="font-display font-medium text-[22px] text-[#383838] group-hover:text-primary transition-colors mb-3">
                  {offer.title}
                </h3>

                <p className="font-prose text-[15.5px] text-[#4B4B4B] leading-[25px] text-center">
                  {offer.description}
                </p>
              </SpiralDiaryCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
