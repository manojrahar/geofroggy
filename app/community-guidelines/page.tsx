"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Check, HeartHandshake, Scale, ShieldCheck } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

const guidelinePillars = [
  {
    title: "Respect & Civil Dialogue",
    Icon: HeartHandshake,
    rules: [
      {
        heading: "1. Respect One Another",
        body: "Treat all members with dignity, regardless of background, beliefs, or lived experience. Hate speech, harassment, bullying, personal attacks, or threats are not tolerated.",
      },
      {
        heading: "5. Be Civil",
        body: "Disagree respectfully. We welcome diverse viewpoints, while inflammatory, aggressive, or intentionally divisive remarks are not permitted.",
      },
    ],
  },
  {
    title: "Authentic & Focused Stories",
    Icon: BookOpen,
    rules: [
      {
        heading: "2. Stay On Topic",
        body: "Keep discussions relevant to the place, story, or cultural exchange. Avoid spam, off-topic clutter, and unsolicited self-promotion.",
      },
      {
        heading: "3. Share Authentically",
        body: "Contribute original, honest accounts from your own perspective. Avoid plagiarism, verify details before posting, and aim for thoughtful storytelling.",
      },
    ],
  },
  {
    title: "Privacy, Law & Clarity",
    Icon: ShieldCheck,
    rules: [
      {
        heading: "4. Protect Privacy",
        body: "Never share anyone's personal contact information—including full names, home addresses, or phone details—without explicit consent.",
      },
      {
        heading: "6. Follow the Law",
        body: "Illegal content, copyright infringement, or sharing material without proper attribution when required is strictly prohibited.",
      },
      {
        heading: "8. Use Clear Language",
        body: "Keep writing clear and accessible so neighbors and international readers alike can follow stories comfortably.",
      },
    ],
  },
  {
    title: "Moderation & Accountability",
    Icon: Scale,
    rules: [
      {
        heading: "7. Report Responsibly",
        body: "If you see posts that breach these principles, alert our moderation team so we can review and take thoughtful action.",
      },
      {
        heading: "9. Moderation & 10. Consequences",
        body: "Our moderation team upholds a welcoming space. Depending on severity and repetition, actions may include warnings, temporary suspensions, or permanent removal.",
      },
    ],
  },
];

export default function CommunityGuidelinesPage() {
  const [pledged, setPledged] = useState(false);
  const pillarsSec = useSectionReveal(0.1);
  const pledgeSec = useSectionReveal(0.12);

  const handlePledge = () => {
    unlockAudio();
    playSuccessChime();
    setPledged(true);
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* 1. Readable Dark-Vignette Hero Banner */}
      <PageHeroBanner
        image="/website-images/contact-hero-bg.png"
        imageAlt="Geofroggy Community Guidelines"
        badge="Community Standards"
        title="Community Guidelines"
        description="Shared principles that keep global cultural storytelling welcoming, truthful, and safe for everyone."
      />

      {/* 2. Welcome Note + 4 Grouped Rule Pillars on Rectangle-19 backdrop */}
      <section ref={pillarsSec.ref} className="relative py-16 sm:py-20 bg-white overflow-hidden">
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
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 mb-2">
              <Image src="/website-images/globeicon.png" alt="" width={20} height={20} />
              <span className="font-display font-medium text-[20px] text-secondary">
                Shared Culture, Shared Care
              </span>
            </div>
            <h2 className="font-display text-[30px] sm:text-[36px] font-semibold text-[#1F1F1F]">
              How Our Community Works Together
            </h2>
            <p className="mt-3 font-prose text-[16px] text-[#4B4B4B] leading-relaxed">
              Welcome to Geofroggy, brought to you by{" "}
              <a
                href="https://geoffmedia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#175883] underline underline-offset-2 hover:text-[#5B8E14]"
              >
                GeoffMedia
              </a>
              . Review these ten standards that protect kindness, truthfulness, and mutual respect.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {guidelinePillars.map((pillar, idx) => {
              const Icon = pillar.Icon;
              return (
                <InteractiveTiltCard
                  key={pillar.title}
                  variant={idx % 2 === 1 ? "green-gradient" : "white"}
                  revealed={pillarsSec.revealed}
                  delayMs={idx * 100}
                >
                  <div className="p-7 sm:p-8 h-full flex flex-col">
                    <div className="flex items-center gap-3.5 mb-5">
                      <span className="w-11 h-11 rounded-2xl bg-[#175883]/10 text-[#175883] flex items-center justify-center shrink-0">
                        <Icon className="w-5.5 h-5.5" />
                      </span>
                      <h3 className="font-display text-[21px] font-semibold text-[#175883]">
                        {pillar.title}
                      </h3>
                    </div>

                    <div className="space-y-4 flex-1">
                      {pillar.rules.map((rule) => (
                        <div
                          key={rule.heading}
                          className="rounded-xl bg-white/80 border border-[#175883]/12 p-4"
                        >
                          <h4 className="font-display font-semibold text-[15.5px] text-[#1F1F1F] mb-1">
                            {rule.heading}
                          </h4>
                          <p className="font-prose text-[14px] text-[#4B4B4B] leading-relaxed">
                            {rule.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </InteractiveTiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Rights & Discretion Spiral Diary Note + Interactive Community Pledge */}
      <section ref={pledgeSec.ref} className="relative py-16 sm:py-20 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>

        <div
          className={`relative z-10 max-w-4xl mx-auto px-6 sm:px-10 transition-all duration-700 ease-out ${
            pledgeSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <SpiralDiaryCard ringCount={12} bodyClassName="pt-10 pb-8 px-6 sm:px-12">
            <h2 className="font-display text-[24px] sm:text-[28px] font-semibold text-[#175883] mb-3">
              Rights & Discretion
            </h2>
            <p className="font-prose text-[15px] sm:text-[15.5px] text-[#4B4B4B] leading-relaxed">
              <span className="font-semibold text-[#1F1F1F]">Geofroggy</span> reserves the right to remove content or restrict user access when necessary to protect the safety, integrity, and mission of the community—including guidelines violations, disruptive conduct, or actions compromising other members&apos; experience.
            </p>
            <p className="mt-3 font-prose text-[15px] text-[#4B4B4B] leading-relaxed">
              By participating on Geofroggy, you commit to helping us build a warm space where real human stories can thrive. Thank you for being here!
            </p>

            <div className="mt-7 pt-6 border-t border-[#175883]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePledge}
                disabled={pledged}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-[14.5px] font-semibold transition-all cursor-pointer ${
                  pledged
                    ? "bg-[#8AC63C] text-[#0E2F45] shadow-sm"
                    : "bg-[#175883] text-white hover:bg-[#134668]"
                }`}
              >
                <Check className="w-4.5 h-4.5" />
                {pledged ? "Community Pledge Confirmed" : "I Uphold These Guidelines"}
              </button>

              <Link
                href="/contact"
                className="font-display text-[14px] font-semibold text-[#175883] hover:text-[#5B8E14] underline underline-offset-4"
              >
                Report an issue to our team
              </Link>
            </div>
          </SpiralDiaryCard>
        </div>
      </section>
    </div>
  );
}
