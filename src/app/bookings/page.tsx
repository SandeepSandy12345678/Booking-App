"use client";

import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Info,
  MoreHorizontal,
  Phone,
  RotateCcw,
  Sparkles,
  Video,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { CallLobbyModal } from "@/components/bookings/CallLobbyModal";
import { CancelAllModal } from "@/components/bookings/CancelAllModal";
import { DeclineRequestModal } from "@/components/bookings/DeclineRequestModal";
import { FirstTimeBookingsView } from "@/components/bookings/FirstTimeBookingsView";
import { RequestDetailsDrawer } from "@/components/bookings/RequestDetailsDrawer";
import { AppShell } from "@/components/layout/AppShell";
import { useAppState } from "@/context/AppStateContext";
import type { CallerSegment, CallRequest, UpcomingCall } from "@/types";

const KPI_CARDS = [
  { label: "Total live streams", value: "1,000", delta: "+12 from last week" },
  { label: "Total video calls", value: "1,000", delta: "+12 from last week" },
  { label: "Total audio calls", value: "1,000", delta: "+12 from last week" },
  { label: "Total bookings", value: "1,000", delta: "+12 from last week" },
];

export default function BookingsPage() {
  const {
    hasCompletedBookingsSetup,
    setHasCompletedBookingsSetup,
    requests,
    acceptRequest,
    declineRequest,
    undoLastDecline,
    lastDeclined,
    dismissDeclineToast,
    upcomingCalls,
    setUpcomingCallState,
    cancelUpcomingCall,
    cancelAllUpcomingCalls,
    restoreDemoData,
    setGlobalNotification,
  } = useAppState();

  const [segment, setSegment] = useState<CallerSegment>("fans");
  const [selectedRequest, setSelectedRequest] = useState<CallRequest | null>(
    null
  );
  const [declineTarget, setDeclineTarget] = useState<CallRequest | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [cancelAllOpen, setCancelAllOpen] = useState(false);
  const [lobbyCall, setLobbyCall] = useState<UpcomingCall | null>(null);
  const [showPastCalls, setShowPastCalls] = useState(false);
  const [showAiSummary, setShowAiSummary] = useState(false);

  const visibleRequests = requests.filter((req) => req.segment === segment);
  const fanRequestsCount = requests.filter((r) => r.segment === "fans").length;
  const brandRequestsCount = requests.filter((r) => r.segment === "brands").length;
  const nextCall = upcomingCalls[0] ?? null;

  const handleAccept = (req: CallRequest) => {
    acceptRequest(req.id);
    setSelectedRequest(null);
  };

  const handleConfirmDecline = (req: CallRequest) => {
    declineRequest(req.id);
    setDeclineTarget(null);
    setSelectedRequest(null);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-8 sm:py-8">
        {!hasCompletedBookingsSetup ? (
          <FirstTimeBookingsView
            onSwitchToActive={() => setHasCompletedBookingsSetup(true)}
          />
        ) : (
          <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#18171D]">
                  Bookings
                </h1>
                <p className="mt-1 text-[14px] text-[#6B7280]">
                  Manage 1:1 call requests from fans and brands, and your
                  upcoming calls.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setHasCompletedBookingsSetup(false)}
                  className="inline-flex h-10 items-center rounded-[10px] border border-[#E4E4E7] bg-white px-3.5 text-[12px] font-medium text-[#6B7280] transition-colors hover:bg-[#F7F7F8] hover:text-[#18171D]"
                >
                  First-time intro (C0)
                </button>
                <Link
                  href="/bookings/availability"
                  className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] font-medium text-[#18171D] transition-colors hover:bg-[#F7F7F8]"
                >
                  <Calendar className="h-4 w-4 text-[#353241]" strokeWidth={1.75} />
                  <span>Manage availability &amp; Pricing</span>
                </Link>
              </div>
            </div>

            {/* 4 KPI Stat Cards */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
              {KPI_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="rounded-[14px] border border-[#E4E4E7] bg-white p-4"
                >
                  <p className="text-[12px] font-medium text-[#6B7280]">
                    {card.label}
                  </p>
                  <div className="mt-2.5 rounded-[10px] bg-[#F7F7F8] px-3 py-2.5">
                    <p className="text-[22px] font-semibold tracking-[-0.02em] text-[#18171D]">
                      {card.value}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-[#2E9260]">
                      <ArrowUpRight className="h-3 w-3" />
                      {card.delta}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Segment Toggle (Brands | Fans) + Past calls link */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-[10px] border border-[#E4E4E7] bg-[#F7F7F8] p-1">
                {(["brands", "fans"] as const).map((tab) => {
                  const active = segment === tab;
                  const label = tab === "brands" ? "Brands" : "Fans";
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setSegment(tab)}
                      className={`h-8 rounded-[8px] px-4 text-[13px] font-medium transition-colors ${
                        active
                          ? "bg-white text-[#18171D] shadow-2xs"
                          : "text-[#6B7280] hover:text-[#18171D]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowPastCalls((v) => !v)}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#353241] hover:text-[#18171D]"
              >
                <span>Past calls</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {showPastCalls && (
              <div className="rounded-[14px] border border-[#E4E4E7] bg-[#FAFAFB] p-4 text-[13px] text-[#4B5563]">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#18171D]">
                    Past calls (October 2026)
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPastCalls(false)}
                    className="text-[12px] font-medium text-[#6B7280] hover:text-[#18171D]"
                  >
                    Hide
                  </button>
                </div>
                <p className="mt-1.5">
                  14 completed 1:1 calls this month · ₹24,300 earned · 4.9★
                  average rating.
                </p>
              </div>
            )}

            {/* Main 2-Column Content */}
            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_336px]">
              {/* Left Column: NEEDS YOUR RESPONSE + UPCOMING */}
              <div className="space-y-6">
                {/* NEEDS YOUR RESPONSE */}
                <section>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[11px] font-semibold tracking-[0.06em] text-[#71717A] uppercase">
                        NEEDS YOUR RESPONSE
                      </h2>
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F4F4F5] px-1.5 text-[11px] font-semibold text-[#18171D]">
                        {visibleRequests.length}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#71717A]">
                      Unanswered requests expire after 48h, or 2h before the
                      call
                    </p>
                  </div>

                  <div className="mt-3 space-y-3">
                    {visibleRequests.length === 0 ? (
                      <div className="rounded-[16px] border border-[#E4E4E7] bg-[#FAFAFB] p-6 text-center">
                        <p className="text-[14px] font-medium text-[#18171D]">
                          You&apos;re all caught up on {segment} requests
                        </p>
                        <p className="mt-1 text-[13px] text-[#6B7280]">
                          New incoming requests will appear here for approval.
                        </p>
                        <button
                          type="button"
                          onClick={restoreDemoData}
                          className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[#E4E4E7] bg-white px-3.5 text-[12px] font-medium text-[#18171D] hover:bg-[#F7F7F8]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Restore sample requests
                        </button>
                      </div>
                    ) : (
                      visibleRequests.map((req) => (
                        <article
                          key={req.id}
                          className="rounded-[16px] border border-[#E4E4E7] bg-white p-5 transition-colors hover:border-[#D4D4D8]"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <div
                                style={{ backgroundColor: req.avatarBg }}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold text-[#353241]"
                              >
                                {req.avatarInitials}
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <h3 className="text-[15px] font-semibold text-[#18171D]">
                                    {req.name}
                                  </h3>
                                  <span className="inline-flex items-center gap-1 text-[12px] text-[#6B7280]">
                                    {req.medium === "Video" ? (
                                      <Video className="h-3.5 w-3.5" />
                                    ) : (
                                      <Phone className="h-3.5 w-3.5" />
                                    )}
                                    {req.medium} · {req.durationMin} min
                                  </span>
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px] text-[#6B7280]">
                                  <span>
                                    {req.handle} · {req.badgeLabel}
                                  </span>
                                  <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
                                    {req.respondInLabel}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <span className="text-[16px] font-semibold text-[#18171D]">
                              ₹{req.priceInr.toLocaleString("en-IN")}
                            </span>
                          </div>

                          <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#18171D]">
                            <Calendar
                              className="h-4 w-4 text-[#6B7280]"
                              strokeWidth={1.75}
                            />
                            <span>
                              {req.dateLabel} · {req.timeRange}
                            </span>
                          </div>

                          {req.otherRequestsCount && (
                            <div className="mt-2.5 inline-flex items-center gap-2 rounded-[8px] bg-[#F4F4F5] px-3 py-1.5 text-[12px] text-[#6B7280]">
                              <Info className="h-3.5 w-3.5 shrink-0" />
                              <span>
                                {req.otherRequestsCount} other request for this
                                time · the first one you accept gets the slot
                              </span>
                            </div>
                          )}

                          {lastDeclined && !req.otherRequestsCount && (
                            <p className="mt-2.5 text-[13px] text-[#6B7280]">
                              &ldquo;{req.message}&rdquo;
                            </p>
                          )}

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F4F4F5] pt-3.5">
                            <button
                              type="button"
                              onClick={() => setSelectedRequest(req)}
                              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#353241] hover:text-[#18171D]"
                            >
                              <span>View details</span>
                              <ChevronRight className="h-4 w-4" />
                            </button>

                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => setDeclineTarget(req)}
                                className="h-10 rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] font-medium text-[#18171D] transition-colors hover:bg-[#F7F7F8]"
                              >
                                Decline
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAccept(req)}
                                className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[#18171D] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#2a2933]"
                              >
                                {lastDeclined && <Check className="h-3.5 w-3.5" />}
                                <span>Accept</span>
                              </button>
                            </div>
                          </div>
                        </article>
                      ))
                    )}
                  </div>
                </section>

                {/* UPCOMING */}
                <section className="rounded-[16px] border border-[#E4E4E7] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[11px] font-semibold tracking-[0.06em] text-[#71717A] uppercase">
                        UPCOMING
                      </h2>
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F4F4F5] px-1.5 text-[11px] font-semibold text-[#18171D]">
                        {upcomingCalls.length}
                      </span>
                    </div>
                  </div>

                  {upcomingCalls.length === 0 ? (
                    <div className="py-8 text-center">
                      <p className="text-[14px] font-medium text-[#18171D]">
                        No upcoming calls scheduled
                      </p>
                      <button
                        type="button"
                        onClick={restoreDemoData}
                        className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[#E4E4E7] bg-white px-3.5 text-[12px] font-medium text-[#18171D] hover:bg-[#F7F7F8]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Restore sample calls
                      </button>
                    </div>
                  ) : (
                    <div className="mt-3 divide-y divide-[#F4F4F5]">
                      {upcomingCalls.map((call) => {
                        const isJoinWindow = call.status === "join-window";
                        const isLive = call.status === "live";

                        return (
                          <div
                            key={call.id}
                            className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                          >
                            <div className="flex items-center gap-3">
                              {/* Date Badge */}
                              <div
                                className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[10px] ${
                                  call.isToday
                                    ? "bg-[#18171D] text-white"
                                    : "border border-[#E4E4E7] bg-[#FAFAFB] text-[#18171D]"
                                }`}
                              >
                                <span
                                  className={`text-[9px] font-semibold tracking-[0.04em] uppercase ${
                                    call.isToday
                                      ? "text-[#D4D4D8]"
                                      : "text-[#71717A]"
                                  }`}
                                >
                                  {call.dayBadgeTop}
                                </span>
                                <span className="text-[15px] leading-tight font-semibold">
                                  {call.dayBadgeNum}
                                </span>
                              </div>

                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F4F5] text-[13px] font-semibold text-[#18171D]">
                                {call.name[0]}
                              </div>

                              <div className="min-w-0">
                                <p className="text-[14px] font-semibold text-[#18171D]">
                                  {call.name}
                                </p>
                                <p className="mt-0.5 text-[12px] text-[#6B7280]">
                                  {call.timeRange} · {call.medium} ·{" "}
                                  {call.durationMin} min · ₹
                                  {call.priceInr.toLocaleString("en-IN")}
                                </p>
                              </div>
                            </div>

                            <div className="relative flex flex-wrap items-center gap-2 sm:justify-end">
                              {isLive ? (
                                <>
                                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] px-2.5 py-1 text-[11px] font-semibold text-[#D94848]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#D94848]" />
                                    Live
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setLobbyCall(call)}
                                    className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[#D94848] px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#c33c3c]"
                                  >
                                    <Video className="h-3.5 w-3.5" />
                                    Join now
                                  </button>
                                </>
                              ) : isJoinWindow ? (
                                <>
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-medium text-[#12633A]">
                                    <Clock className="h-3 w-3" />
                                    {call.startsInLabel}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setLobbyCall(call)}
                                    className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[#18171D] px-3.5 text-[12px] font-medium text-white transition-colors hover:bg-[#2a2933]"
                                  >
                                    <Video className="h-3.5 w-3.5" />
                                    Join
                                  </button>
                                </>
                              ) : call.startsInLabel ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F5] px-2.5 py-1 text-[11px] font-medium text-[#353241]">
                                  <Clock className="h-3 w-3 text-[#6B7280]" />
                                  {call.startsInLabel}
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setLobbyCall(call)}
                                  className="h-8 rounded-[8px] border border-[#E4E4E7] bg-white px-3 text-[12px] font-medium text-[#353241] hover:bg-[#F7F7F8]"
                                >
                                  Details
                                </button>
                              )}

                              <button
                                type="button"
                                aria-label={`More actions for ${call.name}`}
                                onClick={() =>
                                  setOpenMenuId((cur) =>
                                    cur === call.id ? null : call.id
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#18171D]"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </button>

                              {openMenuId === call.id && (
                                <div className="absolute top-9 right-0 z-20 w-52 rounded-[12px] border border-[#E4E4E7] bg-white p-1.5 shadow-lg">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setUpcomingCallState(
                                        call.id,
                                        "join-window"
                                      );
                                      setOpenMenuId(null);
                                    }}
                                    className="w-full rounded-[8px] px-3 py-2 text-left text-[12px] font-medium text-[#18171D] hover:bg-[#F4F4F5]"
                                  >
                                    Simulate 8m before (C48)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setUpcomingCallState(call.id, "live");
                                      setOpenMenuId(null);
                                    }}
                                    className="w-full rounded-[8px] px-3 py-2 text-left text-[12px] font-medium text-[#18171D] hover:bg-[#F4F4F5]"
                                  >
                                    Simulate live now (C50)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setUpcomingCallState(
                                        call.id,
                                        "scheduled"
                                      );
                                      setOpenMenuId(null);
                                    }}
                                    className="w-full rounded-[8px] px-3 py-2 text-left text-[12px] font-medium text-[#6B7280] hover:bg-[#F4F4F5]"
                                  >
                                    Reset to 2h 15m (C1)
                                  </button>
                                  <div className="my-1 h-px bg-[#F4F4F5]" />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      cancelUpcomingCall(call.id);
                                      setOpenMenuId(null);
                                    }}
                                    className="w-full rounded-[8px] px-3 py-2 text-left text-[12px] font-medium text-[#D94848] hover:bg-[#FEF2F2]"
                                  >
                                    Cancel call
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* C49 — Cancel all upcoming calls */}
                  {upcomingCalls.length > 0 && (
                    <div className="mt-3 flex justify-end border-t border-[#F4F4F5] pt-3">
                      <button
                        type="button"
                        onClick={() => setCancelAllOpen(true)}
                        className="h-9 rounded-[10px] bg-[#D94848] px-4 text-[12px] font-medium text-white transition-colors hover:bg-[#c33c3c]"
                      >
                        Cancel all upcoming calls
                      </button>
                    </div>
                  )}
                </section>
              </div>

              {/* Right Column: Summary Stats (C32) + Dark Next Call + AI Agent */}
              <aside className="space-y-4">
                {lastDeclined && (
                  <div className="grid grid-cols-1 gap-2.5">
                    <div className="rounded-[12px] border border-[#E4E4E7] bg-white px-4 py-3">
                      <p className="text-[11px] font-medium text-[#6B7280]">
                        Needs your response
                      </p>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="text-[20px] font-semibold text-[#18171D]">
                          {String(requests.length).padStart(2, "0")}
                        </span>
                        <span className="text-[11px] text-[#6B7280]">
                          {fanRequestsCount} from fans · {brandRequestsCount}{" "}
                          from brands
                        </span>
                      </div>
                    </div>
                    <div className="rounded-[12px] border border-[#E4E4E7] bg-white px-4 py-3">
                      <p className="text-[11px] font-medium text-[#6B7280]">
                        Upcoming this week
                      </p>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="text-[20px] font-semibold text-[#18171D]">
                          {String(upcomingCalls.length).padStart(2, "0")}
                        </span>
                        <span className="text-[11px] text-[#6B7280]">
                          Next: Today, 4:00 PM
                        </span>
                      </div>
                    </div>
                    <div className="rounded-[12px] border border-[#E4E4E7] bg-white px-4 py-3">
                      <p className="text-[11px] font-medium text-[#6B7280]">
                        Earned from calls · Oct
                      </p>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="text-[20px] font-semibold text-[#18171D]">
                          ₹24,300
                        </span>
                        <span className="text-[11px] font-medium text-[#2E9260]">
                          +18% vs September
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Dark Next Call Card (C1 -> C48 -> C50) */}
                <div className="rounded-[16px] bg-[#0D0D10] p-5 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium text-[#A1A1AA]">
                      Next call
                    </span>
                    {nextCall ? (
                      nextCall.status === "live" ? (
                        <span className="text-[12px] font-semibold text-[#FCA5A5]">
                          {nextCall.startedAgoLabel ?? "Started 2 min ago"}
                        </span>
                      ) : nextCall.status === "join-window" ? (
                        <span className="text-[12px] font-semibold text-[#86EFAC]">
                          {nextCall.startsInLabel ?? "Starts in 8 min"}
                        </span>
                      ) : (
                        <span className="text-[12px] font-medium text-[#D4D4D8]">
                          in 2h 15m
                        </span>
                      )
                    ) : null}
                  </div>

                  {nextCall ? (
                    <>
                      <div className="mt-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-[14px] font-semibold text-white">
                          {nextCall.name[0]}
                        </div>
                        <div>
                          <p className="text-[15px] font-semibold text-white">
                            {nextCall.name}
                          </p>
                          <p className="text-[12px] text-[#A1A1AA]">
                            Today · 4:00 PM · {nextCall.medium} ·{" "}
                            {nextCall.durationMin} min
                          </p>
                        </div>
                      </div>

                      {nextCall.status === "live" ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setLobbyCall(nextCall)}
                            className="mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-[#D94848] text-[13px] font-semibold text-white transition-colors hover:bg-[#c33c3c]"
                          >
                            <Video className="h-4 w-4" />
                            Join now
                          </button>
                          <p className="mt-2.5 text-[12px] text-[#D4D4D8]">
                            {nextCall.name.split(" ")[0]} is waiting for you.
                          </p>
                        </>
                      ) : nextCall.status === "join-window" ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setLobbyCall(nextCall)}
                            className="mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-white text-[13px] font-semibold text-[#18171D] transition-colors hover:bg-[#F4F4F5]"
                          >
                            <Video className="h-4 w-4" />
                            Join call
                          </button>
                          <p className="mt-2.5 text-[12px] text-[#A1A1AA]">
                            Check your camera &amp; mic in the lobby before
                            joining.
                          </p>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            disabled
                            className="mt-5 flex h-10 w-full cursor-not-allowed items-center justify-center rounded-[10px] bg-white/10 text-[13px] font-medium text-[#A1A1AA]"
                          >
                            Opens at 3:50 PM
                          </button>
                          <p className="mt-2.5 text-[12px] text-[#A1A1AA]">
                            You can join 10 minutes before the call.
                          </p>
                        </>
                      )}

                      {/* Subtle Demo State Switcher inside Next Call Card */}
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-3">
                        <span className="mr-1 text-[10px] tracking-wide text-[#71717A] uppercase">
                          State:
                        </span>
                        {(
                          [
                            { id: "scheduled", label: "2h 15m" },
                            { id: "join-window", label: "8m (C48)" },
                            { id: "live", label: "Live (C50)" },
                          ] as const
                        ).map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() =>
                              setUpcomingCallState(nextCall.id, st.id)
                            }
                            className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                              nextCall.status === st.id
                                ? "bg-white text-[#18171D]"
                                : "bg-white/10 text-[#D4D4D8] hover:bg-white/15"
                            }`}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="mt-3 text-[13px] text-[#A1A1AA]">
                      No upcoming calls today.
                    </p>
                  )}
                </div>

                {/* White AI Agent Card */}
                <div className="rounded-[16px] border border-[#E4E4E7] bg-white p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#F4F4F5] text-[#592EFF]">
                      <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="text-[13px] leading-[1.45] font-medium text-[#18171D]">
                        Your AI agent spoke with 2 brands — Zomato and Lenskart
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowAiSummary((v) => !v)}
                        className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#353241] hover:text-[#18171D]"
                      >
                        <span>{showAiSummary ? "Hide summary" : "View all"}</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {showAiSummary && (
                    <div className="mt-3.5 space-y-2 border-t border-[#F4F4F5] pt-3 text-[12px] text-[#4B5563]">
                      <div className="rounded-[10px] bg-[#FAFAFB] p-2.5">
                        <p className="font-semibold text-[#18171D]">Zomato</p>
                        <p className="mt-0.5">
                          Budget: ₹60,000 · Timeline: Oct 25 · 2 Reels
                        </p>
                      </div>
                      <div className="rounded-[10px] bg-[#FAFAFB] p-2.5">
                        <p className="font-semibold text-[#18171D]">Lenskart</p>
                        <p className="mt-0.5">
                          Budget: ₹85,000 · Timeline: Late Oct · 2 Reels + Stories
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* C51 / C51b Global Toast Preview */}
                <div className="rounded-[14px] border border-dashed border-[#E4E4E7] bg-[#FAFAFB] p-4">
                  <p className="text-[11px] font-semibold tracking-[0.04em] text-[#71717A] uppercase">
                    Global Notifications
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setGlobalNotification("upcoming-10m")}
                      className="rounded-[8px] border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#18171D] hover:bg-[#F4F4F5]"
                    >
                      C51 (10m toast)
                    </button>
                    <button
                      type="button"
                      onClick={() => setGlobalNotification("live-now")}
                      className="rounded-[8px] border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-1.5 text-[11px] font-medium text-[#D94848] hover:bg-[#FEE2E2]"
                    >
                      C51b (Live toast)
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}
      </div>

      {/* C23 — View Details Side Panel */}
      <RequestDetailsDrawer
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onAccept={handleAccept}
        onDecline={(req) => {
          setSelectedRequest(null);
          setDeclineTarget(req);
        }}
      />

      {/* C36 — Decline Modal */}
      <DeclineRequestModal
        request={declineTarget}
        onClose={() => setDeclineTarget(null)}
        onConfirmDecline={handleConfirmDecline}
      />

      {/* C49 — Cancel All Modal */}
      <CancelAllModal
        open={cancelAllOpen}
        count={upcomingCalls.length}
        onClose={() => setCancelAllOpen(false)}
        onConfirm={() => {
          cancelAllUpcomingCalls();
          setCancelAllOpen(false);
        }}
      />

      {/* Call Lobby Modal */}
      <CallLobbyModal call={lobbyCall} onClose={() => setLobbyCall(null)} />

      {/* C32 — Request Declined Green Toast */}
      {lastDeclined && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100vw-2rem)] max-w-[460px] -translate-x-1/2 items-center justify-between gap-4 rounded-[12px] bg-[#12633A] px-4 py-3 text-[13px] font-medium text-white shadow-lg animate-toast-up"
        >
          <span className="flex items-center gap-2">
            <Check className="h-4 w-4 shrink-0" strokeWidth={2.25} />
            <span>
              Request declined · {lastDeclined.request.name.split(" ")[0]} is
              refunded ₹{lastDeclined.refundedInr.toLocaleString("en-IN")}
            </span>
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={undoLastDecline}
              className="font-semibold underline underline-offset-2 hover:opacity-90"
            >
              Undo
            </button>
            <button
              type="button"
              onClick={dismissDeclineToast}
              aria-label="Dismiss toast"
              className="text-white/80 hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
