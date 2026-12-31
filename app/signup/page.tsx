"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import AuthSplitShell from "@/components/AuthSplitShell";
import AuthGuide from "@/components/AuthGuide";

function getStrengthScore(pw: string): number {
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/[0-9!@#$%^&*]/.test(pw)) score += 1;
  return score;
}

export default function SignUpPage() {
  const result = React.useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const strength = useMemo(() => getStrengthScore(password), [password]);
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];

  const steps = [
    { label: "Name", done: !!name.trim() },
    { label: "Email", done: /^[^\s@]+@[^\s@]+$/.test(email) },
    { label: "Password", done: !!password },
    { label: "Match", done: !!password && password === confirmPassword },
  ];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!steps.every(step => step.done)) return;
    setPassword("");
    setConfirmPassword("");
    setSuccess(true);
    requestAnimationFrame(() => result.current?.querySelector("h1")?.focus());
  }

  return (
    <AuthSplitShell
      mode="signup"
      illustration="/website-images/girl_by_window_signup.png"
      illustrationAlt="Welcome to Geofroggy"
      tagline="Create your storyteller profile to explore countries, follow local voices, and share your corner of the world."
    >
      {success ? (
        <div ref={result} className="py-6">
          <AuthGuide pose={6} title="Your checklist is complete" description="This preview cannot create an account or send a confirmation email yet." />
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
          <AuthGuide
            pose={steps.every(step => step.done) ? 4 : 1}
            title="Create your account"
            description="Sign-up preview. Try the checklist with sample details."
            steps={steps}
          />
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#175883]/60 pointer-events-none" />
              <input
                type="text"
                value={name}
                pattern=".*\S.*"
                onChange={(e) => setName(e.target.value)}
                aria-label="Full Name"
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
                aria-label="Email Address"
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
                  aria-label="Password"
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
                aria-invalid={!!confirmPassword && password !== confirmPassword}
                aria-describedby="password-match"
                aria-label="Confirm Password"
                placeholder="Confirm Password"
                required
                autoComplete="new-password"
                className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-[#175883]/20 bg-white font-prose text-[15px] text-[#1F1F1F] placeholder:text-[#9CA3AF] focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/15 transition-all"
              />
            </div>

            <p id="password-match" role="status" className="text-sm">
              {confirmPassword && (password === confirmPassword
                ? <span className="text-[#38631c]">Passwords match.</span>
                : <span className="text-red-700">Passwords do not match.</span>)}
            </p>
            <button
              type="submit"
              disabled={!!confirmPassword && password !== confirmPassword}
              className="btn-theme w-full h-12 mt-2 disabled:opacity-60 disabled:cursor-not-allowed active:scale-95 cursor-pointer"
            >
              Join Geofroggy
            </button>
          </form>

          <p className="font-prose text-[14px] text-center mt-4 text-[#5E5E5E]">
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
