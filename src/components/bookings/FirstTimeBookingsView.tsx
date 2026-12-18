"use client";

import { ArrowUpRight, Calendar, Heart, Sparkles, Video } from "lucide-react";
import Link from "next/link";
import React from "react";

interface FirstTimeBookingsViewProps {
  onSwitchToActive: () => void;
}

export function FirstTimeBookingsView({
  onSwitchToActive,
}: FirstTimeBookingsViewProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#18171D]">
            Bookings
          </h1>
          <p className="mt-1 text-[14px] text-[#6B7280]">
            Get booked for 1:1 calls by fans and brands.
          </p>
        </div>
        <button
          type="button"
          onClick={onSwitchToActive}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-[#E4E4E7] bg-white px-3.5 text-[12px] font-medium text-[#353241] transition-colors hover:bg-[#F7F7F8]"
        >
          Preview active calls (C1)
        </button>
      </div>

      {/* Dark Hero Banner */}
      <section className="relative overflow-hidden rounded-[20px] bg-[#0D0D10] p-6 text-white sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left Copy */}
          <div className="relative z-10">
            <p className="text-[11px] font-semibold tracking-[0.08em] text-[#A1A1AA] uppercase">
              BOOKINGS · 1:1 CALLS
            </p>
            <h2 className="mt-3 max-w-[480px] text-[28px] leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-[34px]">
              Get paid for your time, and let brands come to you
            </h2>
            <p className="mt-4 max-w-[470px] text-[14px] leading-[1.6] text-[#D4D4D8] sm:text-[15px]">
              Fans book paid video or voice calls with you. Brands book calls to
              talk collabs. You set the hours and prices — and approve every
              request.
            </p>

            <div className="mt-6">
              <Link
                href="/bookings/availability"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-[#18171D] transition-transform hover:scale-[1.01]"
              >
                <span>Set up bookings</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>

            <p className="mt-4 text-[12px] text-[#A1A1AA]">
              Takes about 3 minutes. Nothing goes live until you share your
              link.
            </p>
          </div>

          {/* Right Decorative Rings + Floating Call Card Preview */}
          <div className="relative flex min-h-[250px] items-center justify-center">
            {/* Concentric Rings */}
            <div className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-white/10" />
            <div className="pointer-events-none absolute h-[230px] w-[230px] rounded-full border border-white/15" />
            <div className="pointer-events-none absolute h-[150px] w-[150px] rounded-full border border-white/15" />

            <div className="relative z-10 w-full max-w-[300px] space-y-3">
              {/* Floating Collab Pill */}
              <div className="ml-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1C1B22]/95 px-3.5 py-2 text-[12px] font-medium text-white shadow-lg">
                <Heart className="h-3.5 w-3.5 fill-[#EF4444] text-[#EF4444]" />
                <span>Nike wants a collab call</span>
              </div>

              {/* Floating Call Request Preview */}
              <div className="rounded-[16px] border border-white/15 bg-white p-4 text-[#18171D] shadow-xl">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9E5FF] text-[13px] font-semibold text-[#353241]">
                      P
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-[#18171D]">
                        Priya Sharma
                      </p>
                      <p className="flex items-center gap-1 text-[11px] text-[#6B7280]">
                        <Video className="h-3 w-3" />
                        Video · 30 min
                      </p>
                    </div>
                  </div>
                  <span className="text-[13px] font-semibold text-[#18171D]">
                    ₹1,500
                  </span>
                </div>

                <p className="mt-2.5 text-[11px] text-[#6B7280]">
                  Thu 4:00 PM
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <span className="flex h-8 items-center justify-center rounded-[8px] border border-[#E4E4E7] text-[12px] font-medium text-[#353241]">
                    Decline
                  </span>
                  <span className="flex h-8 items-center justify-center rounded-[8px] bg-[#18171D] text-[12px] font-medium text-white">
                    Accept
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started Checklist Card */}
      <section className="rounded-[16px] border border-[#E4E4E7] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[#71717A] uppercase">
            GET STARTED · 2 STEPS
          </p>
          <span className="rounded-full bg-[#F4F4F5] px-2.5 py-0.5 text-[12px] font-medium text-[#6B7280]">
            0 of 2 done
          </span>
        </div>

        <div className="mt-4 divide-y divide-[#F4F4F5]">
          {/* Step 1 */}
          <div className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#18171D] text-[12px] font-semibold text-white">
                1
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-[#18171D]">
                  Set your hours &amp; prices
                </h3>
                <p className="mt-1 text-[13px] text-[#6B7280]">
                  Pick when people can book you and what each call costs — all
                  on one page.
                </p>
              </div>
            </div>
            <Link
              href="/bookings/availability"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[#18171D] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#2a2933]"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.75} />
              Set hours &amp; prices
            </Link>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col justify-between gap-4 pt-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E4E4E7] bg-[#F7F7F8] text-[12px] font-semibold text-[#6B7280]">
                2
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-[15px] font-semibold text-[#18171D]">
                    Let AI take brand calls
                  </h3>
                  <span className="rounded-full bg-[#F4F4F5] px-2 py-0.5 text-[11px] font-medium text-[#6B7280]">
                    Optional
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-[#6B7280]">
                  Your AI agent talks in your voice, finds out budget and
                  timeline, and sends you a summary.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#71717A]">
              <Sparkles className="h-3.5 w-3.5" />
              Configure anytime
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
