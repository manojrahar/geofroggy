"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import AuthSplitShell from "@/components/AuthSplitShell";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 700));
      setError("Please verify your email address to log in.");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to log in.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitShell
      mode="login"
      illustration="/website-images/girl_by_window_login.png"
      illustrationAlt="Geofroggy — our window, your world"
      tagline="Join a global community that celebrates culture, connection, and the stories that bring us closer together."
    >
      <div className="text-center mb-6">
        <h1 className="font-display font-semibold text-[30px] sm:text-[34px] text-[#1F1F1F] leading-tight">
          Welcome Back
        </h1>
        <p className="font-prose text-[14.5px] text-[#5E5E5E] mt-1">
          Sign in to continue exploring and sharing stories.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 text-red-700 font-prose text-[13.5px] p-3 rounded-xl border border-red-200">
            {error}
          </div>
        )}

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

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#175883]/60 pointer-events-none" />
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            autoComplete="current-password"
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

        <button
          type="submit"
          disabled={loading}
          className="btn-theme animate-btn-shake w-full h-12 mt-2 disabled:opacity-60 disabled:cursor-not-allowed active:scale-95 cursor-pointer"
        >
          {loading ? "Signing in…" : "Log In"}
        </button>
      </form>

      <div className="flex items-center gap-4 my-6">
        <span className="h-px flex-1 bg-[#175883]/15" />
        <span className="font-display font-semibold text-[12.5px] uppercase tracking-wider text-[#6B7280]">
          Or continue with
        </span>
        <span className="h-px flex-1 bg-[#175883]/15" />
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <button
          type="button"
          aria-label="Continue with Google"
          onClick={() => {}}
          className="h-12 rounded-xl border-2 border-[#175883]/20 bg-white flex items-center justify-center gap-2.5 hover:border-[#8AC63C] hover:bg-[#F9FDF4] transition-all cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden={true}>
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span className="font-display text-[13.5px] font-semibold text-[#1F1F1F]">Google</span>
        </button>

        <button
          type="button"
          aria-label="Continue with Apple"
          onClick={() => {}}
          className="h-12 rounded-xl border-2 border-[#175883]/20 bg-white text-[#1F1F1F] flex items-center justify-center gap-2.5 hover:border-[#8AC63C] hover:bg-[#F9FDF4] transition-all cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden={true}>
            <path d="M17.05 20.28c-.98.95-2.05.86-3.08.41-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.41C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01M12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
          </svg>
          <span className="font-display text-[13.5px] font-semibold">Apple</span>
        </button>
      </div>

      <p className="font-prose text-[14px] text-center mt-6 text-[#5E5E5E]">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-[#175883] underline underline-offset-2 hover:text-[#5B8E14]"
        >
          Register now
        </Link>
      </p>
    </AuthSplitShell>
  );
}
