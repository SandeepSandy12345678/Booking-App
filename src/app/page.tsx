"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { AuthModal } from "@/components/auth/AuthModal";

export default function LandingPage() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signup");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openAuth = (mode: "signin" | "signup") => {
    setAuthMode(mode);
    setAuthOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#18171D]">
      {/* Top Navbar — Landing Page Lo-Fi (Dummy) */}
      <header className="sticky top-0 z-30 border-b border-[#F4F4F5] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          {/* Grey Logo Rectangle */}
          <div className="flex items-center gap-3">
            <div
              aria-label="Creators.app logo placeholder"
              className="h-9 w-[112px] rounded-[6px] bg-[#E5E5E7]"
            />
          </div>

          {/* Center Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {["Nav 1", "Nav 2", "Nav 3", "Nav 4"].map((label) => (
              <a
                key={label}
                href="#preview"
                className="text-[14px] font-medium text-[#353241] transition-colors hover:text-[#18171D]"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Right Auth Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => openAuth("signin")}
              className="h-10 rounded-[8px] px-4 text-[14px] font-medium text-[#18171D] transition-colors hover:bg-[#F4F4F5]"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => openAuth("signup")}
              className="h-10 rounded-[8px] bg-[#18171D] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#2a2933]"
            >
              Join as a Creator
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E4E4E7] text-[#18171D] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E4E4E7] bg-white px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {["Nav 1", "Nav 2", "Nav 3", "Nav 4"].map((label) => (
                <a
                  key={label}
                  href="#preview"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-[14px] font-medium text-[#353241]"
                >
                  {label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-[#F4F4F5] pt-3">
                <button
                  type="button"
                  onClick={() => openAuth("signin")}
                  className="h-10 w-full rounded-[8px] border border-[#E4E4E7] text-[14px] font-medium text-[#18171D]"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => openAuth("signup")}
                  className="h-10 w-full rounded-[8px] bg-[#18171D] text-[14px] font-medium text-white"
                >
                  Join as a Creator
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-[1160px] px-5 pt-14 pb-24 sm:px-8 sm:pt-20">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[11px] font-semibold tracking-[0.1em] text-[#71717A] uppercase">
            PLACEHOLDER EYEBROW TEXT
          </p>
          <h1 className="mt-4 text-[34px] leading-[1.12] font-semibold tracking-[-0.025em] text-[#18171D] sm:text-[52px]">
            Lo-Fi Dummy Headline Goes Here
          </h1>
          <p className="mx-auto mt-5 max-w-[540px] text-[15px] leading-[1.6] text-[#6B7280] sm:text-[17px]">
            Placeholder supporting copy for the dummy landing page. This text
            stands in for real messaging until content is finalized.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openAuth("signup")}
              className="h-12 w-full rounded-[8px] bg-[#18171D] px-7 text-[15px] font-medium text-white transition-colors hover:bg-[#2a2933] sm:w-auto"
            >
              Get Started
            </button>
            <a
              href="#preview"
              className="inline-flex h-12 w-full items-center justify-center rounded-[8px] border border-[#E4E4E7] bg-white px-7 text-[15px] font-medium text-[#18171D] transition-colors hover:bg-[#F7F7F8] sm:w-auto"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Large Grey Image Placeholder */}
        <section
          id="preview"
          className="mt-14 flex min-h-[340px] w-full items-center justify-center rounded-[16px] bg-[#EBEBED] sm:mt-16 sm:min-h-[520px]"
        >
          <span className="text-[13px] font-medium tracking-[0.08em] text-[#71717A] uppercase">
            IMAGE PLACEHOLDER
          </span>
        </section>

        {/* Subtle Quick Jump Bar for Reviewers */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-[13px] text-[#71717A]">
          <button
            type="button"
            onClick={() => openAuth("signin")}
            className="underline decoration-dotted underline-offset-4 hover:text-[#18171D]"
          >
            Open Auth Flow (3a–3f)
          </button>
          <span>·</span>
          <Link
            href="/onboarding/website"
            className="underline decoration-dotted underline-offset-4 hover:text-[#18171D]"
          >
            Website Customizer (3g)
          </Link>
          <span>·</span>
          <Link
            href="/bookings"
            className="underline decoration-dotted underline-offset-4 hover:text-[#18171D]"
          >
            Bookings Dashboard (C0–C51)
          </Link>
        </div>
      </main>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
}
