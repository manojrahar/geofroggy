"use client";


import React, { useState } from "react";
import Image from "next/image";
import { Check, Handshake } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import CornerSpiralRing from "@/components/CornerSpiralRing";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";
import { useCountUp, useSectionReveal } from "@/lib/useSectionReveal";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

const partnerValues = [
  {
    icon: "/website-images/visibility_icon.png",
    title: "Engaged Global Readership",
    desc: "Reach culturally curious readers, travelers, and educators across 80+ countries seeking real stories.",
  },
  {
    icon: "/website-images/authentic_icon.png",
    title: "Values-Led Collaboration",
    desc: "Align your organization with inclusive cultural education and ethical local documentation.",
  },
  {
    icon: "/website-images/target_reach_icon.png",
    title: "Transparent Impact",
    desc: "Support community writers, regional workshops, and open multilingual cultural archives directly.",
  },
];

const sponsorshipTiers = [
  {
    name: "Platform Partner",
    price: "$25,000 / yr",
    icon: "/website-images/platform_sponsor.png",
    desc: "Comprehensive presence across our interactive country atlas and weekly newsletter.",
    features: [
      "Featured partner presence across the interactive map",
      "Co-branded monthly cultural feature story",
      "Annual community reach & impact summary",
      "Quarterly roundtable with regional ambassadors",
    ],
    featured: true,
  },
  {
    name: "Regional Hub Sponsor",
    price: "$10,000 / yr",
    icon: "/website-images/regional_sponsor.png",
    desc: "Support dedicated storytelling and workshops within a specific region or nation.",
    features: [
      "Partner credit across selected country hubs",
      "Quarterly storytelling impact highlights",
      "Collaboration on localized educational events",
      "Recognition across featured hub stories",
    ],
    featured: false,
  },
  {
    name: "Cultural Grant Sponsor",
    price: "$5,000 / yr",
    icon: "/website-images/custom_sponsor.png",
    desc: "Directly underwrite oral history and endangered craft series by local creators.",
    features: [
      "Full attribution on funded feature series",
      "Permanent archive credit for supported traditions",
      "Direct notes from participating contributors",
    ],
    featured: false,
  },
];

const roadmapSteps = [
  {
    step: "01",
    icon: "/website-images/platform_1.png",
    title: "Discovery Conversation",
    desc: "We learn about your mission, audience goals, and regions that inspire your team.",
  },
  {
    step: "02",
    icon: "/website-images/platform_2.png",
    title: "Custom Editorial Plan",
    desc: "Our editors shape a tailored series, workshop, or regional sponsorship calendar.",
  },
  {
    step: "03",
    icon: "/website-images/platform_3.png",
    title: "Stories Go Live",
    desc: "Regional creators and ambassadors bring stories, photos, and events to the community.",
  },
  {
    step: "04",
    icon: "/website-images/platform_4.png",
    title: "Shared Impact Review",
    desc: "You receive clear reader reach highlights and community feedback after each milestone.",
  },
];

export default function PartnerPage() {
  const [formData, setFormData] = useState({
    name: "",
    org: "",
    email: "",
    tier: "Regional Hub Sponsor",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const whySec = useSectionReveal(0.12);
  const tiersSec = useSectionReveal(0.12);
  const aheadSec = useSectionReveal(0.12);
  const formSec = useSectionReveal(0.12);

  const brandStats = useCountUp([82, 14500, 100], whySec.revealed);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    unlockAudio();
    playSuccessChime();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* 1. Hero Header */}
      <PageHeroBanner
        image="/website-images/partner_hero_bg.png"
        imageAlt="Partner with Geofroggy"
        badge="Partnership & Sponsorship"
        title="Help Us Put the World Within Reach"
        description="Collaborate with Geofroggy to fund cultural storytelling, school workshops, and community archives worldwide."
      />

      {/* 2. Why Sponsor + Balanced Brand Showcase (White bg -> top-left frog accent) */}
      <section ref={whySec.ref} className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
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

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Image src="/website-images/globeicon.png" alt="" width={20} height={20} />
              <span className="font-display font-medium text-[22px] text-secondary">
                Strategic Value
              </span>
            </div>
            <h2 className="font-display font-semibold text-[34px] sm:text-[40px] text-[#383838] leading-tight">
              Why Sponsor Geofroggy?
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
            {partnerValues.map((item, idx) => (
              <div
                key={item.title}
                className={`group relative rounded-2xl border-2 border-dashed border-[#8AC63C]/70 bg-gradient-to-b from-white via-[#F9FDF4] to-[#EFF8E1] p-7 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-[#175883]/50 shadow-[0_12px_28px_-10px_rgba(23,88,131,0.16)] ${
                  whySec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <CornerSpiralRing />
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-white border border-[#175883]/18 shadow-2xs flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Image src={item.icon} alt="" width={30} height={30} className="object-contain" />
                </div>
                <h3 className="font-display font-semibold text-[18.5px] text-[#1F1F1F] mb-2">
                  {item.title}
                </h3>
                <p className="font-prose text-[14px] text-[#4B4B4B] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Balanced Collaborate Showcase */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl bg-[#F8FBFF] border border-[#175883]/18 p-6 sm:p-10 shadow-[0_14px_34px_-12px_rgba(23,88,131,0.14)]">
            <div className="lg:col-span-6">
              <div className="relative p-1.5">
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rounded-tl-[28px] rounded-br-[28px] rounded-tr-[12px] rounded-bl-[12px] bg-[#8AC63C] rotate-[1.8deg]"
                />
                <div className="relative aspect-[16/10] rounded-tl-[24px] rounded-br-[24px] rounded-tr-[10px] rounded-bl-[10px] overflow-hidden border-2 border-white shadow-md">
                  <Image
                    src="/website-images/value_your_brand_image.png"
                    alt="Partner brand value"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="font-display font-medium text-[20px] text-secondary">
                Collaborate With Purpose
              </span>
              <h3 className="font-display font-semibold text-[28px] sm:text-[34px] text-[#1F1F1F] mt-1 mb-3 leading-tight">
                Align Your Brand With Real Storytelling
              </h3>
              <p className="font-prose text-[15px] text-[#4B4B4B] leading-relaxed mb-6">
                Join universities, cultural foundations, and thoughtful brands empowering local writers, photographers, and heritage keepers across every continent.
              </p>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white border border-[#175883]/18 px-3 py-3 text-center">
                  <div className="font-display font-bold text-[22px] text-[#175883]">
                    {brandStats[0]}+
                  </div>
                  <div className="font-prose text-[11.5px] text-[#5E5E5E]">Countries</div>
                </div>
                <div className="rounded-xl bg-white border border-[#175883]/18 px-3 py-3 text-center">
                  <div className="font-display font-bold text-[22px] text-[#175883]">
                    {brandStats[1].toLocaleString()}+
                  </div>
                  <div className="font-prose text-[11.5px] text-[#5E5E5E]">Stories Shared</div>
                </div>
                <div className="rounded-xl bg-white border border-[#8AC63C]/40 px-3 py-3 text-center">
                  <div className="font-display font-bold text-[22px] text-[#5B8E14]">
                    {brandStats[2]}%
                  </div>
                  <div className="font-prose text-[11.5px] text-[#5E5E5E]">Creator-Led</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sponsorship Tiers on Rectangle-19 Pattern */}
      <section ref={tiersSec.ref} className="relative py-16 sm:py-20 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-semibold text-[34px] sm:text-[40px] text-[#2B2B2B]">
              Partnership Packages
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={200}
                height={12}
              />
            </div>
            <p className="font-prose text-[15.5px] text-[#4B4B4B] mt-3">
              Flexible sponsorship packages tailored to your organization&apos;s outreach and community goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {sponsorshipTiers.map((tier, idx) => (
              <InteractiveTiltCard
                key={tier.name}
                variant={tier.featured ? "green-gradient" : "white"}
                revealed={tiersSec.revealed}
                delayMs={idx * 100}
              >
                <div className="p-7 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-[#F2F8FC] border border-[#175883]/18 flex items-center justify-center mb-4">
                      <Image
                        src={tier.icon}
                        alt=""
                        width={36}
                        height={36}
                        className="object-contain"
                      />
                    </div>
                    <h3 className="font-display font-semibold text-[21px] text-[#1F1F1F]">
                      {tier.name}
                    </h3>
                    <div className="font-display font-bold text-[28px] text-[#175883] mt-1 mb-2">
                      {tier.price}
                    </div>
                    <p className="font-prose text-[14px] text-[#4B4B4B] leading-relaxed mb-5">
                      {tier.desc}
                    </p>

                    <ul className="space-y-2.5 mb-7">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[13.5px] font-prose text-[#383838]"
                        >
                          <Check className="w-4 h-4 text-[#5B8E14] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#partner-form"
                    onClick={() => setFormData((prev) => ({ ...prev, tier: tier.name }))}
                    className="btn-theme animate-btn-shake w-full text-center active:scale-95"
                  >
                    Inquire About Tier
                  </a>
                </div>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What's Ahead: Interactive Partnership Journey */}
      <section ref={aheadSec.ref} className="bg-white py-16 sm:py-20 border-t border-[#175883]/10">
        <div
          className={`max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 transition-all duration-700 ease-out ${
            aheadSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-display font-medium text-[20px] text-secondary">
              Partnership Journey
            </span>
            <h2 className="font-display font-semibold text-[32px] sm:text-[38px] text-[#1F1F1F] mt-1">
              What&apos;s Ahead When We Partner
            </h2>
            <p className="font-prose text-[15px] text-[#4B4B4B] mt-2">
              How a partnership moves from first conversation to community-wide stories.
            </p>
          </div>

          <div className="relative">
            {/* Dashed horizontal connector on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] border-t-2 border-dashed border-[#8AC63C]/65 z-0"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {roadmapSteps.map((item, idx) => (
                <div
                  key={item.step}
                  className={`rounded-2xl bg-[#F9FCFF] border border-[#175883]/18 p-6 text-center shadow-[0_8px_22px_-8px_rgba(23,88,131,0.14)] hover:-translate-y-1.5 hover:border-[#8AC63C] transition-all duration-500 ${
                    aheadSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${idx * 110}ms` }}
                >
                  <div className="relative w-14 h-14 mx-auto mb-4 rounded-full bg-white border-2 border-[#8AC63C] shadow-sm flex items-center justify-center">
                    <Image src={item.icon} alt="" width={28} height={28} className="object-contain" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#175883] text-white font-display text-[11px] font-bold flex items-center justify-center">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[17.5px] text-[#1F1F1F] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Spiral-Bound Partner Inquiry Form */}
      <section id="partner-form" ref={formSec.ref} className="py-16 sm:py-20 lg:py-24 bg-[#F6FAF4] border-t border-[#175883]/12">
        <div
          className={`max-w-3xl mx-auto px-6 sm:px-10 transition-all duration-700 ease-out ${
            formSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="relative text-center mb-10">
            <h2 className="font-display font-semibold text-[30px] sm:text-[36px] text-[#175883]">
              Start a Conversation
            </h2>
            <p className="font-prose text-[15.5px] text-[#4B4B4B] mt-2">
              Share your partnership ideas and our team will respond with tailored options within 48 hours.
            </p>
          </div>

          <SpiralDiaryCard ringCount={12} bodyClassName="pt-10 pb-8 px-6 sm:px-10">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[#8AC63C]/20 text-[#5B8E14] flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <Handshake className="w-8 h-8" />
                </div>
                <h3 className="font-display text-[26px] font-semibold text-[#175883] mb-2">
                  Inquiry ready
                </h3>
                <p className="font-prose text-[15.5px] text-[#4B4B4B]">
                  Open your email app to send your details to the GeoFroggy team.
                  <a className="block mt-4 text-primary font-semibold underline" href={`mailto:hello@geofroggy.com?subject=Partnership%20inquiry&body=${encodeURIComponent([formData.name, formData.org, formData.email, formData.tier, formData.message].join("\n"))}`}>Open email draft</a>
                  <button type="button" className="mt-4 text-primary underline" onClick={() => setSubmitted(false)}>Edit details</button>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                      Organization / Brand *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.org}
                      onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                      placeholder="e.g. Cultural Heritage Foundation"
                      className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="s.jenkins@foundation.org"
                      className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    Preferred Partnership Tier
                  </label>
                  <select
                    value={formData.tier}
                    onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                  >
                    <option value="Platform Partner">Platform Partner ($25,000 / yr)</option>
                    <option value="Regional Hub Sponsor">Regional Hub Sponsor ($10,000 / yr)</option>
                    <option value="Cultural Grant Sponsor">Cultural Grant Sponsor ($5,000 / yr)</option>
                    <option value="Custom Collaboration">Custom Institutional Collaboration</option>
                  </select>
                </div>

                <div>
                  <label className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    Partnership Goals & Scope
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what you hope to achieve together..."
                    className="w-full p-3.5 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-theme animate-btn-shake w-full !py-3.5 active:scale-95 cursor-pointer"
                >
                  Submit Partnership Inquiry
                </button>
              </form>
            )}
          </SpiralDiaryCard>
        </div>
      </section>
    </div>
  );
}
