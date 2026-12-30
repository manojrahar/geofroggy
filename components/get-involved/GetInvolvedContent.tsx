"use client";


import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, Pin } from "lucide-react";
import ExplorerRig from "@/components/ExplorerRig";
import styles from "./GetInvolved.module.css";
import Image from "next/image";
import Link from "next/link";
import PageHeroBanner from "@/components/PageHeroBanner";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";
import SoftboardPin, { type PinColor } from "@/components/SoftboardPin";

const pathways: Array<{
  id: string;
  step: string;
  role: string;
  tip: string;
  pose: number;
  tag: string;
  heading: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  image: string;
  imageAlt: string;
  pinColor: PinColor;
  pinAngle: string;
  pinOffset: string;
  photoTilt: string;
  imageOrder: string;
  contentOrder: string;
}> = [
  {
    id: "share-story",
    step: "01",
    role: "Storyteller",
    tip: "Start with a memory",
    pose: 1,
    tag: "Submit Story",
    heading: "Share Your Story",
    description:
      "Your personal experience can become part of a growing global archive. Whether it's a childhood memory, a local tradition, or a powerful moment that shaped your identity — your story offers a window into your culture. Submitting is easy, meaningful, and can inspire readers across continents.",
    buttonText: "Start Writing",
    buttonHref: "/submit-story",
    image: "/website-images/involve_submit.png",
    imageAlt: "Person writing in a notebook outdoors",
    pinColor: "green",
    pinAngle: "rotate-2",
    pinOffset: "-top-2 left-[68%] -translate-x-1/2",
    photoTilt: "-rotate-1",
    imageOrder: "lg:order-2",
    contentOrder: "lg:order-1",
  },
  {
    id: "ambassador",
    step: "02",
    role: "Ambassador",
    tip: "Open worldwide",
    pose: 5,
    tag: "Become an Ambassador",
    heading: "Represent Your Region",
    description:
      "Geofroggy Ambassadors are cultural connectors who bring their communities into the global conversation. From organizing story circles to mentoring new voices, you'll help ensure your region is seen, respected, and celebrated. It's more than a title — it's a chance to lead with pride and purpose.",
    buttonText: "Join the Ambassador Network",
    buttonHref: "/become-ambassador",
    image: "/website-images/involve_ambassador_2.png",
    imageAlt: "Ambassadors joining hands over a world map",
    pinColor: "blue",
    pinAngle: "-rotate-2",
    pinOffset: "-top-2 left-[44%] -translate-x-1/2",
    photoTilt: "rotate-1",
    imageOrder: "lg:order-1",
    contentOrder: "lg:order-2",
  },
  {
    id: "collaborate",
    step: "03",
    role: "Partner",
    tip: "Share your skills",
    pose: 7,
    tag: "Volunteer or Partner",
    heading: "Collaborate With Us",
    description:
      "Bring your expertise to something meaningful. Volunteers and partners support everything from design and outreach to translation and cultural research. Whether you're an individual or an organization, there's a place for your passion at Geofroggy — and together we can create something lasting.",
    buttonText: "Volunteer or Partner",
    buttonHref: "/partner",
    image: "/website-images/involve_volunteer_2.png",
    imageAlt: "Volunteer smiling with notebook",
    pinColor: "amber",
    pinAngle: "rotate-2",
    pinOffset: "-top-2 left-[46%] -translate-x-1/2",
    photoTilt: "-rotate-1",
    imageOrder: "lg:order-2",
    contentOrder: "lg:order-1",
  },
  {
    id: "donate-mission",
    step: "04",
    role: "Supporter",
    tip: "Give once or monthly",
    pose: 6,
    tag: "Donate",
    heading: "Support Global Storytelling",
    description:
      "Your contribution empowers diverse voices, funds platform development, and expands our cultural reach. Donations help us translate stories, support underrepresented contributors, and grow a space where global understanding thrives. You're not just giving — you're building bridges between people and cultures.",
    buttonText: "Make a Gift",
    buttonHref: "/donate",
    image: "/website-images/involve_donate.png",
    imageAlt: "Hands holding a globe",
    pinColor: "red",
    pinAngle: "-rotate-2",
    pinOffset: "-top-2 left-[78%] -translate-x-1/2",
    photoTilt: "rotate-1",
    imageOrder: "lg:order-1",
    contentOrder: "lg:order-2",
  },
];

export default function GetInvolvedContent() {
  const board = useRef<HTMLDivElement>(null);
  const guide = useRef<HTMLSpanElement>(null);
  const previousStep = useRef(0);
  const [inView, setInView] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const [chosen, setChosen] = useState<number[]>([]);
  const [visited, setVisited] = useState<number[]>([]);
  const active = preview ?? inView;

  function previewRole(index: number) {
    setPreview(index);
  }

  function jumpTo(index: number) {
    const step = document.getElementById(pathways[index].id);
    if (!step) return;
    previewRole(index);
    setVisited(current => current.includes(index) ? current : [...current, index]);
    setInView(index);
    step.focus({ preventScroll: true });
    step.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    const rows = board.current!.querySelectorAll<HTMLElement>("[data-step]");
    const observer = new IntersectionObserver(entries => {
      const visible = entries.find(entry => entry.isIntersecting);
      if (visible) {
        const index = Number((visible.target as HTMLElement).dataset.step);
        setInView(index);
        setPreview(current => current === index ? null : current);
      }
    }, { rootMargin: "-35% 0px -45% 0px" });
    rows.forEach(row => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const previous = previousStep.current;
    previousStep.current = active;
    const frog = guide.current;
    if (!frog || previous === active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const oldNode = board.current?.querySelector<HTMLElement>(`[data-node="${previous}"]`);
    if (!oldNode) return;
    const distance = oldNode.getBoundingClientRect().top - frog.parentElement!.getBoundingClientRect().top;
    const nearby = Math.abs(distance) < window.innerHeight && window.innerWidth >= 1024;
    const flight = frog.animate(nearby ? [
      { transform: `translateY(${distance}px)` },
      { transform: `translate(24px, ${distance / 2 - 34}px) rotate(9deg)` },
      { transform: "translateY(-9px)" },
      { transform: "none" },
    ] : [
      { transform: "translateY(12px) scale(.85)", opacity: 0 },
      { transform: "translateY(-8px)", opacity: 1 },
      { transform: "none" },
    ], { duration: nearby ? 560 : 360, easing: "ease-out" });
    return () => flight.cancel();
  }, [active]);

  return (
    <div className="overflow-hidden min-h-screen bg-white">
      {/* 1. Hero Banner matching Geofroggy Community Header */}
      <PageHeroBanner
        image="/website-images/involved_hero_image.png"
        imageAlt="Get Involved with Geofroggy"
        badge="Get Involved with Geofroggy"
        title="Connect with Community"
      />

      {/* 2. Pinned & Spiral Timeline Pathways Board */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-10 bg-white">
        <div className="relative mx-auto max-w-3xl text-center mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Image src="/website-images/globeicon.png" alt="" width={22} height={22} />
            <span className="font-display font-medium text-[22px] sm:text-[24px] text-secondary">
              Ways to Contribute
            </span>
          </div>
          <h2 className="font-display font-semibold text-[32px] sm:text-[38px] lg:text-[42px] text-[#383838] leading-tight">
            Four Ways to Be Part of the Story
          </h2>
          <div className="mt-2 flex justify-center">
            <Image
              src="/website-images/moreimages/Vector-4.png"
              alt=""
              width={212}
              height={14}
            />
          </div>
          <p className="mt-4 font-prose text-[16px] leading-relaxed text-[#4B4B4B]">
            Whether you share a memory from home, connect contributors in your region, volunteer your skills, or help keep the archive free to read — every role shapes Geofroggy.
          </p>
        </div>

        <div ref={board} className="mx-auto max-w-6xl rounded-[28px] softboard-surface px-5 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16 relative">
          <fieldset className={styles.roles}>
            <legend className="font-display font-semibold text-primary text-xl">Choose Your Explorer Role</legend>
            <div className={styles.choices}>
              {pathways.map((step, index) => (
                <label key={step.id} className={styles.role} data-active={active === index}
                  onPointerEnter={() => previewRole(index)}
                  onPointerLeave={() => setPreview(null)}
                >
                  <input
                    type="checkbox"
                    checked={chosen.includes(index)}
                    aria-controls={step.id}
                    onFocus={() => previewRole(index)}
                    onBlur={() => setPreview(null)}
                    onChange={event => {
                      if (event.target.checked) {
                        setChosen(current => [...current, index]);
                        jumpTo(index);
                      } else {
                        setChosen(current => current.filter(value => value !== index));
                      }
                    }}
                  />
                  <Pin size={16} aria-hidden="true" />
                  {step.role}
                  {visited.includes(index) && <Check size={15} aria-hidden="true" />}
                </label>
              ))}
            </div>
            <div className={styles.tracker}>
              <progress value={visited.length} max={pathways.length} aria-label="Roles previewed" />
              <span>{visited.length} / {pathways.length} previewed</span>
              {visited.length > 0 && <span className={styles.stamp} key={visited.length}>Path Previewed</span>}
            </div>
          </fieldset>
          {/* Continuous Vertical Spiral Spine Connecting Steps 1 -> 4 (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute top-[320px] bottom-24 left-1/2 -translate-x-1/2 w-8 z-0 opacity-50"
          >
            <svg className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <pattern
                  id="get-involved-spiral-spine"
                  width="32"
                  height="36"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 16 0 C 27 5, 27 13, 16 18 C 5 23, 5 31, 16 36"
                    fill="none"
                    stroke="#175883"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="16" cy="18" r="2.2" fill="#8AC63C" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#get-involved-spiral-spine)" />
            </svg>
          </div>

          <div className="space-y-14 sm:space-y-16 lg:space-y-20 relative z-10">
            {pathways.map((sec, index) => (
              <div
                key={sec.id}
                id={sec.id}
                data-step={index}
                data-active={active === index}
                tabIndex={-1}
                onPointerEnter={() => previewRole(index)}
                onPointerLeave={() => setPreview(null)}
                onFocus={() => previewRole(index)}
                onBlur={() => setPreview(null)}
                className={`${styles.row} relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-24 scroll-mt-24`}
              >
                {/* The guide sits above the active step number. */}
                <div
                  aria-hidden="true"
                  data-node={index}
                  className={styles.node}
                >
                  {active === index && (
                    <span ref={guide} className={`playing ${styles.guide}`}>
                      <ExplorerRig pose={sec.pose} />
                    </span>
                  )}
                  <div className={styles.number}>
                    {sec.step}
                  </div>
                </div>

                {/* Spiral Diary Note Card Column */}
                <div className={`lg:col-span-6 ${sec.contentOrder}`}>
                  <SpiralDiaryCard
                    ringCount={10}
                    bodyClassName="pt-10 pb-8 px-6 sm:px-8"
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Image
                          src="/website-images/globeicon.png"
                          alt=""
                          width={22}
                          height={22}
                          className="shrink-0"
                        />
                        <span className="font-display text-[20px] sm:text-[22px] font-medium leading-tight text-secondary">
                          {sec.tag}
                        </span>
                      </div>
                    </div>

                    <h2 className="font-display text-[30px] sm:text-[34px] font-semibold leading-tight text-[#383838]">
                      {sec.heading}
                    </h2>

                    <div className="mt-2 mb-4">
                      <Image
                        src="/website-images/moreimages/Vector-4.png"
                        alt=""
                        width={212}
                        height={14}
                      />
                    </div>

                    <p className="font-prose text-[15.5px] leading-[26px] text-[#4B4B4B] mb-6">
                      {sec.description}
                    </p>

                    <Link
                      href={sec.buttonHref}
                      className="btn-theme active:scale-95"
                    >
                      {sec.buttonText}
                    </Link>
                  </SpiralDiaryCard>
                </div>

                {/* Pinned D-Curve Cutout Image Column */}
                <div className={`lg:col-span-6 ${sec.imageOrder}`}>
                  <div
                    className={`group ${styles.photo} relative mx-auto max-w-[460px] transition-transform duration-500 ease-out hover:rotate-0 hover:-translate-y-1 ${sec.photoTilt}`}
                  >
                    <div className="relative w-full">
                      <SoftboardPin
                        color={sec.pinColor}
                        angleClass={sec.pinAngle}
                        className={sec.pinOffset}
                      />
                      <Image
                        src={sec.image}
                        alt={sec.imageAlt}
                        width={1094}
                        height={594}
                        loading="eager"
                        className="block w-full h-auto drop-shadow-[0_18px_30px_rgba(23,56,28,0.22)]"
                      />
                      <span className={`font-script ${styles.tip}`}>{sec.tip}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Community Quote & Contact Note Below the Board */}
        <div className={`mx-auto max-w-3xl text-center mt-12 sm:mt-14 px-2 ${styles.closing}`}>
          <span className={styles.greeter} aria-hidden="true"><ExplorerRig pose={0} /></span>
          <p className="font-quote text-[19px] sm:text-[21px] font-semibold leading-relaxed text-[#175883]">
            “Culture endures when everyday people take a moment to share where they come from and welcome others to listen.”
          </p>
          <p className="mt-3 font-prose text-[14.5px] text-[#5E5E5E]">
            Have questions about contributing, hosting a story circle, or collaborating?{" "}
            <Link href="/contact" className="font-display font-semibold text-primary hover:text-[#5B8E14] underline underline-offset-4 transition-colors">
              Reach out to our team
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
