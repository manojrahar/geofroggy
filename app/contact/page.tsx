"use client";


import React, { useState } from "react";
import ExplorerRig from "@/components/ExplorerRig";
import { PaperPlane, Postage } from "./Postcard";
import styles from "./Contact.module.css";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  FolderOpen,
  Handshake,
  Mail,
  Plus,
} from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import { useSectionReveal } from "@/lib/useSectionReveal";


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
        className="block font-display text-[13.5px] font-semibold text-[#1F1F1F]"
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
        className="mt-1.5 w-full rounded-xl border-2 border-[#175883]/20 px-4 py-2.5 font-prose text-[14.5px] text-gray-900 bg-white outline-none transition-all placeholder:text-gray-400 focus:border-secondary focus:ring-4 focus:ring-secondary/15"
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
    tag: "Community Desk",
    title: "General Inquiries",
    detail: "hello@geofroggy.com",
    desc: "Questions about our global storytelling platform or contributor guidelines.",
    icon: "/website-images/Chat.png",
    href: "mailto:hello@geofroggy.com",
    sealBg: "#175883",
  },
  {
    tag: "Media Desk",
    title: "Press & Partnerships",
    detail: "press@geofroggy.com",
    desc: "Media interviews, cultural collaborations, and institutional partnerships.",
    icon: "/website-images/phone_icon.png",
    href: "mailto:press@geofroggy.com",
    sealBg: "#8AC63C",
  },
  {
    tag: "Editorial Desk",
    title: "Share Your Experience",
    detail: "Submit a Cultural Story",
    desc: "Ready to spotlight your hometown, festival, or local heritage?",
    icon: "/website-images/green_globe.png",
    href: "/submit-story",
    sealBg: "#175883",
  },
];

const helpfulDestinations = [
  {
    title: "Submit a Story",
    desc: "Send local traditions, travel reflections, festivals, or hometown history straight to our editors.",
    href: "/submit-story",
    cta: "Open story form",
    Icon: BookOpen,
  },
  {
    title: "Become an Ambassador",
    desc: "Represent your region, help verify local cultural context, and host community meetups.",
    href: "/become-ambassador",
    cta: "Apply to join",
    Icon: Compass,
  },
  {
    title: "Partner With Us",
    desc: "Collaborate on museum showcases, school programs, cultural events, or media interviews.",
    href: "/partner",
    cta: "Explore partnerships",
    Icon: Handshake,
  },
  {
    title: "Media & Press Kit",
    desc: "Download official Geofroggy logos, color specs, typography notes, and press materials.",
    href: "/media",
    cta: "View brand assets",
    Icon: FolderOpen,
  },
];

const contactFaqs = [
  {
    q: "How long does it take to hear back after sending a message?",
    a: "Our team reads every message and typically replies within 1 to 2 business days. For time-sensitive interview or press requests, email press@geofroggy.com directly.",
  },
  {
    q: "Where should I send story pitches, photos, or local heritage tips?",
    a: "Use our dedicated Submit a Story page (/submit-story) so our editorial desk gets your location tags, notes, and photos in the right queue right away.",
  },
  {
    q: "Can educators or schools reach out for classroom resources?",
    a: "Yes. Teachers use Geofroggy timelines and country stories with students. Mention your school and grade level in the form above, or write to support@geofroggy.com.",
  },
  {
    q: "Who do I contact for account help or to report a technical bug?",
    a: "You can include device details in the message box above, or write directly to support@geofroggy.com with screenshots so we can look into it.",
  },
];

function ContactEnvelopeCard({
  item,
  revealed,
  delayMs,
  selected,
  onSelect,
}: {
  item: (typeof contactChannels)[number];
  revealed: boolean;
  delayMs: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      className={`group ${styles.desk} relative h-full pt-8 select-none transition-all duration-700 ease-out ${
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      data-selected={selected}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <div className="relative h-full flex flex-col justify-end rounded-[20px]">
        <span className={styles.postman} aria-hidden="true"><ExplorerRig pose={6} /></span>
        {/* Open Envelope Top Triangular Back Flap */}
        <svg
          aria-hidden="true"
          viewBox="0 0 340 58"
          preserveAspectRatio="none"
          className={`${styles.flap} pointer-events-none absolute -top-6 inset-x-0 w-full h-[56px] z-0 transition-transform duration-300 group-hover:-translate-y-0.5`}
        >
          <path
            d="M 1.5 57 L 154 7 C 164 3.5 176 3.5 186 7 L 338.5 57 Z"
            fill="#DCEAF4"
            stroke="#175883"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Back Envelope Pocket Interior */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-5 bottom-0 z-0 rounded-[20px] bg-gradient-to-b from-[#D5E7F3] to-[#E6F1F8] border border-[#175883]/28 shadow-[0_14px_30px_-10px_rgba(23,88,131,0.2)]"
        />

        {/* Peeking Stationery Letter Sheet (Slides up gently on hover while staying readable) */}
        <div className={`${styles.letter} relative z-10 mx-3.5 mt-1 mb-2.5 flex-1 rounded-t-[16px] rounded-b-[12px] bg-white border border-[#175883]/22 shadow-[0_8px_20px_-6px_rgba(23,88,131,0.16)] px-5 pt-4 pb-[90px] flex flex-col items-center text-center transition-all duration-300 ease-out group-hover:shadow-[0_16px_28px_-8px_rgba(23,88,131,0.22)]`}>
          <span className={styles.dispatch} aria-hidden="true">Dispatch Ready</span>
          {/* Top Airmail Accent Ribbon inside Letter */}
          <div
            aria-hidden="true"
            className="w-16 h-1 rounded-full bg-gradient-to-r from-[#175883] via-[#8AC63C] to-[#175883] opacity-85 mb-3"
          />

          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-10 h-10 rounded-full bg-[#8AC63C]/20 border border-[#8AC63C]/35 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
              <Image src={item.icon} alt="" width={22} height={22} className="object-contain" />
            </div>
            <span className="font-display text-[11px] font-bold uppercase tracking-wider text-[#175883] bg-[#F2F8FC] border border-[#175883]/18 px-2.5 py-0.5 rounded-full">
              {item.tag}
            </span>
          </div>

          <h3 className="font-display font-semibold text-[18.5px] text-[#222222] group-hover:text-[#175883] transition-colors">
            {item.title}
          </h3>
          <a href={item.href} className="relative z-40 font-display font-semibold text-[14px] text-[#175883] mt-1 mb-2 inline-flex items-center gap-1 hover:underline">
            {item.detail}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed">
            {item.desc}
          </p>
        </div>

        {/* Front Folded Envelope V-Pocket + Centered Wax Seal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[78px] z-20 rounded-b-[20px] overflow-hidden"
        >
          <svg
            viewBox="0 0 340 80"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            {/* Left Fold Wing */}
            <polygon points="0,0 170,48 0,80" fill="#EDF5FA" />
            {/* Right Fold Wing */}
            <polygon points="340,0 170,48 340,80" fill="#E3EFF8" />
            {/* Bottom Envelope Fold */}
            <polygon points="0,80 170,42 340,80" fill="#F8FCFF" />
            {/* Fold Seams */}
            <path
              d="M 0 0 L 170 46 L 340 0 M 0 80 L 170 42 L 340 80"
              fill="none"
              stroke="#175883"
              strokeOpacity="0.26"
              strokeWidth="1.4"
            />
          </svg>
          {/* Outer Bottom Envelope Border */}
          <div className="absolute inset-0 rounded-b-[20px] border-x border-b border-[#175883]/28" />
        </div>

        {/* Centered Embossed Stamp Seal sitting on Envelope V-Point */}
        <div
          aria-hidden="true"
          className={`${styles.seal} pointer-events-none absolute left-1/2 bottom-[18px] -translate-x-1/2 z-30 w-9 h-9 rounded-full border-2 border-white shadow-[0_4px_12px_rgba(19,67,99,0.28)] flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110`}
          style={{ backgroundColor: item.sealBg }}
        >
          <Mail className="w-4 h-4" />
        </div>
        <button
          type="button"
          aria-label={`Message ${item.tag}`}
          aria-pressed={selected}
          className={styles.selectDesk}
          onClick={onSelect}
        />
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [desk, setDesk] = useState("");
  const [draft, setDraft] = useState("");
  const [dispatch, setDispatch] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [spreadHovered, setSpreadHovered] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const cardsSec = useSectionReveal(0.12);
  const formSec = useSectionReveal(0.12);
  const routesSec = useSectionReveal(0.12);
  const faqSec = useSectionReveal(0.12);

  const selected = contactChannels.find(channel => channel.tag === desk);
  const fields = [
    Boolean(formData.name.trim()),
    Boolean(formData.email.trim()),
    Boolean(formData.message.trim()),
  ];

  function selectDesk(tag: string) {
    setDesk(tag);
    setDraft("");
    const topic = document.getElementById("topic")!;
    topic.focus({ preventScroll: true });
    document.getElementById("message-journal")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  const updateField = (field: keyof typeof initialForm, val: string) => {
    setFormData(prev => ({ ...prev, [field]: val }));
    setDraft("");
    setError(null);
  };

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!fields.every(Boolean)) {
      setError("Please enter your name, email address, and message.");
      return;
    }
    const recipient = selected?.href.startsWith("mailto:") ? selected.href : contactChannels[0].href;
    const subject = selected ? `Message ${selected.tag}` : "Geofroggy inquiry";
    const body = [
      formData.message.trim(), "", formData.name.trim(), formData.email.trim(), formData.phone.trim(),
    ].join("\n");
    setDraft(`${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setDispatch(value => value + 1);
  }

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

      {/* 2. Quick Contact Channels — Postal Envelopes with Peeking Letters */}
      <section ref={cardsSec.ref} className="relative overflow-hidden bg-white pt-16 pb-14 sm:pt-20 sm:pb-16">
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
          <div className="relative text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-2 mb-1.5">
              <Image src="/website-images/globeicon.png" alt="" width={20} height={20} />
              <span className="font-display font-medium text-[20px] sm:text-[22px] text-secondary">
                Direct Mailboxes
              </span>
            </div>
            <h2 className="font-display text-[32px] sm:text-[36px] font-semibold leading-tight text-[#2B2B2B]">
              Pick the Right Desk
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-7 gap-y-28 items-stretch pt-16">
            {contactChannels.map((item, idx) => (
              <ContactEnvelopeCard
                key={item.title}
                item={item}
                selected={desk === item.tag}
                onSelect={() => selectDesk(item.tag)}
                revealed={cardsSec.revealed}
                delayMs={idx * 110}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Contact Form Spiral Journal Spread on Rectangle-19 backdrop */}
      <section id="message-journal" ref={formSec.ref} className="scroll-mt-16 relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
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
            onMouseEnter={() => setSpreadHovered(true)}
            onMouseLeave={() => setSpreadHovered(false)}
            className={`relative mx-auto max-w-[1140px] pt-4 transition-all duration-700 ease-out ${
              formSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Top Punch-Hole & Metallic Spiral Wire Binding Row (matches SpiralDiaryCard aesthetic) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-7 sm:inset-x-10 z-30 flex items-start justify-between"
            >
              {Array.from({ length: 16 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center transition-transform duration-300 ease-out ${
                    idx % 2 === 1 ? "hidden sm:flex" : "flex"
                  }`}
                  style={{
                    transitionDelay: `${idx * 22}ms`,
                    transform: spreadHovered ? "translateY(-4px)" : "translateY(0px)",
                  }}
                >
                  <div
                    className="flex gap-[2px] transition-transform duration-300 ease-out"
                    style={{
                      transitionDelay: `${idx * 22}ms`,
                      transform: spreadHovered ? "rotate(5deg) scaleY(1.06)" : "rotate(0deg) scaleY(1)",
                    }}
                  >
                    <span
                      className="w-[4px] h-[22px] rounded-full shadow-sm"
                      style={{
                        background: spreadHovered
                          ? "linear-gradient(180deg, #cbd5e1 0%, #475569 45%, #1e293b 85%, #94a3b8 100%)"
                          : "linear-gradient(180deg, #94a3b8 0%, #334155 48%, #0f172a 85%, #64748b 100%)",
                      }}
                    />
                    <span
                      className="w-[4px] h-[22px] rounded-full shadow-sm"
                      style={{
                        background: spreadHovered
                          ? "linear-gradient(180deg, #e2e8f0 0%, #64748b 45%, #334155 85%, #94a3b8 100%)"
                          : "linear-gradient(180deg, #cbd5e1 0%, #475569 48%, #1e293b 85%, #64748b 100%)",
                      }}
                    />
                  </div>
                  <span
                    className="-mt-[6px] w-3.5 h-3.5 rounded-full shadow-inner transition-all duration-300 ease-out"
                    style={{
                      transitionDelay: `${idx * 22}ms`,
                      backgroundColor: spreadHovered ? "#e6f5d0" : "#dce4d3",
                      borderWidth: "1px",
                      borderStyle: "solid",
                      borderColor: spreadHovered ? "#8ac63c" : "rgba(23, 88, 131, 0.4)",
                      transform: spreadHovered ? "scale(1.1)" : "scale(1)",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Dual-Page Journal Spread Container */}
            <div
              className={`${styles.spread} relative z-10 grid grid-cols-1 lg:grid-cols-2 rounded-[24px] bg-white overflow-hidden transition-all duration-300`}
              style={{
                borderWidth: "2px",
                borderStyle: "solid",
                borderColor: spreadHovered ? "#8ac63c" : "rgba(138, 198, 60, 0.78)",
                boxShadow: spreadHovered
                  ? "0 26px 56px -10px rgba(23, 88, 131, 0.24), 0 14px 28px -8px rgba(138, 198, 60, 0.28)"
                  : "0 18px 44px -10px rgba(23, 88, 131, 0.18)",
              }}
            >
              {/* Form Column */}
              <div className="bg-gradient-to-b from-white via-[#FCFDFB] to-[#F7FBF3] pt-11 pb-9 px-6 sm:px-10 lg:px-12">
                {/* Top Tear Divider */}
                <div
                  aria-hidden="true"
                  className="w-full border-b border-dashed mb-6 transition-colors duration-300"
                  style={{
                    borderColor: spreadHovered
                      ? "rgba(138, 198, 60, 0.5)"
                      : "rgba(23, 88, 131, 0.22)",
                  }}
                />

                <Postage fields={fields} />
                <div className="text-center mb-5">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <Image src="/website-images/globeicon.png" alt="" width={18} height={18} />
                    <span className="font-display text-[15px] font-medium text-secondary">
                      Write to Us
                    </span>
                  </div>
                  <h2 className="font-display text-[28px] sm:text-[31px] font-semibold leading-tight text-[#2B2B2B]">
                    Send Us a Message
                  </h2>
                  <div className="mt-2 flex justify-center">
                    <Image
                      src="/website-images/moreimages/Vector-4.png"
                      alt=""
                      width={176}
                      height={12}
                    />
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="topic" className="font-display text-[13.5px] font-semibold">Topic</label>
                    <select
                      id="topic"
                      value={desk}
                      onChange={event => {
                        setDesk(event.target.value);
                        setDraft("");
                      }}
                      className="mt-1.5 w-full rounded-xl border-2 border-[#175883]/20 px-4 py-2.5 bg-white text-sm text-primary">
                      <option value="">General inquiry</option>
                      {contactChannels.map(channel => (
                        <option key={channel.tag} value={channel.tag}>Message {channel.tag}</option>
                      ))}
                    </select>
                  </div>
                  <FormInput
                    label="Name"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(val) => updateField("name", val)}
                    required
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormInput
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(val) => updateField("email", val)}
                      required
                    />

                    <FormInput
                      label="Phone Number (Optional)"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 234-5678"
                      value={formData.phone}
                      onChange={(val) => updateField("phone", val)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-display text-[13.5px] font-semibold text-[#1F1F1F]"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      required
                      placeholder="Tell us what's on your mind..."
                      className="mt-1.5 w-full rounded-xl border-2 border-[#175883]/20 px-4 py-2.5 font-prose text-[14.5px] text-gray-900 bg-white outline-none transition-all placeholder:text-gray-400 focus:border-secondary focus:ring-4 focus:ring-secondary/15"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className={`btn-theme w-full sm:w-auto active:scale-95 cursor-pointer ${styles.submit}`}
                    >
                      Submit Message
                    </button>
                  </div>

                  {draft && (
                    <p role="status" className="font-prose text-[14px] text-[#365d17] bg-secondary/15 px-4 py-2.5 rounded-xl">
                      Your draft is ready. <a href={draft} className="font-semibold underline">Open your email app</a> to send it.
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
              <div className={`relative min-h-[340px] lg:min-h-full overflow-hidden ${styles.photo}`}>
                <Image
                  src="/website-images/contact_image.png"
                  alt="Contact Geofroggy"
                  fill
                  className="object-cover"
                />
                <span className={styles.messenger} aria-hidden="true">
                  <ExplorerRig pose={8} />
                </span>
                <span className={styles.postmark} data-postmark data-ready={Boolean(draft)}>Global Editorial Desk • Worldwide</span>
              </div>
              <PaperPlane dispatch={dispatch} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Quick Community Desks — Route Visitors to the Exact Workflow */}
      <section ref={routesSec.ref} className="bg-white py-16 sm:py-20">
        <div
          className={`mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 transition-all duration-700 ease-out ${
            routesSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-[30px] sm:text-[36px] font-semibold leading-tight text-[#2B2B2B]">
              Looking for a Specific Team?
            </h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/website-images/moreimages/Vector-4.png"
                alt=""
                width={196}
                height={12}
              />
            </div>
            <p className="font-prose text-[15.5px] text-[#4B4B4B] mt-3.5">
              Jump straight to the page built for your request — no need to wait in a general inbox.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {helpfulDestinations.map(({ title, desc, href, cta, Icon }) => (
              <Link
                key={title}
                href={href}
                className={`group ${styles.route} flex flex-col justify-between rounded-tl-[20px] rounded-br-[20px] rounded-tr-[8px] rounded-bl-[8px] border border-[#175883]/18 bg-[#F9FCFF] p-5 shadow-[0_8px_20px_-8px_rgba(23,88,131,0.14)] hover:-translate-y-1 hover:border-[#8AC63C] hover:bg-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary select-none`}
              >
                <span className={styles.fastTrack} aria-hidden="true">Fast Track →</span>
                <div>
                  <div className={`${styles.icon} w-10 h-10 rounded-xl bg-[#175883]/10 text-[#175883] group-hover:bg-[#175883] group-hover:text-white flex items-center justify-center transition-colors duration-300 mb-3.5`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-[17px] text-[#1F1F1F] mb-1.5">
                    {title}
                  </h3>
                  <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed">
                    {desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 font-display text-[13px] font-semibold text-[#175883] group-hover:text-[#5B8E14] transition-colors">
                  {cta}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Quick Contact FAQs Section */}
      <section ref={faqSec.ref} className="bg-[#F6FAF4] border-t border-[#175883]/12 py-16 sm:py-20">
        <div
          className={`mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 transition-all duration-700 ease-out ${
            faqSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 mb-2">
                <Image src="/website-images/globeicon.png" alt="" width={20} height={20} />
                <span className="font-display font-medium text-[20px] text-secondary">
                  Common Questions
                </span>
              </div>
              <h2 className="font-display text-[30px] sm:text-[36px] font-semibold leading-tight text-[#2B2B2B]">
                Before You Message Us
              </h2>
              <p className="font-prose text-[15.5px] text-[#4B4B4B] leading-relaxed mt-3">
                Quick answers about reply times, story submissions, classroom use, and technical support.
              </p>

              <div className={`relative mx-auto lg:mx-0 mt-6 w-full max-w-[320px] aspect-[4/2.6] ${styles.illustration}`}>
                <Image
                  src="/website-images/pana_faq.png"
                  alt="Frequently asked questions illustration"
                  fill
                  className="object-contain"
                />
                <span className={styles.curious} key={openFaqIdx} aria-hidden="true">
                  <ExplorerRig pose={8} />
                  <span /><span />
                </span>
              </div>

              <div className="mt-5">
                <Link
                  href="/faqs"
                  className="inline-flex items-center gap-1.5 font-display text-[14px] font-semibold text-[#175883] hover:text-[#5B8E14] underline underline-offset-4 transition-colors"
                >
                  Browse all FAQs
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {contactFaqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className={`${styles.question} rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "bg-white border-[#8AC63C] shadow-[0_12px_26px_-10px_rgba(23,88,131,0.18)]"
                        : "bg-white/90 border-[#175883]/18 hover:border-[#175883]/35"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setOpenFaqIdx(isOpen ? null : idx);
                      }}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-primary select-none cursor-pointer"
                    >
                      <span className="font-display font-semibold text-[15.5px] sm:text-[16.5px] text-[#1F1F1F]">
                        {faq.q}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#175883] text-white"
                            : "bg-[#175883]/10 text-[#175883]"
                        }`}
                      >
                        <Plus aria-hidden="true" className={styles.plus} />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-0.5 font-prose text-[14.5px] text-[#4B4B4B] leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
