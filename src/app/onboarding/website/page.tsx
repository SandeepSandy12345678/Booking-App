"use client";

import {
  BadgeCheck,
  Bell,
  Calendar,
  Check,
  Link2,
  Lock,
  Sparkles,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { FONT_OPTIONS, THEME_COLOR_OPTIONS } from "@/data/mockData";

export default function WebsiteCustomizerPage() {
  const router = useRouter();
  const { creator, setCreator, setHasCompletedBookingsSetup } = useAppState();
  const [feedTab, setFeedTab] = useState<"All" | "Members Only" | "Public">(
    "All"
  );

  const selectedTheme =
    THEME_COLOR_OPTIONS.find((t) => t.id === creator.themeColor) ??
    THEME_COLOR_OPTIONS[0];
  const selectedFont =
    FONT_OPTIONS.find((f) => f.id === creator.font) ?? FONT_OPTIONS[0];

  const displayName =
    creator.firstName || creator.lastName
      ? `${creator.firstName} ${creator.lastName}`.trim()
      : "Maya Chen";

  const handleFinish = (skipToBookingsFirstTime = false) => {
    if (skipToBookingsFirstTime) {
      setHasCompletedBookingsSetup(false);
    } else {
      setHasCompletedBookingsSetup(true);
    }
    router.push("/bookings");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-[#18171D]">
      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Header */}
        <header className="mb-7">
          <h1 className="text-[26px] font-semibold tracking-[-0.02em] text-[#18171D] sm:text-[30px]">
            Here&apos;s your website
          </h1>
          <p className="mt-1 text-[14px] text-[#6B7280] sm:text-[15px]">
            Preview and customize the look — you can always change this later.
          </p>
        </header>

        {/* Main Split Layout: Live Preview (left) + Make it yours (right) */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_360px]">
          {/* Left: 1a — Creator Website Home (Desktop) inside Browser Chrome */}
          <div>
            <div className="overflow-hidden rounded-[16px] border border-[#E4E4E7] bg-white shadow-xs">
              {/* Browser Top Bar */}
              <div className="flex items-center gap-3 border-b border-[#E4E4E7] bg-[#F7F7F8] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E4E4E7]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E4E4E7]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E4E4E7]" />
                </div>
                <div className="mx-auto flex h-7 w-full max-w-[340px] items-center justify-center gap-1.5 rounded-[6px] border border-[#E4E4E7] bg-white px-3 text-[12px] font-medium text-[#6B7280]">
                  <Lock className="h-3 w-3 text-[#9CA3AF]" />
                  <span>creators.app/{creator.username || "aanya"}</span>
                </div>
                <div className="w-10" />
              </div>

              {/* Preview Inner Website */}
              <div
                style={{ fontFamily: selectedFont.cssVar }}
                className="bg-white"
              >
                {/* Preview Site Nav */}
                <div className="flex items-center justify-between border-b border-[#F4F4F5] px-5 py-3.5 sm:px-6">
                  <div className="flex items-center gap-6">
                    <span className="text-[14px] font-semibold text-[#18171D]">
                      Home
                    </span>
                    <span className="text-[14px] font-medium text-[#6B7280]">
                      Exclusive
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      className="h-8 rounded-[8px] px-3 text-[13px] font-medium text-[#353241] hover:bg-[#F4F4F5]"
                    >
                      Log In
                    </button>
                    <button
                      type="button"
                      style={{ backgroundColor: selectedTheme.hex }}
                      className="h-8 rounded-[8px] px-3.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
                    >
                      Join
                    </button>
                  </div>
                </div>

                {/* Preview 3-column Creator Home */}
                <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-[230px_1fr] xl:grid-cols-[225px_1fr_240px]">
                  {/* Creator Profile Sidebar Card */}
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-[14px] border border-[#E4E4E7] bg-white">
                      {/* Cover Art (Yoga/Wellness atmospheric gradient) */}
                      <div
                        className="relative h-24 w-full"
                        style={{
                          background: `linear-gradient(135deg, ${selectedTheme.hex}22, #18171D 90%)`,
                        }}
                      >
                        <div className="absolute inset-0 flex items-center justify-end pr-4 opacity-25">
                          <Sparkles className="h-12 w-12 text-white" />
                        </div>
                      </div>
                      <div className="px-4 pb-4">
                        <div className="-mt-7 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-[#18171D] text-[15px] font-semibold text-white">
                          {creator.avatarUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={creator.avatarUrl}
                              alt={displayName}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span>
                              {(creator.firstName?.[0] ?? "A") +
                                (creator.lastName?.[0] ?? "K")}
                            </span>
                          )}
                        </div>
                        <div className="mt-2.5 flex items-center gap-1.5">
                          <span className="text-[15px] font-semibold text-[#18171D]">
                            {displayName}
                          </span>
                          <BadgeCheck
                            className="h-4 w-4 shrink-0"
                            style={{ color: selectedTheme.hex }}
                          />
                        </div>
                        <p className="text-[12px] text-[#6B7280]">
                          @{creator.username || "aanya"}
                        </p>
                        <p className="mt-2.5 text-[12px] leading-[1.5] text-[#4B5563]">
                          {creator.bio}
                        </p>

                        <div className="mt-3.5 space-y-2">
                          <button
                            type="button"
                            style={{ backgroundColor: selectedTheme.hex }}
                            className="h-9 w-full rounded-[8px] text-[12px] font-medium text-white"
                          >
                            Send Enquiry
                          </button>
                          <button
                            type="button"
                            className="h-9 w-full rounded-[8px] border border-[#E4E4E7] bg-white text-[12px] font-medium text-[#18171D]"
                          >
                            Connect
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[14px] border border-[#E4E4E7] bg-white p-3.5">
                      <p className="text-[12px] font-semibold text-[#18171D]">
                        Highlights
                      </p>
                      <div className="mt-2.5 grid grid-cols-3 gap-2">
                        {["Morning", "Calls", "Retreat"].map((h) => (
                          <div
                            key={h}
                            className="flex flex-col items-center gap-1"
                          >
                            <div
                              className="h-10 w-10 rounded-full border-2 p-0.5"
                              style={{ borderColor: selectedTheme.hex }}
                            >
                              <div className="h-full w-full rounded-full bg-[#F4F4F5]" />
                            </div>
                            <span className="text-[10px] text-[#6B7280]">
                              {h}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center Feed */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {(["All", "Members Only", "Public"] as const).map(
                        (tab) => {
                          const active = feedTab === tab;
                          return (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setFeedTab(tab)}
                              className={`h-8 rounded-full px-3.5 text-[12px] font-medium transition-colors ${
                                active
                                  ? "bg-[#18171D] text-white"
                                  : "bg-[#F4F4F5] text-[#6B7280] hover:text-[#18171D]"
                              }`}
                            >
                              {tab}
                            </button>
                          );
                        }
                      )}
                    </div>

                    {/* Pinned Post with 1+3 Media Grid */}
                    <article className="rounded-[14px] border border-[#E4E4E7] bg-white p-4">
                      <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
                        <span className="rounded-full bg-[#F4F4F5] px-2 py-0.5 font-medium text-[#353241]">
                          Pinned
                        </span>
                        <span>Oct 2026</span>
                      </div>
                      <p className="mt-2.5 text-[13px] leading-[1.55] text-[#18171D]">
                        21-day slow morning &amp; breathwork reset is now open
                        for members — plus 1:1 call slots for October are live!
                      </p>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <div className="col-span-3 h-28 rounded-[10px] bg-gradient-to-br from-[#F4F4F5] to-[#E5E7EB]" />
                        <div className="h-14 rounded-[8px] bg-[#F4F4F5]" />
                        <div className="h-14 rounded-[8px] bg-[#EAEAEF]" />
                        <div className="h-14 rounded-[8px] bg-[#F4F4F5]" />
                      </div>
                    </article>

                    {/* 2d ago & 1w ago posts */}
                    <article className="rounded-[14px] border border-[#E4E4E7] bg-white p-4">
                      <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
                        <span className="font-medium text-[#18171D]">
                          {displayName}
                        </span>
                        <span>2d ago</span>
                      </div>
                      <p className="mt-2 text-[13px] leading-[1.55] text-[#353241]">
                        Recorded a guided 12-minute evening unwind audio for the
                        Inner Circle.
                      </p>
                    </article>

                    <article className="rounded-[14px] border border-[#E4E4E7] bg-white p-4">
                      <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
                        <span className="font-medium text-[#18171D]">
                          {displayName}
                        </span>
                        <span>1w ago</span>
                      </div>
                      <p className="mt-2 text-[13px] leading-[1.55] text-[#353241]">
                        Thank you to everyone who booked a 1:1 session this
                        week!
                      </p>
                    </article>
                  </div>

                  {/* Right Sidebar inside Preview */}
                  <div className="space-y-4 md:col-span-2 xl:col-span-1">
                    {/* Live Q&A Dark Gradient Card */}
                    <div
                      className="rounded-[14px] p-4 text-white"
                      style={{
                        background: `linear-gradient(155deg, #18171D 15%, ${selectedTheme.hex} 135%)`,
                      }}
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/80">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Upcoming Live</span>
                      </div>
                      <p className="mt-2 text-[14px] font-semibold leading-[1.35]">
                        Live Q&amp;A: Building a Slow Morning Routine
                      </p>
                      <button
                        type="button"
                        className="mt-3.5 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-[8px] bg-white text-[12px] font-medium text-[#18171D]"
                      >
                        <Bell className="h-3.5 w-3.5" />
                        Set Reminder
                      </button>
                    </div>

                    {/* Subscriptions Card */}
                    <div className="rounded-[14px] border border-[#E4E4E7] bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-[#18171D]">
                          Subscriptions
                        </span>
                        <span className="text-[11px] font-medium text-[#6B7280]">
                          View all
                        </span>
                      </div>

                      <div className="mt-3 space-y-2.5">
                        {[
                          { name: "Community", price: "₹199 / mo" },
                          { name: "Inner Circle", price: "₹599 / mo" },
                        ].map((tier) => (
                          <div
                            key={tier.name}
                            className="rounded-[10px] border border-[#E4E4E7] bg-[#FAFAFB] p-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[13px] font-semibold text-[#18171D]">
                                {tier.name}
                              </span>
                              <span className="text-[12px] font-medium text-[#6B7280]">
                                {tier.price}
                              </span>
                            </div>
                            <button
                              type="button"
                              style={{ backgroundColor: selectedTheme.hex }}
                              className="mt-2.5 h-8 w-full rounded-[8px] text-[12px] font-medium text-white"
                            >
                              Subscribe
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions (Bottom Left under preview) */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => handleFinish(false)}
                className="h-14 w-full rounded-[10px] bg-[#592EFF] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#4922e0] sm:w-[278px]"
              >
                Complete Building the Website
              </button>
              <button
                type="button"
                onClick={() => handleFinish(true)}
                className="h-14 w-full rounded-[10px] bg-[#F4F4F5] px-6 text-[14px] font-medium text-[#353241] transition-colors hover:bg-[#E5E7EB] sm:w-auto"
              >
                Skip to Dashboard
              </button>
            </div>
          </div>

          {/* Right: Make it yours Customizer Card */}
          <aside className="space-y-4">
            <div className="rounded-[16px] border border-[#E4E4E7] bg-white p-6">
              <h2 className="text-[18px] font-semibold text-[#18171D]">
                Make it yours
              </h2>
              <p className="mt-1 text-[13px] text-[#6B7280]">
                Pick a look for your site. You can change this anytime.
              </p>

              {/* Color Swatches */}
              <div className="mt-6">
                <p className="text-[13px] font-medium text-[#353241]">Color</p>
                <div className="mt-3 flex items-center gap-3.5">
                  {THEME_COLOR_OPTIONS.map((opt) => {
                    const active = creator.themeColor === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setCreator((prev) => ({
                            ...prev,
                            themeColor: opt.id,
                          }))
                        }
                        aria-label={`${opt.label} theme color`}
                        title={opt.label}
                        className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform ${
                          active
                            ? "ring-2 ring-[#18171D] ring-offset-2"
                            : "hover:scale-105"
                        }`}
                        style={{ backgroundColor: opt.hex }}
                      >
                        {active && (
                          <Check className="h-4 w-4 text-white" strokeWidth={2.5} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Font Picker */}
              <div className="mt-6">
                <p className="text-[13px] font-medium text-[#353241]">Font</p>
                <div className="mt-2.5 space-y-2">
                  {FONT_OPTIONS.map((opt) => {
                    const active = creator.font === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setCreator((prev) => ({ ...prev, font: opt.id }))
                        }
                        style={{ fontFamily: opt.cssVar }}
                        className={`flex h-11 w-full items-center justify-between rounded-[10px] border px-3.5 text-[14px] transition-colors ${
                          active
                            ? "border-[#18171D] bg-[#FAFAFB] font-semibold text-[#18171D]"
                            : "border-[#E4E4E7] bg-white font-medium text-[#353241] hover:bg-[#F7F7F8]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="text-[13px] text-[#71717A]">Aa</span>
                          <span>{opt.label}</span>
                        </span>
                        {active && (
                          <Check className="h-4 w-4 text-[#18171D]" strokeWidth={2} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3 Icon Rows Info Card */}
            <div className="rounded-[16px] border border-[#E4E4E7] bg-white p-5">
              <ul className="space-y-3.5 text-[13px] text-[#353241]">
                <li className="flex items-start gap-3">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#592EFF]"
                    strokeWidth={1.75}
                  />
                  <span>Post exclusive content for your subscribers</span>
                </li>
                <li className="flex items-start gap-3">
                  <Users
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#592EFF]"
                    strokeWidth={1.75}
                  />
                  <span>Sell memberships &amp; one-off unlocks</span>
                </li>
                <li className="flex items-start gap-3">
                  <Link2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#592EFF]"
                    strokeWidth={1.75}
                  />
                  <span>Replace every other bio link with this one</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
