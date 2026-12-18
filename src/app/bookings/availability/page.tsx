"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Globe,
  Info,
  Phone,
  Plus,
  Video,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { CopyHoursPopover } from "@/components/availability/CopyHoursPopover";
import { UnavailableDaysModal } from "@/components/availability/UnavailableDaysModal";
import { UnsavedChangesModal } from "@/components/availability/UnsavedChangesModal";
import { AppShell } from "@/components/layout/AppShell";
import { useAppState } from "@/context/AppStateContext";
import {
  RECOMMENDED_BOOKING_RULES,
  TIME_OPTIONS_30M,
  TIMEZONE_OPTIONS,
} from "@/data/mockData";
import type { DayAvailability, DayOfWeek } from "@/types";

export default function AvailabilityAndPricingPage() {
  const router = useRouter();
  const {
    creator,
    availability,
    setAvailability,
    unavailableRanges,
    setUnavailableRanges,
    timezone,
    setTimezone,
    bookingRules,
    setBookingRules,
    pricingTiers,
    setPricingTiers,
    setHasCompletedBookingsSetup,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<"availability" | "pricing">(
    "availability"
  );
  const [draftAvailability, setDraftAvailability] =
    useState<DayAvailability[]>(availability);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  // C25 inline add-hours state
  const [addingForDay, setAddingForDay] = useState<DayOfWeek | null>(null);
  const [newStartTime, setNewStartTime] = useState("7:00 PM");
  const [newEndTime, setNewEndTime] = useState("9:00 PM");
  const [timeDropdownOpen, setTimeDropdownOpen] = useState<
    "start" | "end" | null
  >(null);

  // C26 / C26b Copy hours modal
  const [copySourceDay, setCopySourceDay] = useState<DayAvailability | null>(
    null
  );

  // C27 Unavailable days modal
  const [unavailModalOpen, setUnavailModalOpen] = useState(false);

  // C41 / C42 Unsaved changes modal
  const [unsavedPromptMode, setUnsavedPromptMode] = useState<
    "leave" | "switch-tab" | null
  >(null);
  const [pendingLeaveHref, setPendingLeaveHref] = useState<string | null>(null);

  // Floating booking link copy state
  const [copiedLink, setCopiedLink] = useState(false);

  const markDirty = (next: DayAvailability[]) => {
    setDraftAvailability(next);
    setIsDirty(true);
    setSavedToast(false);
  };

  const toggleDayEnabled = (dayName: DayOfWeek) => {
    const next = draftAvailability.map((d) => {
      if (d.day !== dayName) return d;
      const nextEnabled = !d.enabled;
      return {
        ...d,
        enabled: nextEnabled,
        slots:
          nextEnabled && d.slots.length === 0
            ? [{ id: `${dayName.toLowerCase()}-1`, start: "10:00 AM", end: "1:00 PM" }]
            : d.slots,
      };
    });
    markDirty(next);
  };

  const removeSlot = (dayName: DayOfWeek, slotId: string) => {
    const next = draftAvailability.map((d) => {
      if (d.day !== dayName) return d;
      const remaining = d.slots.filter((s) => s.id !== slotId);
      return {
        ...d,
        slots: remaining,
        enabled: remaining.length > 0 ? d.enabled : false,
      };
    });
    markDirty(next);
  };

  const confirmAddSlot = (dayName: DayOfWeek) => {
    const next = draftAvailability.map((d) => {
      if (d.day !== dayName) return d;
      return {
        ...d,
        enabled: true,
        slots: [
          ...d.slots,
          {
            id: `${dayName.toLowerCase()}-${Date.now()}`,
            start: newStartTime,
            end: newEndTime,
          },
        ],
      };
    });
    markDirty(next);
    setAddingForDay(null);
    setTimeDropdownOpen(null);
  };

  const isTimeInsideExisting = (dayObj: DayAvailability, timeStr: string) => {
    const idx = TIME_OPTIONS_30M.indexOf(timeStr);
    if (idx === -1) return false;
    return dayObj.slots.some((slot) => {
      const sIdx = TIME_OPTIONS_30M.indexOf(slot.start);
      const eIdx = TIME_OPTIONS_30M.indexOf(slot.end);
      return sIdx !== -1 && eIdx !== -1 && idx >= sIdx && idx < eIdx;
    });
  };

  const handleSave = (afterSave?: () => void) => {
    setIsSaving(true);
    setTimeout(() => {
      setAvailability(draftAvailability);
      setHasCompletedBookingsSetup(true);
      setIsSaving(false);
      setIsDirty(false);
      setSavedToast(true);
      afterSave?.();
    }, 600);
  };

  const handleAttemptNavigation = (href: string) => {
    if (!isDirty) return true;
    setPendingLeaveHref(href);
    setUnsavedPromptMode("leave");
    return false;
  };

  const handleSwitchTab = (tab: "availability" | "pricing") => {
    if (tab === activeTab) return;
    if (tab === "pricing" && isDirty) {
      setUnsavedPromptMode("switch-tab");
      return;
    }
    setActiveTab(tab);
  };

  const bookingHandle = creator.username || "aanya";
  const bookingUrlDisplay = `creator.link/${bookingHandle}`;

  const handleCopyBookingUrl = async () => {
    try {
      await navigator.clipboard.writeText(`https://${bookingUrlDisplay}`);
    } catch {
      // Clipboard may be blocked in insecure contexts
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <AppShell onBeforeNavigate={handleAttemptNavigation}>
      <div className="mx-auto max-w-[1160px] px-4 py-6 pb-24 sm:px-8 sm:py-8">
        {/* Back Link */}
        <Link
          href="/bookings"
          onClick={(e) => {
            if (!handleAttemptNavigation("/bookings")) {
              e.preventDefault();
            }
          }}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6B7280] transition-colors hover:text-[#18171D]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>Bookings</span>
        </Link>

        {/* Page Header + Timezone + Save Button */}
        <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#18171D]">
              Availability &amp; pricing
            </h1>
            <p className="mt-1 text-[14px] text-[#6B7280]">
              Set when people can book you, and what your calls cost.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Globe className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <select
                value={timezone}
                onChange={(e) => {
                  setTimezone(e.target.value);
                  setIsDirty(true);
                }}
                aria-label="Timezone"
                className="h-10 appearance-none rounded-[10px] border border-[#E4E4E7] bg-white pr-8 pl-9 text-[13px] font-medium text-[#18171D] outline-none hover:bg-[#F7F7F8]"
              >
                {TIMEZONE_OPTIONS.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
            </div>

            <button
              type="button"
              disabled={!isDirty || isSaving}
              onClick={() => handleSave()}
              className={`h-10 rounded-[10px] px-4 text-[13px] font-medium transition-colors ${
                isSaving
                  ? "bg-[#18171D] text-white opacity-85"
                  : isDirty
                    ? "bg-[#18171D] text-white hover:bg-[#2a2933]"
                    : "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]"
              }`}
            >
              {isSaving ? "Saving…" : "Save availability"}
            </button>
          </div>
        </div>

        {/* Tabs: Availability | Pricing */}
        <div className="mt-5 flex items-center gap-6 border-b border-[#E4E4E7]">
          {(
            [
              { id: "availability", label: "Availability" },
              { id: "pricing", label: "Pricing" },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSwitchTab(tab.id)}
                className={`relative pb-3 text-[14px] font-medium transition-colors ${
                  active
                    ? "text-[#18171D]"
                    : "text-[#6B7280] hover:text-[#18171D]"
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[#18171D]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Availability Tab */}
        {activeTab === "availability" ? (
          <div className="mt-6 grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            {/* Left Card: Weekly hours */}
            <section className="rounded-[16px] border border-[#E4E4E7] bg-white p-5 sm:p-6">
              <h2 className="text-[16px] font-semibold text-[#18171D]">
                Weekly hours
              </h2>
              <p className="mt-1 text-[13px] leading-[1.5] text-[#6B7280]">
                Set when you&apos;re free. Fans and brands book from these hours
                — you approve every request. Brand calls follow your AI
                agent&apos;s hours while it&apos;s on.
              </p>

              <div className="mt-5 divide-y divide-[#F4F4F5]">
                {draftAvailability.map((dayObj) => {
                  const isAddingHere = addingForDay === dayObj.day;
                  return (
                    <div key={dayObj.day} className="py-3.5">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        {/* Day Checkbox */}
                        <button
                          type="button"
                          onClick={() => toggleDayEnabled(dayObj.day)}
                          className="flex w-[124px] shrink-0 items-center gap-2.5 pt-1 text-left"
                        >
                          <span
                            className={`flex h-4.5 w-4.5 items-center justify-center rounded-[5px] border transition-colors ${
                              dayObj.enabled
                                ? "border-[#18171D] bg-[#18171D] text-white"
                                : "border-[#D4D4D8] bg-white"
                            }`}
                          >
                            {dayObj.enabled && (
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            )}
                          </span>
                          <span
                            className={`text-[13px] font-medium ${
                              dayObj.enabled
                                ? "text-[#18171D]"
                                : "text-[#9CA3AF]"
                            }`}
                          >
                            {dayObj.day}
                          </span>
                        </button>

                        {/* Slots + Actions */}
                        <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            {dayObj.enabled && dayObj.slots.length > 0 ? (
                              dayObj.slots.map((slot) => (
                                <span
                                  key={slot.id}
                                  className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-[#E4E4E7] bg-[#FAFAFB] px-2.5 text-[12px] font-medium text-[#18171D]"
                                >
                                  <span>
                                    {slot.start} – {slot.end}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label={`Remove ${slot.start} to ${slot.end} on ${dayObj.day}`}
                                    onClick={() =>
                                      removeSlot(dayObj.day, slot.id)
                                    }
                                    className="rounded-sm text-[#9CA3AF] hover:text-[#D94848]"
                                  >
                                    <X className="h-3 w-3" />
                                  </button>
                                </span>
                              ))
                            ) : (
                              <span className="py-1 text-[13px] text-[#9CA3AF]">
                                Unavailable
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-label={`Add hours on ${dayObj.day}`}
                              onClick={() => {
                                setAddingForDay(dayObj.day);
                                setNewStartTime("7:00 PM");
                                setNewEndTime("9:00 PM");
                                setTimeDropdownOpen(null);
                              }}
                              className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-[#E4E4E7] text-[#353241] hover:bg-[#F4F4F5]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            {dayObj.enabled && dayObj.slots.length > 0 && (
                              <button
                                type="button"
                                onClick={() => setCopySourceDay(dayObj)}
                                className="px-1.5 py-1 text-[12px] font-medium text-[#6B7280] hover:text-[#18171D]"
                              >
                                Copy
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* C25 Inline Add-Hours Editor */}
                      {isAddingHere && (
                        <div className="relative mt-3 sm:pl-[124px]">
                          <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-[#18171D] bg-[#FAFAFB] p-2.5">
                            {/* Start Time Dropdown Button */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() =>
                                  setTimeDropdownOpen((cur) =>
                                    cur === "start" ? null : "start"
                                  )
                                }
                                className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-[#E4E4E7] bg-white px-2.5 text-[12px] font-medium text-[#18171D]"
                              >
                                <span>{newStartTime}</span>
                                <ChevronDown className="h-3.5 w-3.5 text-[#6B7280]" />
                              </button>

                              {timeDropdownOpen === "start" && (
                                <div className="absolute top-9 left-0 z-20 max-h-52 w-48 overflow-y-auto rounded-[10px] border border-[#E4E4E7] bg-white p-1 shadow-lg">
                                  {TIME_OPTIONS_30M.map((t) => {
                                    const used = isTimeInsideExisting(
                                      dayObj,
                                      t
                                    );
                                    const selected = newStartTime === t;
                                    return (
                                      <button
                                        key={t}
                                        type="button"
                                        disabled={used}
                                        onClick={() => {
                                          setNewStartTime(t);
                                          setTimeDropdownOpen(null);
                                        }}
                                        className={`flex w-full items-center justify-between rounded-[6px] px-2.5 py-1.5 text-[12px] ${
                                          used
                                            ? "cursor-not-allowed text-[#9CA3AF]"
                                            : selected
                                              ? "bg-[#F4F4F5] font-semibold text-[#18171D]"
                                              : "text-[#18171D] hover:bg-[#F7F7F8]"
                                        }`}
                                      >
                                        <span>{t}</span>
                                        {used ? (
                                          <span className="text-[10px] text-[#9CA3AF]">
                                            30 min
                                          </span>
                                        ) : selected ? (
                                          <Check className="h-3.5 w-3.5 text-[#18171D]" />
                                        ) : null}
                                      </button>
                                    );
                                  })}
                                  <p className="border-t border-[#F4F4F5] px-2.5 py-1.5 text-[10px] text-[#71717A]">
                                    Times already in your hours are greyed out.
                                  </p>
                                </div>
                              )}
                            </div>

                            <span className="text-[12px] text-[#6B7280]">–</span>

                            {/* End Time Dropdown Button */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() =>
                                  setTimeDropdownOpen((cur) =>
                                    cur === "end" ? null : "end"
                                  )
                                }
                                className="inline-flex h-8 items-center gap-1.5 rounded-[7px] border border-[#E4E4E7] bg-white px-2.5 text-[12px] font-medium text-[#18171D]"
                              >
                                <span>{newEndTime}</span>
                                <ChevronDown className="h-3.5 w-3.5 text-[#6B7280]" />
                              </button>

                              {timeDropdownOpen === "end" && (
                                <div className="absolute top-9 left-0 z-20 max-h-52 w-48 overflow-y-auto rounded-[10px] border border-[#E4E4E7] bg-white p-1 shadow-lg">
                                  {TIME_OPTIONS_30M.map((t) => {
                                    const selected = newEndTime === t;
                                    return (
                                      <button
                                        key={t}
                                        type="button"
                                        onClick={() => {
                                          setNewEndTime(t);
                                          setTimeDropdownOpen(null);
                                        }}
                                        className={`flex w-full items-center justify-between rounded-[6px] px-2.5 py-1.5 text-[12px] ${
                                          selected
                                            ? "bg-[#F4F4F5] font-semibold text-[#18171D]"
                                            : "text-[#18171D] hover:bg-[#F7F7F8]"
                                        }`}
                                      >
                                        <span>{t}</span>
                                        {selected && (
                                          <Check className="h-3.5 w-3.5" />
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>

                            <div className="ml-auto flex items-center gap-1.5">
                              <button
                                type="button"
                                aria-label="Save time slot"
                                onClick={() => confirmAddSlot(dayObj.day)}
                                className="flex h-8 w-8 items-center justify-center rounded-[7px] bg-[#18171D] text-white hover:bg-[#2a2933]"
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label="Cancel adding time slot"
                                onClick={() => {
                                  setAddingForDay(null);
                                  setTimeDropdownOpen(null);
                                }}
                                className="flex h-8 w-8 items-center justify-center rounded-[7px] border border-[#E4E4E7] bg-white text-[#6B7280] hover:text-[#18171D]"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#F4F4F5] p-3.5 text-[12px] leading-[1.5] text-[#4B5563]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280]" />
                <span>
                  Changes to your hours only apply to new bookings — calls
                  already booked won&apos;t change. Every request needs your
                  approval, and unanswered requests expire after 48h or 2h
                  before the call.
                </span>
              </div>
            </section>

            {/* Right Column: Unavailable days + Booking rules + Barter collabs */}
            <aside className="space-y-4 pb-16">
              {/* Unavailable days */}
              <div className="rounded-[16px] border border-[#E4E4E7] bg-white p-5">
                <h2 className="text-[15px] font-semibold text-[#18171D]">
                  Unavailable days
                </h2>
                <div className="mt-3 space-y-2">
                  {unavailableRanges.map((range) => (
                    <div
                      key={range.id}
                      className="flex items-center justify-between gap-2 rounded-[10px] border border-[#E4E4E7] bg-[#FAFAFB] px-3 py-2.5"
                    >
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.04em] text-[#71717A] uppercase">
                          {range.dateRangeLabel}
                        </p>
                        <p className="text-[13px] font-medium text-[#18171D]">
                          {range.note} · Unavailable all day
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${range.dateRangeLabel}`}
                        onClick={() => {
                          setUnavailableRanges((prev) =>
                            prev.filter((r) => r.id !== range.id)
                          );
                          setIsDirty(true);
                        }}
                        className="rounded-md p-1 text-[#71717A] hover:bg-[#EAEAEF] hover:text-[#18171D]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setUnavailModalOpen(true)}
                  className="mt-3.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#18171D] transition-colors hover:bg-[#F7F7F8]"
                >
                  Add unavailable days
                </button>
              </div>

              {/* Booking rules */}
              <div className="rounded-[16px] border border-[#E4E4E7] bg-white p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-[15px] font-semibold text-[#18171D]">
                    Booking rules
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingRules(RECOMMENDED_BOOKING_RULES);
                      setIsDirty(true);
                    }}
                    className="text-[12px] font-medium text-[#6B7280] hover:text-[#18171D]"
                  >
                    Reset to recommended
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] text-[#353241]">
                      Break between calls
                    </span>
                    <select
                      value={bookingRules.breakBetweenCalls}
                      onChange={(e) => {
                        setBookingRules((r) => ({
                          ...r,
                          breakBetweenCalls: e.target.value,
                        }));
                        setIsDirty(true);
                      }}
                      className="h-9 rounded-[8px] border border-[#E4E4E7] bg-white px-2.5 text-[12px] font-medium text-[#18171D] outline-none"
                    >
                      <option>10 min</option>
                      <option>15 min</option>
                      <option>30 min</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] text-[#353241]">
                      Notice before a booking
                    </span>
                    <select
                      value={bookingRules.noticeBeforeBooking}
                      onChange={(e) => {
                        setBookingRules((r) => ({
                          ...r,
                          noticeBeforeBooking: e.target.value,
                        }));
                        setIsDirty(true);
                      }}
                      className="h-9 rounded-[8px] border border-[#E4E4E7] bg-white px-2.5 text-[12px] font-medium text-[#18171D] outline-none"
                    >
                      <option>12 hours</option>
                      <option>24 hours</option>
                      <option>48 hours</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] text-[#353241]">
                      Book up to
                    </span>
                    <select
                      value={bookingRules.bookUpTo}
                      onChange={(e) => {
                        setBookingRules((r) => ({
                          ...r,
                          bookUpTo: e.target.value,
                        }));
                        setIsDirty(true);
                      }}
                      className="h-9 rounded-[8px] border border-[#E4E4E7] bg-white px-2.5 text-[12px] font-medium text-[#18171D] outline-none"
                    >
                      <option>14 days ahead</option>
                      <option>30 days ahead</option>
                      <option>60 days ahead</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Barter collaborations */}
              <div className="rounded-[16px] border border-[#E4E4E7] bg-white p-5">
                <h2 className="text-[15px] font-semibold text-[#18171D]">
                  Barter collaborations
                </h2>
                <p className="mt-1.5 text-[12px] leading-[1.5] text-[#6B7280]">
                  Whether brands can offer you a product-exchange deal instead
                  of a paid one — based on your Instagram follower count.
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#ECFDF5] px-3 py-1 text-[12px] font-medium text-[#12633A]">
                  <span className="h-2 w-2 rounded-full bg-[#2E9260]" />
                  Available to you — under 10,000 Instagram followers
                </div>
                <p className="mt-3 text-[12px] leading-[1.5] text-[#6B7280]">
                  AI never takes a barter call, even if your AI agent is on.
                  You&apos;ll handle those yourself.
                </p>
              </div>
            </aside>
          </div>
        ) : (
          /* Pricing Tab */
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between rounded-[16px] border border-[#E4E4E7] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-2.5 py-1 text-[11px] font-medium text-[#353241]">
                      {tier.medium === "Video" ? (
                        <Video className="h-3 w-3" />
                      ) : (
                        <Phone className="h-3 w-3" />
                      )}
                      {tier.medium} · {tier.durationMin} min
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPricingTiers((prev) =>
                          prev.map((t) =>
                            t.id === tier.id
                              ? { ...t, enabled: !t.enabled }
                              : t
                          )
                        );
                        setIsDirty(true);
                      }}
                      className={`h-6 w-11 rounded-full p-0.5 transition-colors ${
                        tier.enabled ? "bg-[#18171D]" : "bg-[#E4E4E7]"
                      }`}
                      aria-label={`Toggle ${tier.title}`}
                    >
                      <span
                        className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                          tier.enabled ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  <h3 className="mt-4 text-[16px] font-semibold text-[#18171D]">
                    {tier.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#6B7280]">
                    {tier.description}
                  </p>
                </div>

                <div className="mt-5">
                  <label className="block text-[12px] font-medium text-[#6B7280]">
                    Price (INR)
                  </label>
                  <div className="relative mt-1.5">
                    <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[14px] font-medium text-[#6B7280]">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={100}
                      max={500000}
                      step={100}
                      value={tier.priceInr}
                      onChange={(e) => {
                        const raw = Number(e.target.value);
                        const clamped = Number.isNaN(raw)
                          ? 0
                          : Math.min(500000, Math.max(0, raw));
                        setPricingTiers((prev) =>
                          prev.map((t) =>
                            t.id === tier.id ? { ...t, priceInr: clamped } : t
                          )
                        );
                        setIsDirty(true);
                      }}
                      className={`h-10 w-full rounded-[10px] border bg-white pr-3 pl-7 text-[14px] font-semibold text-[#18171D] outline-none ${
                        tier.priceInr < 100
                          ? "border-[#DB332E] focus:border-[#DB332E]"
                          : "border-[#E4E4E7] focus:border-[#18171D]"
                      }`}
                    />
                  </div>
                  {tier.priceInr < 100 && (
                    <p className="mt-1 text-[11px] text-[#DB332E]">
                      Minimum price is ₹100 (max ₹5,00,000).
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Bottom-Right Booking Page Pill */}
      <div className="fixed right-5 bottom-4 z-30 flex items-center gap-2.5 rounded-full border border-[#E4E4E7] bg-white/95 px-4 py-2 backdrop-blur-xs shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
        <div className="hidden text-[12px] sm:block">
          <span className="text-[#71717A]">Your booking page </span>
          <span className="font-semibold text-[#18171D]">
            {bookingUrlDisplay}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopyBookingUrl}
          className="inline-flex h-7 items-center gap-1 rounded-full bg-[#F4F4F5] px-2.5 text-[12px] font-medium text-[#18171D] hover:bg-[#E5E7EB]"
        >
          <Copy className="h-3 w-3" />
          <span>{copiedLink ? "Copied" : "Copy"}</span>
        </button>
        <Link
          href="/onboarding/website"
          onClick={(e) => {
            if (!handleAttemptNavigation("/onboarding/website")) {
              e.preventDefault();
            }
          }}
          className="inline-flex h-7 items-center gap-1 rounded-full bg-[#18171D] px-2.5 text-[12px] font-medium text-white hover:bg-[#2a2933]"
        >
          <span>Open</span>
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>

      {/* C26 / C26b Copy Hours Popover */}
      {copySourceDay && (
        <CopyHoursPopover
          sourceDay={copySourceDay}
          allDays={draftAvailability}
          onClose={() => setCopySourceDay(null)}
          onApply={(targetDays) => {
            const next = draftAvailability.map((d) => {
              if (!targetDays.includes(d.day)) return d;
              return {
                ...d,
                enabled: true,
                slots: copySourceDay.slots.map((s, idx) => ({
                  ...s,
                  id: `${d.day.toLowerCase()}-${Date.now()}-${idx}`,
                })),
              };
            });
            markDirty(next);
            setCopySourceDay(null);
          }}
        />
      )}

      {/* C27 Add Unavailable Days Modal */}
      <UnavailableDaysModal
        open={unavailModalOpen}
        existingRanges={unavailableRanges}
        onClose={() => setUnavailModalOpen(false)}
        onAddRange={(newRange) => {
          setUnavailableRanges((prev) => [...prev, newRange]);
          setIsDirty(true);
        }}
      />

      {/* C41 / C42 Unsaved Changes Modal */}
      <UnsavedChangesModal
        mode={unsavedPromptMode}
        onDiscard={() => {
          const mode = unsavedPromptMode;
          const target = pendingLeaveHref;
          setDraftAvailability(availability);
          setIsDirty(false);
          setUnsavedPromptMode(null);
          setPendingLeaveHref(null);
          if (mode === "switch-tab") {
            setActiveTab("pricing");
          } else if (target) {
            router.push(target);
          }
        }}
        onSave={() => {
          const mode = unsavedPromptMode;
          const target = pendingLeaveHref;
          setUnsavedPromptMode(null);
          setPendingLeaveHref(null);
          handleSave(() => {
            if (mode === "switch-tab") {
              setActiveTab("pricing");
            } else if (target) {
              router.push(target);
            }
          });
        }}
        onKeepEditing={() => {
          setUnsavedPromptMode(null);
          setPendingLeaveHref(null);
        }}
      />

      {/* C40b Saved Green Toast */}
      {savedToast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100vw-2rem)] max-w-[440px] -translate-x-1/2 items-center justify-between gap-3 rounded-[12px] bg-[#12633A] px-4 py-3 text-[13px] font-medium text-white shadow-lg animate-toast-up"
        >
          <span className="flex items-center gap-2">
            <Check className="h-4 w-4 shrink-0" strokeWidth={2.25} />
            <span>Availability saved · Your booked calls stay as they are</span>
          </span>
          <button
            type="button"
            onClick={() => setSavedToast(false)}
            aria-label="Dismiss saved toast"
            className="text-white/80 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}
    </AppShell>
  );
}
