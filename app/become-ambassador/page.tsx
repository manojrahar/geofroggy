"use client";


import React, { useState } from "react";
import Image from "next/image";
import ApplicationGuide from "./ApplicationGuide";
import styles from "./ApplicationGuide.module.css";
import { Check, ChevronLeft, ChevronRight, Star } from "lucide-react";
import PageHeroBanner from "@/components/PageHeroBanner";
import ParallaxAccent from "@/components/ParallaxAccent";
import InteractiveTiltCard from "@/components/InteractiveTiltCard";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";
import SoftboardPin from "@/components/SoftboardPin";
import { useSectionReveal } from "@/lib/useSectionReveal";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

const ambassadorPillars = [
  {
    icon: "/website-images/amabassador_do_icon1.png",
    title: "Represent Your Nation",
    desc: "Serve as a trusted regional voice bringing authentic local stories and everyday culture into view.",
  },
  {
    icon: "/website-images/amabassador_do_icon2.png",
    title: "Host Storytelling Circles",
    desc: "Organize local gatherings, mentor new writers, and document neighborhood oral histories.",
  },
  {
    icon: "/website-images/amabassador_do_icon3.png",
    title: "Grants & Mentorship",
    desc: "Access micro-grants for regional photo essays, editorial guidance, and creator workshops.",
  },
  {
    icon: "/website-images/amabassador_do_icon4.png",
    title: "Preserve Living Heritage",
    desc: "Help safeguard crafts, recipes, dialects, and festivals before they fade from memory.",
  },
];

const curiosityGallery = [
  {
    img: "/website-images/ambassador_curiosity1.png",
    caption: "Field Documentation",
    pin: "blue" as const,
    tilt: -1.6,
  },
  {
    img: "/website-images/ambassador_curiosity2.png",
    caption: "Community Workshops",
    pin: "green" as const,
    tilt: 1.3,
  },
  {
    img: "/website-images/ambassador_curiosity3.png",
    caption: "Regional Meetups",
    pin: "amber" as const,
    tilt: -1.1,
  },
  {
    img: "/website-images/ambassador_curiosity4.png",
    caption: "Cultural Archives",
    pin: "red" as const,
    tilt: 1.5,
  },
];

const testimonials = [
  {
    name: "Zanele Khoza",
    region: "South Africa",
    quote:
      "Being a Geofroggy Ambassador helped me share my country’s hidden craft traditions with a global audience who genuinely listen.",
    avatar: "/website-images/ambassador_testimonoal1.png",
  },
  {
    name: "Mateo Silva",
    region: "Colombia",
    quote:
      "Connecting coffee-growing families in the Andes with readers everywhere showed me how powerful personal storytelling can be.",
    avatar: "/website-images/ambassador_testimonoal2.png",
  },
  {
    name: "Amina Diallo",
    region: "Nigeria",
    quote:
      "Our Kano indigo dye series reached educators and cultural researchers around the world while celebrating local artisans cleanly.",
    avatar: "/website-images/ambassador_testimonoal3.png",
  },
];

export default function BecomeAmbassadorPage() {
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    email: "",
    optionalLinks: "",
    briefIntroduction: "",
    whyAmbassador: "",
    agreed: false,
  });
  const [activeStep, setActiveStep] = useState(0);
  const [validEmail, setValidEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const pillarsSec = useSectionReveal(0.12);
  const voicesSec = useSectionReveal(0.12);
  const formSec = useSectionReveal(0.12);

  const checks = [
    Boolean(formData.name.trim()),
    Boolean(formData.country.trim()),
    validEmail,
    Boolean(formData.briefIntroduction.trim()),
    Boolean(formData.whyAmbassador.trim()),
    formData.agreed,
  ];

  function updateDetails(field: "name" | "country" | "email", input: HTMLInputElement) {
    const next = { ...formData, [field]: input.value };
    const emailOK = field === "email" ? input.validity.valid : validEmail;
    setFormData(next);
    setValidEmail(emailOK);
    if (next.name.trim() && next.country.trim() && emailOK) setActiveStep(1);
    else setActiveStep(0);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checks.every(Boolean)) {
      unlockAudio();
      playSuccessChime();
      setSubmitted(true);
    }
  };

  const currentVoice = testimonials[activeTestimonial];

  return (
    <div className={`min-h-screen bg-white ${styles.trackerPage}`}>
      {/* 1. Hero Header */}
      <PageHeroBanner
        image="/website-images/ambassador_hero_bg.png"
        imageAlt="Geofroggy Ambassadors"
        badge="Ambassador Network"
        title="Represent Your Region on the Global Stage"
        description="Lead local storytelling circles, mentor emerging writers, and ensure your heritage is celebrated with pride."
      />

      {/* 2. Responsibilities, Benefits & Pinned Field Moments (White bg -> top-left frog accent) */}
      <section ref={pillarsSec.ref} className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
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
                Your Role & Benefits
              </span>
            </div>
            <h2 className="font-display font-semibold text-[34px] sm:text-[40px] text-[#383838] leading-tight">
              Why Join the Ambassador Community?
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ambassadorPillars.map((item, idx) => (
              <InteractiveTiltCard
                key={item.title}
                variant={idx % 2 === 0 ? "white" : "green-gradient"}
                revealed={pillarsSec.revealed}
                delayMs={idx * 90}
              >
                <div className="p-6 flex flex-col items-center text-center h-full">
                  <div className="w-16 h-16 rounded-2xl bg-[#8AC63C]/20 border border-[#8AC63C]/35 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={item.icon}
                      alt=""
                      width={34}
                      height={34}
                      className="object-contain"
                    />
                  </div>
                  <h3 className="font-display font-semibold text-[18px] text-[#1F1F1F] group-hover:text-[#175883] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="font-prose text-[13.5px] text-[#4B4B4B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </InteractiveTiltCard>
            ))}
          </div>

          {/* Pinned Polaroid Community Moments Board */}
          <div className="mt-14 rounded-3xl bg-[#E8F1DE] border-4 border-[#175883]/22 p-6 sm:p-8 shadow-[0_18px_42px_-14px_rgba(23,88,131,0.18)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {curiosityGallery.map((card, idx) => (
                <div
                  key={card.caption}
                  className={`group relative pt-3 transition-all duration-700 ease-out ${
                    pillarsSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                  style={{ transitionDelay: `${180 + idx * 90}ms` }}
                >
                  <div
                    className="relative rounded-2xl bg-white p-2.5 pb-4 border border-[#175883]/18 shadow-[0_12px_24px_-8px_rgba(23,88,131,0.22)] transition-all duration-300 group-hover:rotate-0 group-hover:-translate-y-1.5"
                    style={{ transform: `rotate(${card.tilt}deg)` }}
                  >
                    <SoftboardPin
                      color={card.pin}
                      className="-top-3 left-1/2 -translate-x-1/2 group-hover:-translate-y-0.5 transition-transform"
                    />
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mt-1">
                      <Image
                        src={card.img}
                        alt={card.caption}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="mt-3 text-center font-display font-semibold text-[14px] text-[#175883]">
                      {card.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Testimonials Carousel inside SpiralDiaryCard on Rectangle-19 backdrop */}
      <section ref={voicesSec.ref} className="relative py-16 sm:py-20 bg-white overflow-hidden">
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
            voicesSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-10">
            <span className="font-display font-medium text-[22px] text-secondary">
              Voices From the Field
            </span>
            <h2 className="font-display font-semibold text-[34px] sm:text-[40px] text-[#2B2B2B] leading-tight mt-1">
              What Our Ambassadors Say
            </h2>
          </div>

          <SpiralDiaryCard ringCount={12} showTearLine={false} bodyClassName="pt-10 pb-8 px-6 sm:px-12">
            <div className="relative text-center">
              <div className="flex justify-center mb-4">
                <Image
                  src="/website-images/testimonial_comment_icon.png"
                  alt=""
                  width={38}
                  height={38}
                  className="opacity-85"
                />
              </div>

              <div className="flex justify-center gap-1 mb-4 text-[#FFC107]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-current" />
                ))}
              </div>

              <blockquote className="font-quote text-[19px] sm:text-[22px] text-[#175883] leading-relaxed max-w-2xl mx-auto min-h-[84px]">
                “{currentVoice.quote}”
              </blockquote>

              <div className="mt-6 flex items-center justify-center gap-3.5">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#8AC63C] shadow-sm">
                  <Image
                    src={currentVoice.avatar}
                    alt={currentVoice.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <div className="font-display font-semibold text-[16px] text-[#1F1F1F]">
                    {currentVoice.name}
                  </div>
                  <div className="font-prose text-[13px] text-[#5B8E14] font-medium">
                    Ambassador • {currentVoice.region}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                  }
                  aria-label="Previous testimonial"
                  className="w-9 h-9 rounded-full border border-[#175883]/25 bg-white text-[#175883] hover:bg-[#175883] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4.5 h-4.5" />
                </button>

                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveTestimonial(i)}
                      aria-label={`Testimonial ${i + 1}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        activeTestimonial === i ? "bg-[#8AC63C] w-7" : "bg-[#175883]/25 w-2.5"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                  aria-label="Next testimonial"
                  className="w-9 h-9 rounded-full border border-[#175883]/25 bg-white text-[#175883] hover:bg-[#175883] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
          </SpiralDiaryCard>
        </div>
      </section>

      {/* 4. Spiral-Bound Ambassador Application Form */}
      <section ref={formSec.ref} className="py-16 sm:py-20 lg:py-24 bg-[#F6FAF4] border-t border-[#175883]/10">
        <div
          className={`max-w-3xl mx-auto px-6 sm:px-10 transition-all duration-700 ease-out ${
            formSec.revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="relative text-center mb-10">
            <h2 className="font-display font-semibold text-[30px] sm:text-[36px] text-[#175883]">
              Become a Geofroggy Ambassador
            </h2>
            <p className="font-prose text-[15.5px] text-[#4B4B4B] mt-2">
              Complete the application below and our regional team will follow up within 5 business days.
            </p>
          </div>

          <SpiralDiaryCard ringCount={12} bodyClassName="pt-10 pb-8 px-6 sm:px-10">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[#8AC63C]/20 text-[#5B8E14] flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <Check className="w-8 h-8 stroke-[2.5]" />
                </div>
                <h3 className="font-display text-[26px] font-semibold text-[#175883] mb-2">
                  Application ready
                </h3>
                <p className="font-prose text-[15.5px] text-[#4B4B4B] max-w-md mx-auto">
                  Open your email app to send your details to the GeoFroggy team.
                  <a className="block mt-4 text-primary font-semibold underline" href={`mailto:hello@geofroggy.com?subject=Ambassador%20application&body=${encodeURIComponent([formData.name, formData.country, formData.email, formData.optionalLinks, formData.briefIntroduction, formData.whyAmbassador].join("\n"))}`}>Open email draft</a>
                  <button type="button" className="mt-4 text-primary underline" onClick={() => setSubmitted(false)}>Edit details</button>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 [&_input]:scroll-mt-[265px] [&_textarea]:scroll-mt-[265px]">
                <ApplicationGuide checks={checks} active={activeStep} />

                <div>
                  <label htmlFor="name" className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    pattern=".*\S.*"
                    id="name"
                    onFocus={() => setActiveStep(0)}
                    value={formData.name}
                    onChange={event => updateDetails("name", event.target)}
                    placeholder="e.g. Amina Diallo"
                    className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="country" className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                      Country or Region *
                    </label>
                    <input
                      type="text"
                      required
                      pattern=".*\S.*"
                      id="country"
                      onFocus={() => setActiveStep(0)}
                      value={formData.country}
                      onChange={event => updateDetails("country", event.target)}
                      placeholder="e.g. Senegal"
                      className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      id="email"
                      onFocus={() => setActiveStep(0)}
                      value={formData.email}
                      onChange={event => updateDetails("email", event.target)}
                      placeholder="amina@example.com"
                      className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="optionalLinks" className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    Social Profile or Portfolio Links (Optional)
                  </label>
                  <input
                    type="text"
                    id="optionalLinks"
                    onFocus={() => setActiveStep(1)}
                    value={formData.optionalLinks}
                    onChange={(e) => setFormData({ ...formData, optionalLinks: e.target.value })}
                    placeholder="Instagram, LinkedIn, or writing sample"
                    className="w-full h-11 px-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="briefIntroduction" className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    Brief Introduction & Community Background *
                  </label>
                  <textarea
                    rows={3}
                    required
                    id="briefIntroduction"
                    onFocus={() => setActiveStep(1)}
                    value={formData.briefIntroduction}
                    onChange={event => {
                      setFormData({ ...formData, briefIntroduction: event.target.value });
                      setActiveStep(event.target.value.trim() ? 2 : 1);
                    }}
                    placeholder="Tell us about yourself and your connection to your local culture..."
                    className="w-full p-3.5 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="whyAmbassador" className="block font-display text-[13.5px] font-semibold text-[#1F1F1F] mb-1.5">
                    What Stories From Your Region Need to Be Heard? *
                  </label>
                  <textarea
                    rows={3}
                    required
                    id="whyAmbassador"
                    onFocus={() => setActiveStep(2)}
                    value={formData.whyAmbassador}
                    onChange={event => {
                      setFormData({ ...formData, whyAmbassador: event.target.value });
                      setActiveStep(event.target.value.trim() ? 3 : 2);
                    }}
                    placeholder="Traditions, voices, or local scenes you hope to spotlight..."
                    className="w-full p-3.5 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[14.5px] text-[#1F1F1F] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                  />
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    id="agreed"
                    onFocus={() => setActiveStep(3)}
                    checked={formData.agreed}
                    onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                    className="mt-1 w-4 h-4 accent-[#175883] rounded border-gray-300"
                  />
                  <span className="text-[13px] text-[#4B4B4B] font-prose">
                    I agree to uphold the Geofroggy Community Guidelines and represent local stories thoughtfully and respectfully.
                  </span>
                </label>

                <button
                  type="submit"
                  className="btn-theme w-full !py-3.5 active:scale-95 cursor-pointer"
                >
                  Submit Ambassador Application
                </button>
              </form>
            )}
          </SpiralDiaryCard>
        </div>
      </section>
    </div>
  );
}
