"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import FooterHop from "./FooterHop";
import { Check, LoaderCircle } from "lucide-react";

// Social Icons matching the live site
function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const footerLinks = {
  explore: [
    { href: "/explore", label: "Explore" },
    { href: "https://learningportal.geofroggy.com/", label: "Learn", external: true },
  ],
  community: [
    { href: "/about", label: "About" },
    { href: "/community-guidelines", label: "Community Guidelines" },
    { href: "/faqs", label: "Help / FAQs" },
    { href: "/contact", label: "Contact" },
  ],
  collaborate: [
    { href: "/become-ambassador", label: "Ambassadors" },
    { href: "/partner", label: "Volunteer or Partner" },
    { href: "/donate", label: "Donate" },
  ],
  legal: [
    { href: "/terms", label: "Terms of Use" },
    { href: "/privacy", label: "Privacy Policy" },
  ],
};

const socialLinks = [
  { href: "https://facebook.com/geofroggy", icon: FacebookIcon, label: "Facebook" },
  { href: "https://linkedin.com/company/geofroggy", icon: LinkedInIcon, label: "LinkedIn" },
  { href: "https://instagram.com/geofroggy", icon: InstagramIcon, label: "Instagram" },
];

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (pathname === "/signup" || pathname === "/login") {
    return null;
  }

  const handleSubscribe = async () => {
    if (!email) return;
    setStatus("loading");
    setErrorMsg(null);
    try {
      await new Promise((r) => setTimeout(r, 600));
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setErrorMsg("Please try again.");
    }
  };

  return (
    <footer className="relative text-white overflow-hidden bg-primary">
      {/* Background artwork */}
      <div className="absolute inset-0 opacity-60 pointer-events-none">
        <Image
          src="/website-images/footer_background_art.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, #175883 0%, rgba(23, 88, 131, 0) 100%)",
        }}
      />

      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
          
          {/* Top row: Big Logo + Newsletter Postcard box */}
          <div className="grid justify-items-center items-center lg:grid-cols-[1fr_28%_1fr] gap-y-7 mb-10 lg:mb-14">
            <div className="lg:justify-self-start">
              <Image
                src="/website-images/footer-logo.png"
                alt="GeoFroggy — Got Culture"
                width={220}
                height={160}
                className="w-auto max-h-[140px] lg:max-h-[160px] object-contain"
                priority={false}
              />
            </div>
            <FooterHop />
            <div className="relative w-full max-w-[504px] aspect-[504/138] lg:justify-self-end">
              <Image
                src="/website-images/footer_newsletter_outline.png"
                alt=""
                fill
                className="object-contain"
              />
              <div className="relative h-full flex flex-col justify-center px-5 sm:px-12 lg:px-7 py-5 sm:py-6 lg:py-3">
                <h4 className="font-display font-semibold text-[18px] sm:text-[22px] text-white mb-2">
                  Newsletter:
                </h4>
                <div className="flex gap-2 min-w-0">
                  <input
                    type="email"
                    placeholder="Enter Email here"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "loading" || status === "success"}
                    onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                    className="flex-1 min-w-0 w-full h-10 px-3 sm:px-4 rounded-[6px] bg-white/95 text-[#383838] placeholder:text-[#9E9E9E] font-prose text-[14px] focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                  <button
                    onClick={handleSubscribe}
                    disabled={status === "loading" || status === "success" || !email}
                    className="btn-theme animate-btn-shake !py-2 !px-5 !text-[14px] h-10 disabled:opacity-50 shrink-0"
                  >
                    {status === "loading" ? (
                      <LoaderCircle className="w-4 h-4 animate-spin" />
                    ) : status === "success" ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      "Notify"
                    )}
                  </button>
                </div>
                {errorMsg && (
                  <p className="mt-2 text-[12px] text-red-100 bg-red-900/40 rounded px-2 py-1">
                    {errorMsg}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 5 Columns Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1fr_1fr_1fr] gap-8 lg:gap-10">
            {/* Col 1: Mission and Socials */}
            <div className="lg:col-span-1">
              <p className="font-prose italic font-bold text-[16px] text-white leading-[24px] mb-3">
                Explore global stories, join meaningful conversations, and be part of a worldwide community where every place has a voice.
              </p>
              <p className="font-prose text-[16px] text-white leading-[24px] mb-5">
                Let geography become your guide to understanding people, traditions, and perspectives.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white hover:bg-secondary-dark transition-colors"
                      aria-label={s.label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Col 2: Explore */}
            <div>
              <h4 className="font-display font-semibold text-[17px] text-white mb-4">
                Explore Geofroggy
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.explore.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      target={l.external ? "_blank" : undefined}
                      rel={l.external ? "noopener noreferrer" : undefined}
                      className="font-prose text-[14px] text-white/80 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Community */}
            <div>
              <h4 className="font-display font-semibold text-[17px] text-white mb-4">
                Community
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.community.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="font-prose text-[14px] text-white/80 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Collaborate */}
            <div>
              <h4 className="font-display font-semibold text-[17px] text-white mb-4">
                Collaborate
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.collaborate.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="font-prose text-[14px] text-white/80 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 5: Legal */}
            <div>
              <h4 className="font-display font-semibold text-[17px] text-white mb-4">
                Legal
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.legal.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="font-prose text-[14px] text-white/80 hover:text-white transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="bg-[#114263]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-[12.5px] md:text-[13px] text-white/95 font-prose">
            <p className="sm:text-left">© 2025 Geofroggy.</p>
            <p>Celebrating Cultures. Connecting People. One Story at a Time.</p>
            <p className="sm:text-right">All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
