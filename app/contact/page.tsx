"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
}

function FormInput({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}: InputFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block font-display text-[14px] font-semibold text-[#1F1F1F]"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border-2 border-[#175883]/20 px-4 py-3 font-prose text-[15px] text-gray-900 bg-white outline-none transition-all placeholder:text-gray-400 focus:border-secondary focus:ring-4 focus:ring-secondary/15"
      />
    </div>
  );
}

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const contactChannels = [
  {
    title: "General Inquiries",
    detail: "hello@geofroggy.com",
    desc: "Questions about our global storytelling platform or contributor guidelines.",
    icon: "/website-images/Chat.png",
    href: "mailto:hello@geofroggy.com",
  },
  {
    title: "Press & Partnerships",
    detail: "press@geofroggy.com",
    desc: "Media interviews, cultural collaborations, and institutional partnerships.",
    icon: "/website-images/phone_icon.png",
    href: "mailto:press@geofroggy.com",
  },
  {
    title: "Share Your Experience",
    detail: "Submit a Cultural Story",
    desc: "Ready to spotlight your hometown, festival, or local heritage?",
    icon: "/website-images/green_globe.png",
    href: "/submit-story",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cardsSec = useSectionReveal(0.12);
  const formSec = useSectionReveal(0.12);

  const updateField = (field: string, val: string) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await new Promise((r) => setTimeout(r, 600));
      unlockAudio();
      playSuccessChime();
      setSuccess(true);
      setFormData(initialForm);
      setTimeout(() => setSuccess(false), 6000);
    } catch (err: unknown) {
      console.error("Contact form error:", err);
      const msg = err instanceof Error ? err.message : "Please try again.";
      setError(`Couldn't send your message: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Hero Banner with dark vignette & Ken Burns zoom */}
      <PageHeroBanner
        image="/website-images/contact-hero-bg.png"
        imageAlt="Contact Geofroggy"
        badge="Get in Touch"
        title="We’d Love to Hear From You"
        description="Questions, story ideas, media requests, or regional ambassador inquiries — our global team reads every message."
      />

      {/* 2. Quick Contact Channels (Plain white section -> frog accent on TOP-LEFT only) */}
      <section ref={cardsSec.ref} className="relative overflow-hidden bg-white pt-20 pb-12 sm:pt-24 sm:pb-14">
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

        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactChannels.map((item, idx) => (
              <InteractiveTiltCard
                key={item.title}
                variant="green-gradient"
                revealed={cardsSec.revealed}
                delayMs={idx * 110}
              >
                {item.href.startsWith("/") ? (
                  <Link href={item.href} className="p-6 flex flex-col items-center text-center h-full relative z-10">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Image src={item.icon} alt="" width={24} height={24} className="object-contain" />
                    </div>
                    <h3 className="font-display font-semibold text-[18px] text-[#383838] group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <span className="font-display font-semibold text-[14px] text-primary mt-1 mb-2">
                      {item.detail}
                    </span>
                    <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed">
                      {item.desc}
                    </p>
                  </Link>
                ) : (
                  <a href={item.href} className="p-6 flex flex-col items-center text-center h-full relative z-10">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Image src={item.icon} alt="" width={24} height={24} className="object-contain" />
                    </div>
                    <h3 className="font-display font-semibold text-[18px] text-[#383838] group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <span className="font-display font-semibold text-[14px] text-primary mt-1 mb-2">
                      {item.detail}
                    </span>
                    <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed">
                      {item.desc}
                    </p>
                  </a>
                )}
              </InteractiveTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Contact Form Card on Rectangle-19 backdrop (NO abstractart2) */}
      <section ref={formSec.ref} className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          <div
            className={`mx-auto grid max-w-[1140px] grid-cols-1 overflow-hidden rounded-tl-[28px] rounded-br-[28px] rounded-tr-[12px] rounded-bl-[12px] bg-white lg:grid-cols-2 card-hover-effect transition-all duration-700 ${
              formSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Form Column */}
            <div className="px-6 py-10 sm:px-10 lg:px-12 lg:py-12">
              <div className="text-center mb-6">
                <h2 className="font-display text-[30px] font-semibold leading-tight text-[#383838]">
                  Send Us a Message
                </h2>
                <div className="mt-2 flex justify-center">
                  <Image
                    src="/website-images/moreimages/Vector-4.png"
                    alt=""
                    width={180}
                    height={12}
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <FormInput
                  label="Name"
                  name="name"
                  placeholder="Kane Williamson"
                  value={formData.name}
                  onChange={(val) => updateField("name", val)}
                  required
                />

                <FormInput
                  label="Enter Email"
                  name="email"
                  type="email"
                  placeholder="kane789@gmail.com"
                  value={formData.email}
                  onChange={(val) => updateField("email", val)}
                  required
                />

                <FormInput
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 234-5678"
                  value={formData.phone}
                  onChange={(val) => updateField("phone", val)}
                />

                <div>
                  <label
                    htmlFor="message"
                    className="block font-display text-[14px] font-semibold text-[#1F1F1F]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    required
                    placeholder="Tell us what's on your mind..."
                    className="mt-1.5 w-full rounded-xl border-2 border-[#175883]/20 px-4 py-3 font-prose text-[15px] text-gray-900 bg-white outline-none transition-all placeholder:text-gray-400 focus:border-secondary focus:ring-4 focus:ring-secondary/15"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-theme animate-btn-shake w-full sm:w-auto disabled:opacity-60 active:scale-95 cursor-pointer"
                >
                  {loading ? "Sending…" : "Submit Message"}
                </button>

                {success && (
                  <p className="font-prose text-[14px] text-[#5B8E14] font-semibold bg-secondary/15 px-4 py-2.5 rounded-xl border border-secondary/30">
                    Thanks! We’ll be in touch shortly.
                  </p>
                )}

                {error && (
                  <p className="font-prose text-[14px] text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                    {error}
                  </p>
                )}
              </form>
            </div>

            {/* Image Column */}
            <div className="relative min-h-[340px] lg:min-h-full overflow-hidden">
              <Image
                src="/website-images/contact_image.png"
                alt="Contact Geofroggy"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
