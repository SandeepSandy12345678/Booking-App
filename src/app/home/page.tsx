"use client";

import { ArrowRight, Bell, Calendar, PhoneCall, Sparkles } from "lucide-react";
import Link from "next/link";
import React from "react";
import { AppShell } from "@/components/layout/AppShell";
import { useAppState } from "@/context/AppStateContext";

export default function DashboardHomePage() {
  const { creator, requests, upcomingCalls, setGlobalNotification } =
    useAppState();

  return (
    <AppShell>
      <div className="mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#18171D]">
              Good afternoon, {creator.firstName || "Aanya"}
            </h1>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              Here&apos;s what&apos;s happening with your page today.
            </p>
          </div>
          <Link
            href="/bookings"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] bg-[#18171D] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#2a2933]"
          >
            <PhoneCall className="h-4 w-4" strokeWidth={1.75} />
            Open Bookings
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[14px] border border-[#E4E4E7] bg-white p-5">
            <p className="text-[12px] font-medium text-[#6B7280]">
              Needs your response
            </p>
            <p className="mt-2 text-[28px] font-semibold text-[#18171D]">
              {String(requests.length).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[12px] text-[#6B7280]">
              Pending 1:1 call requests
            </p>
          </div>
          <div className="rounded-[14px] border border-[#E4E4E7] bg-white p-5">
            <p className="text-[12px] font-medium text-[#6B7280]">
              Upcoming this week
            </p>
            <p className="mt-2 text-[28px] font-semibold text-[#18171D]">
              {String(upcomingCalls.length).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[12px] text-[#6B7280]">
              Next: Today, 4:00 PM
            </p>
          </div>
          <div className="rounded-[14px] border border-[#E4E4E7] bg-white p-5">
            <p className="text-[12px] font-medium text-[#6B7280]">
              Earned from calls · Oct
            </p>
            <p className="mt-2 text-[28px] font-semibold text-[#18171D]">
              ₹24,300
            </p>
            <p className="mt-1 text-[12px] text-[#2E9260]">
              +18% vs September
            </p>
          </div>
        </div>

        {/* Global Call Notification Demo Triggers (C51 & C51b) */}
        <section className="mt-7 rounded-[16px] border border-[#E4E4E7] bg-[#FAFAFB] p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#E4E4E7] bg-white">
              <Bell className="h-4 w-4 text-[#18171D]" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-[#18171D]">
                Global Call Notifications (C51 &amp; C51b)
              </h2>
              <p className="mt-1 text-[13px] text-[#6B7280]">
                Preview how live call reminders float over any dashboard page
                when a booked session is about to start or goes live.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setGlobalNotification("upcoming-10m")}
                  className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] font-medium text-[#18171D] transition-colors hover:bg-[#F4F4F5]"
                >
                  <Calendar className="h-4 w-4 text-[#6B7280]" />
                  Trigger C51 (10 min before)
                </button>
                <button
                  type="button"
                  onClick={() => setGlobalNotification("live-now")}
                  className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#D94848] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#c33c3c]"
                >
                  <Sparkles className="h-4 w-4" />
                  Trigger C51b (Call started)
                </button>
                <Link
                  href="/bookings"
                  className="inline-flex h-10 items-center gap-1.5 rounded-[10px] px-3 text-[13px] font-medium text-[#353241] hover:underline"
                >
                  Go to Bookings
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
