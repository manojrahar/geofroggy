"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import AuthSplitShell from "@/components/AuthSplitShell";
import { playSuccessChime, unlockAudio } from "@/lib/soundEffects";

function getStrengthScore(pw: string): number {
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/[0-9!@#$%^&*]/.test(pw)) score += 1;
  return score;
}

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const strength = useMemo(() => getStrengthScore(password), [password]);
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      await new Promise((r) => setTimeout(r, 700));
      unlockAudio();
      playSuccessChime();
      setSuccess(true);
    } catch {
      setError("Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitShell
      mode="signup"
      illustration="/website-images/girl_by_window_signup.png"
      illustrationAlt="Welcome to Geofroggy"
      tagline="Create your storyteller profile to explore countries, follow local voices, and share your corner of the world."
    >
      {success ? (
        <div className="text-center py-6">
          <div className="w-16 h-16 rounded-full bg-[#8AC63C]/20 text-[#5B8E14] flex items-center justify-center mx-auto mb-4 animate-bounce">
            <Check className="w-8 h-8 stroke-[2.5]" />
          </div>
          <h1 className="font-display font-semibold text-[30px] text-[#175883] mb-2">
            Check Your Email
          </h1>
          <p className="font-prose text-[15.5px] text-[#4B4B4B] mb-7 max-w-md mx-auto">
            We&apos;ve sent a confirmation link to{" "}
            <span className="font-semibold text-[#1F1F1F]">{email}</span>. Verify your address to begin sharing stories.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/login" className="btn-theme">
              Continue to Log In
            </Link>
            <Link href="/explore" className="btn-theme-blue">
              Explore Countries
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="text-center mb-6">
            <h1 className="font-display font-semibold text-[30px] sm:text-[34px] text-[#1F1F1F] leading-tight">
              Create Your Account
            </h1>
            <p className="font-prose text-[14.5px] text-[#5E5E5E] mt-1">
              Join our global storytelling community in less than a minute.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-700 font-prose text-[13.5px] p-3 rounded-xl border border-red-200">
                {error}
              </div>
            )}

            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#175883]/60 pointer-events-none" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                required
                autoComplete="name"
                className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[15px] text-[#1F1F1F] placeholder:text-[#9CA3AF] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#175883]/60 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                required
                autoComplete="email"
                className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[15px] text-[#1F1F1F] placeholder:text-[#9CA3AF] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
              />
            </div>

            <div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#175883]/60 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  autoComplete="new-password"
                  className="w-full h-12 pl-12 pr-12 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[15px] text-[#1F1F1F] placeholder:text-[#9CA3AF] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#175883] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {password.length > 0 && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4].map((seg) => (
                      <div
                        key={seg}
                        className="h-1.5 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor:
                            strength >= seg
                              ? strength >= 3
                                ? "#8AC63C"
                                : "#175883"
                              : "#E5E7EB",
                        }}
                      />
                    ))}
                  </div>
                  <span className="font-display text-[11.5px] font-semibold text-[#175883]">
                    {strengthLabels[strength]}
                  </span>
                </div>
              )}
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#175883]/60 pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                required
                autoComplete="new-password"
                className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[15px] text-[#1F1F1F] placeholder:text-[#9CA3AF] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-theme animate-btn-shake w-full h-12 mt-2 disabled:opacity-60 disabled:cursor-not-allowed active:scale-95 cursor-pointer"
            >
              {loading ? "Creating account…" : "Join Geofroggy"}
            </button>
          </form>

          <p className="font-prose text-[14px] text-center mt-6 text-[#5E5E5E]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#175883] underline underline-offset-2 hover:text-[#5B8E14]"
            >
              Log in here
            </Link>
          </p>
        </>
      )}
    </AuthSplitShell>
  );
}
