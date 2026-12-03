"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  Minus,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQCategory {
  id: string;
  title: string;
  Icon: LucideIcon;
  items: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    id: "general",
    title: "General Information",
    Icon: Compass,
    items: [
      {
        q: "What is Geofroggy?",
        a: "Geofroggy is a cultural media platform that brings geography to life through storytelling. Users explore the world through timelines, community stories, and local experiences rooted in real places.",
      },
      {
        q: "How do I get started?",
        a: "Create a free account, complete your profile, and start exploring. You can follow countries that interest you, join community discussions, and submit your own stories.",
      },
    ],
  },
  {
    id: "account",
    title: "Account Management",
    Icon: UserCheck,
    items: [
      {
        q: "How do I create an account?",
        a: "Click Sign Up at the top of any page, enter your name, email, and a password, then verify your email address to activate your account.",
      },
      {
        q: "How do I reset my password?",
        a: "On the login screen, select Forgot password and follow the instructions sent to your registered email address.",
      },
      {
        q: "How do I update my profile or email address?",
        a: "Open Settings → Account from your profile menu to update your display name, email, photo, and preferences.",
      },
      {
        q: "How do I delete my account?",
        a: "Go to Settings → Account and select Delete account. This action is permanent and removes your profile and personal data.",
      },
    ],
  },
  {
    id: "content",
    title: "Content Guidelines",
    Icon: FileText,
    items: [
      {
        q: "What kind of content can I post?",
        a: "You can share stories, photos, videos, and cultural notes about real places and lived traditions. All posts should follow our Community Guidelines.",
      },
      {
        q: "Are there restrictions on what I can post?",
        a: "Yes — hate speech, harassment, illegal material, plagiarism, and sharing another person’s private contact details without permission are not permitted.",
      },
      {
        q: "Can Geofroggy use my content?",
        a: "You retain ownership of everything you share. By submitting, you grant Geofroggy and GeoffMedia a non-exclusive license to display and feature it on the platform.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy & Security",
    Icon: ShieldCheck,
    items: [
      {
        q: "How is my personal information protected?",
        a: "We use industry-standard security controls to safeguard your account data, with strict confidentiality across authorized personnel.",
      },
      {
        q: "Can I control who sees my content?",
        a: "Yes — most posts let you choose whether to share publicly, with friends, or privately. Defaults can be updated anytime in Settings.",
      },
      {
        q: "Is Geofroggy COPPA/GDPR compliant?",
        a: "We follow applicable data-protection requirements including COPPA and GDPR. Review our Privacy Policy for the full breakdown.",
      },
    ],
  },
  {
    id: "support",
    title: "Technical Support",
    Icon: Settings,
    items: [
      {
        q: "What should I do if I encounter a technical issue?",
        a: "First, refresh the page or clear your browser cache. If the issue persists, email support@geofroggy.com with steps and screenshots.",
      },
      {
        q: "How can I report a bug?",
        a: "Use the Report a bug option inside your account menu or email support@geofroggy.com with your device and browser details.",
      },
    ],
  },
  {
    id: "billing",
    title: "Billing & Payments",
    Icon: CreditCard,
    items: [
      {
        q: "Is Geofroggy free to use?",
        a: "Yes — Geofroggy is free to join and read. Certain specialized educational or institutional tools may offer optional paid plans.",
      },
      {
        q: "How do I manage or cancel a subscription?",
        a: "Open Settings → Billing to check your current plan, update a payment method, or cancel at any time.",
      },
    ],
  },
  {
    id: "community",
    title: "Community & Contributions",
    Icon: Globe,
    items: [
      {
        q: "How do I submit a story or local cultural feature?",
        a: "Use Submit a Story in our navigation or footer, or open any destination under Explore to contribute from there.",
      },
      {
        q: "What are timelines?",
        a: "Timelines organize milestones, festivals, or events tied to a place in chronological order so readers see how traditions evolved.",
      },
    ],
  },
  {
    id: "educators",
    title: "Ambassadors & Educators",
    Icon: GraduationCap,
    items: [
      {
        q: "How do I become a Geofroggy Ambassador?",
        a: "Visit our Become an Ambassador page, share your region and storytelling focus, and our team will follow up within 5 business days.",
      },
      {
        q: "Can educators use Geofroggy in the classroom?",
        a: "Yes — teachers use country stories and cultural timelines with students. Reach out to support@geofroggy.com for classroom inquiries.",
      },
    ],
  },
];

export default function FAQsPage() {
  const [openId, setOpenId] = useState<string | null>("general-0");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqCategories
      .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            !q ||
            item.q.toLowerCase().includes(q) ||
            item.a.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* 1. Hero Header */}
      <PageHeroBanner
        image="/website-images/slide1.jpg"
        imageAlt="Geofroggy FAQs"
        badge="Help Center"
        title="Frequently Asked Questions"
        description="Answers on using Geofroggy, submitting cultural stories, privacy, and getting involved."
      />

      {/* 2. Filter Bar + Two-Column FAQ Body */}
      <section className="relative overflow-hidden bg-white py-16 lg:py-20">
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

        <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
          {/* Search + Category Filter Strip */}
          <div className="mb-10 rounded-3xl bg-[#F8FBFF] border border-[#175883]/18 p-5 sm:p-6 shadow-[0_10px_28px_-10px_rgba(23,88,131,0.12)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display text-[22px] sm:text-[26px] font-semibold text-[#175883]">
                  Search or Filter by Topic
                </h2>
                <p className="font-prose text-[14px] text-[#4B4B4B]">
                  Need direct help? Email{" "}
                  <a
                    href="mailto:support@geofroggy.com"
                    className="font-semibold text-[#175883] underline underline-offset-2 hover:text-[#5B8E14]"
                  >
                    support@geofroggy.com
                  </a>
                </p>
              </div>

              <div className="relative w-full md:w-[340px]">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#175883]" />
                <input
                  id="faq-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions or keywords..."
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border-2 border-[#175883]/20 font-prose text-[14.5px] text-[#1F1F1F] placeholder:text-[#6B7280] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-3.5 py-1.5 rounded-full font-display text-[12.5px] font-semibold transition-all cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-[#175883] text-white shadow-sm"
                    : "bg-white text-[#175883] border border-[#175883]/20 hover:border-[#8AC63C]"
                }`}
              >
                All Topics
              </button>
              {faqCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full font-display text-[12.5px] font-semibold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#8AC63C] text-[#0E2F45] font-bold shadow-sm"
                      : "bg-white text-[#175883] border border-[#175883]/20 hover:border-[#8AC63C]"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left Accordion Column */}
            <div className="lg:col-span-7 space-y-8">
              {filteredCategories.length === 0 ? (
                <div className="rounded-3xl bg-[#F8FBFF] border border-[#175883]/18 p-8 text-center">
                  <p className="font-prose text-[15px] text-[#4B4B4B]">
                    No FAQ entries matched your search.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("all");
                    }}
                    className="btn-theme mt-4 cursor-pointer"
                  >
                    Show All FAQs
                  </button>
                </div>
              ) : (
                filteredCategories.map((category) => {
                  const Icon = category.Icon;
                  return (
                    <div key={category.id}>
                      <div className="flex items-center gap-2.5 mb-3.5">
                        <span className="w-8 h-8 rounded-lg bg-[#8AC63C]/20 text-[#175883] flex items-center justify-center">
                          <Icon className="w-4.5 h-4.5" />
                        </span>
                        <h3 className="font-display text-[20px] font-semibold text-[#1F1F1F]">
                          {category.title}
                        </h3>
                      </div>

                      <div className="space-y-3">
                        {category.items.map((item, itemIndex) => {
                          const id = `${category.id}-${itemIndex}`;
                          const isOpen = openId === id;
                          return (
                            <div
                              key={id}
                              className={`rounded-2xl border transition-all duration-300 ${
                                isOpen
                                  ? "bg-[#175883] border-[#175883] shadow-[0_12px_28px_-10px_rgba(23,88,131,0.35)]"
                                  : "bg-[#F8FBFF] border-[#175883]/18 hover:border-[#8AC63C]"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => setOpenId((prev) => (prev === id ? null : id))}
                                aria-expanded={isOpen}
                                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                              >
                                <span
                                  className={`font-display text-[15.5px] font-semibold ${
                                    isOpen ? "text-white" : "text-[#1F1F1F]"
                                  }`}
                                >
                                  {item.q}
                                </span>
                                <span
                                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                                    isOpen
                                      ? "bg-white/20 text-white rotate-180"
                                      : "bg-white text-[#175883] border border-[#175883]/15"
                                  }`}
                                >
                                  {isOpen ? (
                                    <Minus className="h-4 w-4" />
                                  ) : (
                                    <Plus className="h-4 w-4" />
                                  )}
                                </span>
                              </button>

                              <div
                                className={`grid transition-all duration-300 ease-out ${
                                  isOpen
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <p className="px-5 pb-4 font-prose text-[14.5px] leading-relaxed text-white/90">
                                    {item.a}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right Sticky Helpful Sidebar (stays anchored smoothly beside long FAQ lists) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <SpiralDiaryCard ringCount={10} showTearLine={false} bodyClassName="pt-8 pb-6 px-6">
                <div className="relative aspect-[4/2.8] w-full mb-4">
                  <Image
                    src="/website-images/pana_faq.png"
                    alt="Frequently asked questions illustration"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <h4 className="font-display font-semibold text-[20px] text-[#175883] text-center">
                  Still Have Questions?
                </h4>
                <p className="font-prose text-[14px] text-[#4B4B4B] text-center mt-1.5 mb-5 leading-relaxed">
                  Reach out anytime and our team will help point you in the right direction.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="mailto:support@geofroggy.com"
                    className="btn-theme animate-btn-shake flex-1 justify-center inline-flex items-center gap-2 whitespace-nowrap !px-4 !py-2.5 !text-[14px]"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    Email Us
                  </a>
                  <Link
                    href="/contact"
                    className="btn-theme-blue flex-1 justify-center inline-flex items-center gap-2 whitespace-nowrap !px-4 !py-2.5 !text-[14px]"
                  >
                    Contact Form
                  </Link>
                </div>
              </SpiralDiaryCard>

              <div className="rounded-2xl bg-[#F6FAF4] border border-[#8AC63C]/45 p-5 space-y-3">
                <div className="font-display font-semibold text-[15px] text-[#175883]">
                  Quick Links
                </div>
                <div className="space-y-2 text-[14px] font-prose">
                  <Link
                    href="/submit-story"
                    className="flex items-center justify-between text-[#383838] hover:text-[#175883] py-1"
                  >
                    <span>Submit a Cultural Story</span>
                    <ArrowRight className="w-4 h-4 text-[#5B8E14]" />
                  </Link>
                  <Link
                    href="/community-guidelines"
                    className="flex items-center justify-between text-[#383838] hover:text-[#175883] py-1 border-t border-[#175883]/10 pt-2"
                  >
                    <span>Read Community Guidelines</span>
                    <ArrowRight className="w-4 h-4 text-[#5B8E14]" />
                  </Link>
                  <Link
                    href="/become-ambassador"
                    className="flex items-center justify-between text-[#383838] hover:text-[#175883] py-1 border-t border-[#175883]/10 pt-2"
                  >
                    <span>Ambassador Network Program</span>
                    <ArrowRight className="w-4 h-4 text-[#5B8E14]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
