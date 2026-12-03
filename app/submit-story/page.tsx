"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Image as ImageIcon, Loader2, Music, Video, X } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";
import PinnedPaperCard from "@/components/PinnedPaperCard";
import SoftboardPin from "@/components/SoftboardPin";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

const writingTips = [
  {
    tone: "butter" as const,
    pin: "amber" as const,
    tilt: -1.1,
    title: "Ground It in a Real Place",
    body: "Mention the town, neighborhood, season, or gathering where your memory unfolds so readers feel right there.",
  },
  {
    tone: "sage" as const,
    pin: "green" as const,
    tilt: 0.9,
    title: "Bring Sensory Details",
    body: "Describe scents from a family kitchen, drum rhythms at dusk, or handcrafted textiles in vivid everyday language.",
  },
  {
    tone: "cream" as const,
    pin: "blue" as const,
    tilt: -0.7,
    title: "Credit Local Voices",
    body: "Name artisans, elders, or festivals respectfully and only attach photos or audio you have permission to share.",
  },
];

export default function SubmitStoryPage() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    country: "",
    content: "",
  });
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const formSec = useSectionReveal(0.1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const countryParam = params.get("country");
    if (countryParam) {
      setFormData((prev) => ({ ...prev, country: countryParam }));
    }
  }, []);

  const addTagsFromString = (raw: string) => {
    const next = raw
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !tags.includes(s));
    if (next.length > 0) {
      setTags((prev) => [...prev, ...next].slice(0, 8));
    }
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (tagInput.trim()) {
        addTagsFromString(tagInput);
        setTagInput("");
      }
    }
  };

  const toggleMedia = (type: string) => {
    setSelectedMedia((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 750));
      unlockAudio();
      playSuccessChime();
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ title: "", category: "", country: "", content: "" });
        setTags([]);
        setTagInput("");
        setSelectedMedia([]);
      }, 5000);
    } catch {
      setErrorMsg("Unable to submit your story right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const charCount = formData.content.length;

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* 1. Hero Header */}
      <PageHeroBanner
        image="/website-images/slide1.jpg"
        imageAlt="Submit Your Story"
        badge="Share Your Voice"
        title="Submit Your Cultural Story"
        description="Share local traditions, personal perspectives, and memorable places with our worldwide community."
      />

      {/* 2. Spiral Submission Desk + Pinned Editorial Notes on Rectangle-19 */}
      <section ref={formSec.ref} className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/website-images/Rectangle-19.png"
            alt=""
            fill
            className="object-cover opacity-85"
          />
        </div>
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

        <div
          className={`relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 transition-all duration-700 ease-out ${
            formSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Main Spiral Journal Submission Form */}
            <div className="lg:col-span-8">
              <SpiralDiaryCard ringCount={14} bodyClassName="pt-10 pb-8 px-6 sm:px-10">
                {submitted ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full bg-[#8AC63C]/20 text-[#5B8E14] flex items-center justify-center mx-auto mb-4 animate-bounce">
                      <Check className="w-8 h-8 stroke-[2.5]" />
                    </div>
                    <h2 className="font-display text-[28px] font-semibold text-[#175883] mb-2">
                      Story Submitted
                    </h2>
                    <p className="font-prose text-[15.5px] text-[#4B4B4B] max-w-md mx-auto">
                      Thank you for sharing your perspective. Our editorial team will review your story shortly before publishing.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="mb-2">
                      <h2 className="font-display text-[26px] sm:text-[30px] font-semibold text-[#175883]">
                        Storyteller Submission Sheet
                      </h2>
                      <p className="font-prose text-[14.5px] text-[#5E5E5E] mt-1">
                        Fill out the fields below to send your story to our editors.
                      </p>
                    </div>

                    {errorMsg && (
                      <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 font-prose text-[14px] text-red-700">
                        {errorMsg}
                      </div>
                    )}

                    <div>
                      <label className="block text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5 font-display">
                        Story Title *
                      </label>
                      <input
                        type="text"
                        placeholder="Give your story a clear, memorable title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                        className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5 font-display">
                          Category *
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          required
                          className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                        >
                          <option value="">Select a category</option>
                          <option value="culture">Culture &amp; Traditions</option>
                          <option value="food">Food &amp; Cuisine</option>
                          <option value="travel">Travel &amp; Places</option>
                          <option value="history">History &amp; Heritage</option>
                          <option value="personal">Personal Stories</option>
                          <option value="festivals">Festivals &amp; Celebrations</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5 font-display">
                          Country or Region *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. India, Peru, American Samoa"
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          required
                          className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-[13.5px] font-semibold text-[#1F1F1F] font-display">
                          Your Story *
                        </label>
                        <span
                          className={`font-prose text-[12px] font-medium ${
                            charCount >= 200 ? "text-[#5B8E14]" : "text-[#6B7280]"
                          }`}
                        >
                          {charCount} / 200 characters recommended
                        </span>
                      </div>
                      <textarea
                        placeholder="Write your story here..."
                        rows={7}
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        required
                        className="w-full p-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[13.5px] font-semibold text-[#1F1F1F] mb-3 font-display">
                        Include Media Attachments (Optional)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                        {[
                          { type: "Photos", sub: "JPG, PNG up to 10MB", Icon: ImageIcon },
                          { type: "Video", sub: "MP4 up to 100MB", Icon: Video },
                          { type: "Audio", sub: "MP3 up to 50MB", Icon: Music },
                        ].map(({ type, sub, Icon }) => {
                          const active = selectedMedia.includes(type);
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => toggleMedia(type)}
                              className={`rounded-xl border-2 border-dashed p-4 text-center transition-all cursor-pointer group ${
                                active
                                  ? "border-[#8AC63C] bg-[#F4FAF0]"
                                  : "border-[#175883]/25 bg-white hover:border-[#8AC63C]"
                              }`}
                            >
                              <Icon
                                className={`w-7 h-7 mx-auto mb-1.5 transition-colors ${
                                  active
                                    ? "text-[#5B8E14]"
                                    : "text-[#175883]/60 group-hover:text-[#5B8E14]"
                                }`}
                              />
                              <div className="font-display text-[14px] font-semibold text-[#1F1F1F]">
                                {active ? `${type} Selected` : `Add ${type}`}
                              </div>
                              <div className="font-prose text-[11.5px] text-[#6B7280] mt-0.5">
                                {sub}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5 font-display">
                        Tags (press Enter or comma)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. craft, cuisine, harvest"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleTagKeyDown}
                        onBlur={() => {
                          if (tagInput.trim()) {
                            addTagsFromString(tagInput);
                            setTagInput("");
                          }
                        }}
                        className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                      />
                      {tags.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {tags.map((t) => (
                            <span
                              key={t}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF4E3] border border-[#8AC63C]/45 px-3 py-1 font-display text-[12px] font-semibold text-[#175883]"
                            >
                              {t}
                              <button
                                type="button"
                                onClick={() => setTags((prev) => prev.filter((item) => item !== t))}
                                aria-label={`Remove ${t}`}
                                className="hover:text-[#0E2F45] cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 rounded border-gray-300 accent-[#175883]"
                        required
                      />
                      <span className="text-[13.5px] text-[#4B4B4B] font-prose">
                        I confirm this submission is original and respects the{" "}
                        <Link
                          href="/community-guidelines"
                          className="text-[#175883] underline underline-offset-2 font-semibold hover:text-[#5B8E14]"
                        >
                          Community Guidelines
                        </Link>
                        .
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-theme animate-btn-shake w-full !py-3.5 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer active:scale-95"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Submitting Story...
                        </>
                      ) : (
                        "Submit Story"
                      )}
                    </button>
                  </form>
                )}
              </SpiralDiaryCard>
            </div>

            {/* Right: Pinned Storytelling Notes Column */}
            <div className="lg:col-span-4 space-y-6">
              {writingTips.map((tip, idx) => (
                <div
                  key={tip.title}
                  className={`relative pt-3 transition-all duration-700 ease-out ${
                    formSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${120 + idx * 110}ms` }}
                >
                  <PinnedPaperCard tone={tip.tone} restingTiltDeg={tip.tilt}>
                    <SoftboardPin
                      color={tip.pin}
                      className="-top-5"
                    />
                    <div className="p-5 pt-6">
                      <h3 className="font-display text-[17.5px] font-semibold text-[#175883] mb-1.5">
                        {tip.title}
                      </h3>
                      <p className="font-prose text-[13.5px] text-[#444444] leading-relaxed">
                        {tip.body}
                      </p>
                    </div>
                  </PinnedPaperCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
