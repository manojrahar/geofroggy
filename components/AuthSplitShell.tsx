"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SpiralDiaryCard from "@/components/SpiralDiaryCard";

interface AuthSplitShellProps {
  mode: "login" | "signup";
  illustration: string;
  illustrationAlt: string;
  tagline: string;
  children: React.ReactNode;
}

/**
 * Shared split-screen GeoFroggy auth container linking Sign Up and Login
 * with a unified SpiralDiaryCard form, framed window artwork, and mode switcher.
 */
export default function AuthSplitShell({
  mode,
  illustration,
  illustrationAlt,
  tagline,
  children,
}: AuthSplitShellProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#F7FBF3] overflow-hidden flex items-center justify-center py-5 sm:py-8 px-4 sm:px-6 lg:px-8">
      {/* Subtle GeoFroggy pattern backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/website-images/Rectangle-19.png"
          alt=""
          fill
          priority
          className="object-cover opacity-80"
        />
      </div>
      <div className="hidden lg:block absolute -top-10 left-4 pointer-events-none opacity-65">
        <Image
          src="/website-images/abstractart2.png"
          alt=""
          width={150}
          height={152}
          className="rotate-[-8deg]"
        />
      </div>

      <div
        className={`relative z-10 w-full max-w-5xl motion-safe:transition-all duration-700 ease-out ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-[#175883]/20 px-3 sm:px-4 py-2 font-display text-[13.5px] font-semibold text-[#175883] shadow-2xs hover:border-[#8AC63C] hover:-translate-x-0.5 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <Link href="/" className="inline-flex items-center gap-2">
            <Image
              src="/website-images/main-logo.png"
              alt="Geofroggy"
              width={132}
              height={38}
              className="h-7 sm:h-9 w-auto object-contain"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Window Artwork & GeoFroggy Message */}
          <div className="lg:col-span-5 hidden lg:flex flex-col items-center text-center">
            <div className="relative w-full p-2">
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-tl-[34px] rounded-br-[34px] rounded-tr-[14px] rounded-bl-[14px] bg-[#8AC63C] rotate-[2.2deg] shadow-md"
              />
              <div className="relative aspect-[4/4.3] w-full rounded-tl-[30px] rounded-br-[30px] rounded-tr-[12px] rounded-bl-[12px] overflow-hidden border-2 border-white shadow-[0_24px_48px_-12px_rgba(23,88,131,0.28)] bg-white -rotate-[1.2deg] hover:rotate-0 transition-transform duration-500">
                <Image
                  src={illustration}
                  alt={illustrationAlt}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-6 px-2">
              <div className="inline-flex items-center gap-2 mb-1">
                <Image src="/website-images/globeicon.png" alt="" width={20} height={20} />
                <span className="font-display font-medium text-[18px] text-secondary">
                  Our Window, Your World
                </span>
              </div>
              <p className="font-prose text-[14.5px] text-[#4B4B4B] leading-relaxed max-w-sm">
                {tagline}
              </p>
            </div>
          </div>

          {/* Right: Spiral Notebook Card with Shared Sign Up / Log In Switcher */}
          <div className="lg:col-span-7">
            <SpiralDiaryCard
              ringCount={10}
              showTearLine={false}
              bodyClassName="pt-8 pb-6 px-4 sm:px-9"
            >
              {/* Mode Switcher */}
              <div className="flex justify-center mb-4">
                <div className="inline-flex rounded-full bg-[#EFF6E6] p-1 border border-[#8AC63C]/40">
                  <Link
                    href="/login"
                    className={`px-6 py-2 rounded-full font-display text-[13.5px] font-semibold transition-all ${
                      mode === "login"
                        ? "bg-[#175883] text-white shadow-sm"
                        : "text-[#175883] hover:text-[#0E3A59]"
                    }`}
                  >
                    Log In
                  </Link>
                  <Link
                    href="/signup"
                    className={`px-6 py-2 rounded-full font-display text-[13.5px] font-semibold transition-all ${
                      mode === "signup"
                        ? "bg-[#175883] text-white shadow-sm"
                        : "text-[#175883] hover:text-[#0E3A59]"
                    }`}
                  >
                    Sign Up
                  </Link>
                </div>
              </div>

              {children}
            </SpiralDiaryCard>
          </div>
        </div>
      </div>
    </section>
  );
}
