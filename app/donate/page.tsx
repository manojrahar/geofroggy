"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronDown, Check, Heart } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import { useCountUp, useSectionReveal } from "@/lib/useSectionReveal";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

const amounts = [10, 25, 50, 100];
const frequencies = ["One - Time", "Monthly", "Quarterly", "Annually"];
const paymentMethods = ["Credit/Debit Card", "PayPal", "Bank Transfer"];
const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "India",
  "Nigeria",
  "South Africa",
  "Brazil",
  "Other",
];

const allocationStats = [
  { target: 85, suffix: "%", label: "Direct Storyteller Support" },
  { target: 10, suffix: "%", label: "Translation & Archive" },
  { target: 5, suffix: "%", label: "Outreach & Operations" },
];

const waysToGive = [
  {
    title: "One Time Donation",
    description:
      "Make a quick impact with a single gift. Every dollar helps amplify real stories from around the globe.",
    icon: "/website-images/give_1.png",
    freq: "One - Time",
  },
  {
    title: "Monthly Supporter",
    description:
      "Join our circle of monthly givers to globalize storytelling year-round. Your ongoing support keeps voices alive.",
    icon: "/website-images/give_2.png",
    freq: "Monthly",
  },
  {
    title: "Sponsor a Country/Region",
    description:
      "Fund focused cultural coverage from a place that matters to you. Help bring regional stories to light.",
    icon: "/website-images/give_3.png",
    freq: "Quarterly",
  },
  {
    title: "Corporate Giving",
    description:
      "Partner with us to align your brand with global connection and empathy. Corporate gifts create lasting change.",
    icon: "/website-images/give_4.png",
    freq: "Annually",
  },
];

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(25);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState("One - Time");
  const [paymentMethod, setPaymentMethod] = useState("Credit/Debit Card");
  const [country, setCountry] = useState("United States");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const whySec = useSectionReveal(0.14);
  const giveSec = useSectionReveal(0.12);
  const formSec = useSectionReveal(0.12);

  const allocationCounts = useCountUp(
    allocationStats.map((s) => s.target),
    giveSec.revealed
  );

  const finalAmount = selectedAmount !== null ? selectedAmount : Number(customAmount) || 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (finalAmount > 0 && email) {
      unlockAudio();
      playSuccessChime();
      setSubmitted(true);
    }
  };

  const selectGivingWay = (freq: string) => {
    setFrequency(freq);
    document.getElementById("donate-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Header Banner */}
      <PageHeroBanner
        image="/website-images/donate_hero.png"
        imageAlt="Support Geofroggy"
        badge="Support Stories That Unite"
        title="Keep Cultural Storytelling Alive"
        description="Your generosity funds community storytellers, multilingual translations, and open cultural preservation worldwide."
      />

      {/* 2. Why Your Support Matters */}
      <section ref={whySec.ref} className="relative overflow-hidden bg-white py-16 lg:py-20">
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
        <ParallaxAccent
          speed={0.07}
          className="hidden lg:block pointer-events-none absolute right-2 bottom-8"
        >
          <Image
            src="/website-images/Group-11.png"
            alt=""
            width={175}
            height={165}
            className="opacity-45"
          />
        </ParallaxAccent>

        <div
          className={`relative z-10 mx-auto max-w-250 px-4 text-center sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
            whySec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
            <span className="font-display font-medium text-[26px] text-secondary">
              Our Impact
            </span>
          </div>
          <h2 className="font-display text-[36px] font-semibold leading-tight text-[#383838] sm:text-[42px]">
            Why Your Support Matters
          </h2>
          <div className="mt-2 flex justify-center">
            <Image
              src="/website-images/moreimages/Vector-1.svg"
              alt=""
              width={240}
              height={10}
            />
          </div>

          <p className="mt-6 font-display text-[17.5px] font-semibold text-primary sm:text-[19px]">
            You&apos;re Not Just Donating — You&apos;re Amplifying Humanity
          </p>

          <p className="mt-3 max-w-215 mx-auto font-prose text-[16.5px] leading-8 text-[#4B4B4B]">
            Geofroggy exists to unite people through personal stories, shared culture, and geographic curiosity. With your support, we fund contributors in underserved regions, translate stories into local languages, and grow a global archive rooted in empathy.
          </p>

          {/* StoriesBeyondBorders-style Highlighted Quote Box */}
          <div className="relative mt-10 max-w-250 mx-auto border border-dashed border-secondary/60 rounded-[14px] bg-[#DEECF5]/90 overflow-hidden card-shadow text-left">
            <div className="absolute left-0 top-0 bottom-0 w-2 bg-primary rounded-l-[14px]" />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-25 pointer-events-none">
              <Image src="/website-images/Frog.png" alt="" width={64} height={64} />
            </div>
            <div className="px-8 py-7 pl-10 pr-24">
              <p className="font-quote text-[19px] sm:text-[21px] font-bold leading-8 text-primary">
                “When I shared my story, I didn&apos;t just write history — I felt seen.”
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-sm relative">
                  <Image
                    src="/website-images/contributor1.png"
                    alt="Contributor"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="font-script text-[22px] text-primary">
                  A contributor from Sierra Leone
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Radical Financial Transparency & How Would You Like to Give */}
      <section
        ref={giveSec.ref}
        className="relative overflow-hidden py-16 lg:py-20 green-patch-bg border-y border-secondary/15"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Transparency Visual Row */}
          <div
            className={`mb-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white rounded-tl-[28px] rounded-br-[28px] rounded-tr-[12px] rounded-bl-[12px] p-8 sm:p-10 card-hover-effect transition-all duration-700 ${
              giveSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div>
              <span className="font-display font-medium text-[20px] text-secondary">
                Where Your Money Goes
              </span>
              <h3 className="font-display font-semibold text-[28px] sm:text-[34px] text-[#383838] mt-1 mb-4 leading-tight">
                100% Dedicated to Cultural Voices
              </h3>
              <p className="font-prose text-[15.5px] text-[#4B4B4B] leading-relaxed mb-6">
                Every contribution directly supports field contributors, multilingual story translations, educational outreach, and keeping our cultural archive open to everyone worldwide.
              </p>

              {/* Count-Up Allocation Strip */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {allocationStats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className="p-3 rounded-tl-[16px] rounded-br-[16px] rounded-tr-[6px] rounded-bl-[6px] border-2 border-[#175883]/25 text-center"
                    style={{
                      backgroundColor: "#ffffff",
                      backgroundImage:
                        "linear-gradient(135deg, #ffffff 0%, #f4fae9 55%, #e1f3c6 100%)",
                    }}
                  >
                    <div className="font-display font-bold text-[22px] sm:text-[26px] text-[#175883] leading-none">
                      {allocationCounts[idx]}
                      <span className="text-[#8ac63c]">{stat.suffix}</span>
                    </div>
                    <div className="font-prose text-[11px] sm:text-[12px] text-[#4B4B4B] mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center -space-x-3">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="relative w-11 h-11 rounded-full border-2 border-white overflow-hidden shadow-sm"
                  >
                    <Image
                      src={`/website-images/faces${n}.png`}
                      alt={`Community supporter ${n}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
                <span className="pl-5 font-display text-[14px] font-semibold text-primary">
                  Supported by 2,500+ global donors
                </span>
              </div>
            </div>
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden animate-float-gentle">
              <Image
                src="/website-images/money_goes.png"
                alt="Where your donation goes"
                fill
                className="object-contain drop-shadow-[0_12px_24px_rgba(23,88,131,0.14)]"
              />
            </div>
          </div>

          {/* How Would You Like to Give Cards */}
          <div className="text-center">
            <h2 className="font-display text-[36px] font-semibold leading-tight text-[#383838] sm:text-[42px]">
              How Would You Like to Give?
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

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {waysToGive.map((card, idx) => (
              <InteractiveTiltCard
                key={card.title}
                variant="green-gradient"
                revealed={giveSec.revealed}
                delayMs={idx * 100}
                onClick={() => selectGivingWay(card.freq)}
                className="px-6 py-8 flex flex-col items-center text-center cursor-pointer"
              >
                <div className="relative z-10 mb-5 h-16 w-16 rounded-full bg-secondary/20 flex items-center justify-center group-hover:scale-115 group-hover:rotate-6 transition-all duration-300">
                  <Image
                    src={card.icon}
                    alt=""
                    width={34}
                    height={34}
                    className="object-contain"
                  />
                </div>
                <h3 className="relative z-10 mb-2.5 font-display text-[18px] font-semibold text-[#1F1F1F] group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="relative z-10 font-prose text-[13.5px] leading-6 text-[#4B4B4B] flex-1">
                  {card.description}
                </p>
                <span className="relative z-10 mt-4 inline-flex items-center px-3.5 py-1 rounded-full bg-primary/10 text-primary font-display text-[12px] font-semibold group-hover:bg-primary group-hover:text-white transition-colors">
                  Select {card.freq}
                </span>
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive "Make Your Gift" Form with Frog Pattern Backdrop */}
      <section id="donate-form" ref={formSec.ref} className="relative overflow-hidden py-16 lg:py-20 bg-white">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>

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

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`mb-10 text-center transition-all duration-700 ${
              formSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="font-display text-[36px] font-semibold leading-tight text-[#383838] sm:text-[42px]">
              Make Your Gift
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-1.svg"
                alt=""
                width={240}
                height={10}
              />
            </div>
          </div>

          <div className="mx-auto max-w-[814px] rounded-tl-[28px] rounded-br-[28px] rounded-tr-[12px] rounded-bl-[12px] bg-white px-6 py-9 sm:px-10 card-hover-effect">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4 text-secondary">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-display text-[24px] font-semibold text-[#1F1F1F] mb-2">
                  Thank You for Your Generosity!
                </h3>
                <p className="font-prose text-[15px] text-[#4B4B4B] max-w-md mx-auto">
                  Your pledge of ${finalAmount} ({frequency}) helps preserve living cultural voices around the globe. A receipt has been sent to {email}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-theme animate-btn-shake mt-7 active:scale-95 cursor-pointer"
                >
                  Make another contribution
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Frequency Selector */}
                <div>
                  <label className="block font-display text-[15px] font-semibold text-[#1F1F1F] mb-2">
                    Giving Frequency
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {frequencies.map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => setFrequency(freq)}
                        className={`py-2.5 px-3 rounded-full text-sm font-display font-semibold border-2 transition-all cursor-pointer active:scale-95 ${
                          frequency === freq
                            ? "bg-primary border-primary text-white shadow-sm"
                            : "bg-white border-[#175883]/25 text-[#383838] hover:border-[#8ac63c]"
                        }`}
                      >
                        {freq}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Selector */}
                <div>
                  <label className="block font-display text-[15px] font-semibold text-[#1F1F1F] mb-2">
                    Select Amount (USD)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                    {amounts.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amt);
                          setCustomAmount("");
                        }}
                        className={`py-3 rounded-xl text-base font-display font-semibold border-2 transition-all cursor-pointer active:scale-95 ${
                          selectedAmount === amt
                            ? "bg-secondary border-secondary text-white shadow-md"
                            : "bg-white border-[#175883]/25 text-[#383838] hover:border-secondary"
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5E5E5E] font-medium">
                      $
                    </span>
                    <input
                      type="number"
                      placeholder="Or enter custom amount"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedAmount(null);
                      }}
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl border-2 border-[#175883]/20 text-sm font-prose focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Payment Method */}
                  <div>
                    <label className="block font-display text-[15px] font-semibold text-[#1F1F1F] mb-2">
                      Payment Method
                    </label>
                    <div className="relative">
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full appearance-none rounded-xl border-2 border-[#175883]/20 bg-white py-2.5 pl-3.5 pr-9 font-prose text-[14px] text-[#1F1F1F] focus:border-secondary focus:outline-none"
                      >
                        {paymentMethods.map((pm) => (
                          <option key={pm} value={pm}>
                            {pm}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] w-4 h-4" />
                    </div>
                  </div>

                  {/* Country Selection */}
                  <div>
                    <label className="block font-display text-[15px] font-semibold text-[#1F1F1F] mb-2">
                      Country of Residence
                    </label>
                    <div className="relative">
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full appearance-none rounded-xl border-2 border-[#175883]/20 bg-white py-2.5 pl-3.5 pr-9 font-prose text-[14px] text-[#1F1F1F] focus:border-secondary focus:outline-none"
                      >
                        {countries.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label className="block font-display text-[15px] font-semibold text-[#1F1F1F] mb-2">
                    Email Address (for tax receipt)
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-xl border-2 border-[#175883]/20 bg-white py-2.5 px-3.5 font-prose text-[14px] text-[#1F1F1F] placeholder:text-[#9CA3AF] focus:border-secondary focus:outline-none"
                  />
                </div>

                {/* Dedication Note */}
                <div>
                  <label className="block font-display text-[15px] font-semibold text-[#1F1F1F] mb-2">
                    Dedication Note (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="In honor of someone, or a message to our community..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-xl border-2 border-[#175883]/20 bg-white py-2.5 px-3.5 font-prose text-[14px] text-[#1F1F1F] placeholder:text-[#9CA3AF] focus:border-secondary focus:outline-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={finalAmount <= 0 || !email}
                  className="btn-theme animate-btn-shake w-full !py-4 !text-[17px] disabled:opacity-50 gap-2 active:scale-95 cursor-pointer"
                >
                  <Heart className="w-5 h-5 fill-current" />
                  Give ${finalAmount} {frequency === "One - Time" ? "Now" : `(${frequency})`}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
