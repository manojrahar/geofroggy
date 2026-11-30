"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import { useSectionReveal } from "@/lib/useSectionReveal";

const pathways = [
  {
    id: "share-story",
    tag: "Connect with Community",
    title: "Share Your Story",
    cardDesc: "Share a personal memory or cultural insight from your corner of the world.",
    icon: "/website-images/involve_stories.png",
    heading: "Share Your Story",
    description:
      "Your personal experience can become part of a growing global archive. Whether it's a childhood memory, a local tradition, or a powerful moment that shaped your identity — your story offers a window into your culture. Submitting is easy, meaningful, and can inspire readers across continents.",
    buttonText: "Submit Your Story",
    buttonHref: "/submit-story",
    image: "/website-images/involve_submit.png",
    imageAlt: "Person writing in a notebook outdoors",
    imageOrder: "lg:order-2",
    contentOrder: "lg:order-1",
  },
  {
    id: "ambassador",
    tag: "Become an Ambassador",
    title: "Become an Ambassador",
    cardDesc: "Help represent your region, welcome voices, and grow our community.",
    icon: "/website-images/involve_ambassador.png",
    heading: "Represent Your Region",
    description:
      "Geofroggy Ambassadors are cultural connectors who bring their communities into the global conversation. From organizing story circles to mentoring new voices, you'll help ensure your region is seen, respected, and celebrated. It's more than a title — it's a chance to lead with pride and purpose.",
    buttonText: "Join the Ambassador Network",
    buttonHref: "/become-ambassador",
    image: "/website-images/involve_ambassador_2.png",
    imageAlt: "Ambassadors joining hands over a world map",
    imageOrder: "lg:order-1",
    contentOrder: "lg:order-2",
  },
  {
    id: "collaborate",
    tag: "Volunteer or Partner",
    title: "Partner With Us",
    cardDesc: "Collaborate with Geofroggy on educational or storytelling initiatives.",
    icon: "/website-images/involve_volunteer.png",
    heading: "Collaborate With Us",
    description:
      "Bring your expertise to something meaningful. Volunteers and partners support everything from design and outreach to translation and cultural research. Whether you're an individual or an organization, there's a place for your passion at Geofroggy — and together we can create something lasting.",
    buttonText: "Volunteer or Partner",
    buttonHref: "/partner",
    image: "/website-images/involve_volunteer_2.png",
    imageAlt: "Volunteer smiling",
    imageOrder: "lg:order-2",
    contentOrder: "lg:order-1",
  },
  {
    id: "donate-mission",
    tag: "Donate",
    title: "Support the Mission",
    cardDesc: "Your contribution helps keep the platform open and community-driven.",
    icon: "/website-images/involve_donante.png",
    heading: "Support Global Storytelling",
    description:
      "Your contribution empowers diverse voices, funds platform development, and expands our cultural reach. Donations help us translate stories, support underrepresented contributors, and grow a space where global understanding thrives. You're not just giving — you're building bridges between people and cultures.",
    buttonText: "Make a Donation",
    buttonHref: "/donate",
    image: "/website-images/involve_donate.png",
    imageAlt: "Hands holding a globe",
    imageOrder: "lg:order-1",
    contentOrder: "lg:order-2",
  },
];

export default function GetInvolvedContent() {
  const quickNav = useSectionReveal(0.12);
  const banner = useSectionReveal(0.2);
  const [bannerGlow, setBannerGlow] = useState({ x: 50, y: 50, active: false });

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="overflow-hidden min-h-screen bg-white">
      {/* 1. Hero Banner with dark vignette & Ken Burns zoom */}
      <PageHeroBanner
        image="/website-images/involved_hero_image.png"
        imageAlt="Get Involved with Geofroggy"
        badge="Get Involved with Geofroggy"
        title="Our Window, Your World"
        description="Become a contributor, ambassador, partner, or supporter — and help connect cultures across borders."
      />

      {/* 2. Quick-Jump Interactive Gradient Cards (Matching Homepage GetInvolvedSection) */}
      <section ref={quickNav.ref} className="relative overflow-hidden bg-white py-14 lg:py-16">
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
            width={184}
            height={186}
            className="rotate-[-1.39deg]"
          />
        </ParallaxAccent>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-[32px] sm:text-[38px] font-semibold text-[#383838] leading-tight">
              Choose How You Want to Shape the Movement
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pathways.map((item, idx) => (
              <InteractiveTiltCard
                key={item.id}
                variant="green-gradient"
                revealed={quickNav.revealed}
                delayMs={idx * 100}
                onClick={() => scrollToSection(item.id)}
                className="p-6 flex flex-col items-center text-center cursor-pointer"
              >
                <div className="relative z-10 w-16 h-16 mb-3 flex items-center justify-center">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={54}
                    height={54}
                    className="object-contain group-hover:scale-115 group-hover:rotate-6 transition-transform duration-300"
                  />
                </div>
                <h3 className="relative z-10 font-display font-semibold text-[18px] text-[#383838] group-hover:text-primary transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="relative z-10 font-prose text-[13.5px] text-[#4B4B4B] leading-[21px] flex-1">
                  {item.cardDesc}
                </p>
                <span className="relative z-10 mt-4 inline-flex items-center gap-1 font-display text-[12.5px] font-semibold text-primary group-hover:text-[#5B8E14] transition-colors">
                  Jump to section
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Detailed Alternating Pathway Sections */}
      {pathways.map((sec, idx) => (
        <section
          key={sec.id}
          id={sec.id}
          className={`relative overflow-hidden py-14 lg:py-16 scroll-mt-20 ${
            idx % 2 === 0 ? "bg-[#f8fbff]" : "bg-white"
          }`}
        >
          {idx % 2 === 1 && (
            <ParallaxAccent
              speed={0.07}
              className="hidden lg:block absolute -top-10 right-6 pointer-events-none"
            >
              <Image
                src="/website-images/abstractart2.png"
                alt=""
                width={165}
                height={167}
                className="rotate-[18deg] scale-x-[-1] opacity-75"
              />
            </ParallaxAccent>
          )}

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Content Column */}
              <div className={sec.contentOrder}>
                <div className="mb-2 flex items-center gap-2">
                  <Image
                    src="/website-images/globeicon.png"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <span className="font-display text-[22px] font-medium leading-tight text-secondary">
                    {sec.tag}
                  </span>
                </div>

                <h2 className="font-display text-[34px] font-semibold leading-tight text-[#383838] lg:text-[40px]">
                  {sec.heading}
                </h2>

                <div className="mt-2 mb-5">
                  <Image
                    src="/website-images/moreimages/Vector-4.png"
                    alt=""
                    width={212}
                    height={14}
                  />
                </div>

                <p className="font-prose text-[16px] leading-[27px] text-[#4B4B4B] mb-7">
                  {sec.description}
                </p>

                <Link
                  href={sec.buttonHref}
                  className="btn-theme animate-btn-shake active:scale-95"
                >
                  {sec.buttonText}
                </Link>
              </div>

              {/* Image Column with Chamfered Dark Border & Shadow */}
              <div className={sec.imageOrder}>
                <InteractiveTiltCard>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={sec.image}
                      alt={sec.imageAlt}
                      fill
                      className="object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                    />
                  </div>
                </InteractiveTiltCard>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* 4. Sunlit Movement Banner */}
      <section
        ref={banner.ref}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setBannerGlow({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
            active: true,
          });
        }}
        onMouseLeave={() => setBannerGlow((g) => ({ ...g, active: false }))}
        className="bg-[#8AC63C] py-16 px-4 text-center text-white relative overflow-hidden group"
      >
        <Image
          src="/website-images/bg_global_movement.png"
          alt=""
          fill
          className="object-cover opacity-25 pointer-events-none transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: bannerGlow.active ? 1 : 0,
            background: `radial-gradient(circle 280px at ${bannerGlow.x}% ${bannerGlow.y}%, rgba(255, 255, 255, 0.22), transparent 70%)`,
          }}
        />
        <div
          className={`max-w-3xl mx-auto relative z-10 transition-all duration-700 ease-out ${
            banner.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="font-display font-semibold text-[34px] sm:text-[42px] mb-3 leading-tight drop-shadow-sm">
            Every Voice Makes the World Closer
          </h2>
          <p className="font-prose text-[17px] text-white/95 mb-8 max-w-xl mx-auto leading-relaxed">
            Ready to add your perspective to our living archive of human culture?
          </p>
          <Link href="/signup" className="btn-theme-blue animate-btn-shake active:scale-95">
            Join the Community
          </Link>
        </div>
      </section>
    </div>
  );
}
