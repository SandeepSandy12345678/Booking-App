"use client";

import { AlertTriangle, ChevronLeft, ChevronRight, X } from "lucide-react";
import React, { useMemo, useState } from "react";
import { OCTOBER_2026_BOOKED_CALLS } from "@/data/mockData";
import type { UnavailableRange } from "@/types";

interface UnavailableDaysModalProps {
  open: boolean;
  existingRanges: UnavailableRange[];
  onClose: () => void;
  onAddRange: (range: UnavailableRange) => void;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
// Oct 1, 2026 is a Thursday (index 4)
const OCT_2026_LEADING_BLANKS = 4;
const OCT_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export function UnavailableDaysModal({
  open,
  existingRanges,
  onClose,
  onAddRange,
}: UnavailableDaysModalProps) {
  const [startDay, setStartDay] = useState<number | null>(20);
  const [endDay, setEndDay] = useState<number | null>(22);
  const [note, setNote] = useState("Goa shoot");

  const alreadyBlockedDays = useMemo(() => {
    const set = new Set<number>();
    existingRanges.forEach((r) => r.days.forEach((d) => set.add(d)));
    return set;
  }, [existingRanges]);

  if (!open) return null;

  const minDay =
    startDay !== null && endDay !== null
      ? Math.min(startDay, endDay)
      : startDay;
  const maxDay =
    startDay !== null && endDay !== null
      ? Math.max(startDay, endDay)
      : startDay;

  const selectedDaysList: number[] = [];
  if (minDay !== null && maxDay !== null) {
    for (let d = minDay; d <= maxDay; d++) {
      if (!alreadyBlockedDays.has(d)) selectedDaysList.push(d);
    }
  }

  const conflictingCalls = OCTOBER_2026_BOOKED_CALLS.filter((call) =>
    selectedDaysList.includes(call.day)
  );

  const handleDayClick = (day: number) => {
    if (alreadyBlockedDays.has(day)) return;
    if (startDay === null || (startDay !== null && endDay !== null)) {
      setStartDay(day);
      setEndDay(null);
    } else {
      setEndDay(day);
    }
  };

  const weekdayName = (day: number) => {
    const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return names[(OCT_2026_LEADING_BLANKS + day - 1) % 7];
  };

  const summaryText =
    minDay !== null && maxDay !== null
      ? minDay === maxDay
        ? `${weekdayName(minDay)}, Oct ${minDay} · 1 day unavailable`
        : `${weekdayName(minDay)}, Oct ${minDay} – ${weekdayName(maxDay)}, Oct ${maxDay} · ${selectedDaysList.length} days unavailable`
      : "Select start and end date";

  const handleSubmit = () => {
    if (minDay === null || selectedDaysList.length === 0) return;
    const label =
      minDay === maxDay || maxDay === null
        ? `OCT ${minDay}`
        : `OCT ${minDay}–${maxDay}`;
    onAddRange({
      id: `unavail-${Date.now()}`,
      dateRangeLabel: label,
      note: note.trim() || "Unavailable",
      days: selectedDaysList,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px] animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Add unavailable days"
        className="max-h-[92vh] w-full max-w-[490px] overflow-y-auto rounded-[18px] bg-white p-5 sm:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.20)] animate-modal-in"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-semibold text-[#18171D]">
              Add unavailable days
            </h2>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Pick the days you&apos;re not available. No one can book you on
              these days.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close calendar modal"
            className="rounded-lg p-1.5 text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#18171D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Calendar Card */}
        <div className="mt-4 rounded-[14px] border border-[#E4E4E7] p-3.5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[#6B7280] hover:bg-[#F4F4F5]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-[14px] font-semibold text-[#18171D]">
              October 2026
            </span>
            <button
              type="button"
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[#6B7280] hover:bg-[#F4F4F5]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((wd) => (
              <span
                key={wd}
                className="py-1 text-[11px] font-medium text-[#71717A]"
              >
                {wd}
              </span>
            ))}

            {Array.from({ length: OCT_2026_LEADING_BLANKS }).map((_, idx) => (
              <span key={`blank-${idx}`} />
            ))}

            {OCT_2026_DAYS.map((day) => {
              const isExisting = alreadyBlockedDays.has(day);
              const isStartOrEnd = day === minDay || day === maxDay;
              const isInRange =
                minDay !== null &&
                maxDay !== null &&
                day > minDay &&
                day < maxDay &&
                !isExisting;

              return (
                <button
                  key={day}
                  type="button"
                  disabled={isExisting}
                  onClick={() => handleDayClick(day)}
                  className={`flex h-8 w-full items-center justify-center rounded-[7px] text-[12px] font-medium transition-colors ${
                    isExisting
                      ? "cursor-not-allowed bg-[#F4F4F5] text-[#9CA3AF] line-through"
                      : isStartOrEnd
                        ? "bg-[#18171D] text-white"
                        : isInRange
                          ? "bg-[#EAEAEF] text-[#18171D]"
                          : "text-[#18171D] hover:bg-[#F4F4F5]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {existingRanges.length > 0 && (
            <p className="mt-3 text-[11px] text-[#71717A]">
              {existingRanges[0].dateRangeLabel} is already unavailable (
              {existingRanges[0].note})
            </p>
          )}
        </div>

        {/* Summary Pill */}
        <div className="mt-3.5 rounded-[10px] bg-[#F4F4F5] px-3.5 py-2 text-[12px] font-medium text-[#18171D]">
          {summaryText}
        </div>

        {/* Optional Note */}
        <div className="mt-3">
          <label
            htmlFor="unavail-note"
            className="block text-[12px] font-medium text-[#18171D]"
          >
            Note for yourself (optional)
          </label>
          <input
            id="unavail-note"
            type="text"
            maxLength={80}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Travelling, Goa shoot"
            className="mt-1 h-9 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] text-[#18171D] outline-none focus:border-[#18171D]"
          />
        </div>

        {/* Amber Warning Box for Booked Calls */}
        {conflictingCalls.length > 0 && (
          <div className="mt-3 rounded-[12px] border border-[#FDE68A] bg-[#FFF7ED] p-3">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[#B45309]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                {conflictingCalls.length} booked call
                {conflictingCalls.length > 1 ? "s" : ""} fall on these days
              </span>
            </div>
            <ul className="mt-1.5 space-y-0.5 text-[12px] font-medium text-[#92400E]">
              {conflictingCalls.map((c) => (
                <li key={c.day}>{c.summary}</li>
              ))}
            </ul>
            <p className="mt-1.5 text-[11px] leading-[1.4] text-[#92400E]">
              These calls stay booked. If you can&apos;t make one, cancel it
              from Upcoming — they&apos;ll get your booking link to pick another
              time.
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] font-medium text-[#18171D] hover:bg-[#F7F7F8]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={selectedDaysList.length === 0}
            onClick={handleSubmit}
            className={`h-10 rounded-[10px] px-4 text-[13px] font-medium transition-colors ${
              selectedDaysList.length > 0
                ? "bg-[#18171D] text-white hover:bg-[#2a2933]"
                : "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]"
            }`}
          >
            Add unavailable days
          </button>
        </div>
      </div>
    </div>
  );
}
