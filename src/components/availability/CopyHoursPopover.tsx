"use client";

import { Check } from "lucide-react";
import React, { useMemo, useState } from "react";
import type { DayAvailability, DayOfWeek } from "@/types";

interface CopyHoursPopoverProps {
  sourceDay: DayAvailability;
  allDays: DayAvailability[];
  onClose: () => void;
  onApply: (targetDays: DayOfWeek[]) => void;
}

function slotsSignature(day: DayAvailability) {
  if (!day.enabled || day.slots.length === 0) return "OFF";
  return day.slots.map((s) => `${s.start}-${s.end}`).join("|");
}

export function CopyHoursPopover({
  sourceDay,
  allDays,
  onClose,
  onApply,
}: CopyHoursPopoverProps) {
  const sourceSig = slotsSignature(sourceDay);

  const otherDays = useMemo(
    () => allDays.filter((d) => d.day !== sourceDay.day),
    [allDays, sourceDay.day]
  );

  const matchingDays = useMemo(
    () => otherDays.filter((d) => slotsSignature(d) === sourceSig),
    [otherDays, sourceSig]
  );

  const [selectedDays, setSelectedDays] = useState<DayOfWeek[]>(() =>
    otherDays
      .filter((d) => slotsSignature(d) !== sourceSig && d.enabled)
      .map((d) => d.day)
  );

  const toggleDay = (day: DayOfWeek) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const formatSlotsSummary = sourceDay.slots
    .map((s) => `${s.start} – ${s.end}`)
    .join(", ");

  const matchingNames = matchingDays.map((d) => d.day.slice(0, 3));
  const matchingText =
    matchingNames.length > 1
      ? `${matchingNames.slice(0, -1).join(", ")} and ${matchingNames[matchingNames.length - 1]}`
      : matchingNames[0];

  const ctaLabel =
    selectedDays.length === 1
      ? `Copy to ${selectedDays[0]}`
      : `Copy to ${selectedDays.length} days`;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/25 p-4 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Copy ${sourceDay.day}'s hours`}
        className="w-full max-w-[360px] rounded-[16px] border border-[#E4E4E7] bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] animate-modal-in"
      >
        <h3 className="text-[15px] font-semibold text-[#18171D]">
          Copy {sourceDay.day}&apos;s hours to
        </h3>
        <p className="mt-1 text-[12px] text-[#6B7280]">{formatSlotsSummary}</p>

        {matchingDays.length > 0 && (
          <div className="mt-3 rounded-[8px] bg-[#F4F4F5] px-3 py-2 text-[12px] text-[#4B5563]">
            {matchingText} already {matchingDays.length === 1 ? "has" : "have"}{" "}
            these hours — nothing to copy there.
          </div>
        )}

        <div className="mt-3.5 space-y-2">
          {otherDays.map((dayObj) => {
            const isSame = slotsSignature(dayObj) === sourceSig;
            const checked = selectedDays.includes(dayObj.day);

            return (
              <button
                key={dayObj.day}
                type="button"
                disabled={isSame}
                onClick={() => toggleDay(dayObj.day)}
                className={`flex w-full items-center justify-between rounded-[8px] px-2 py-1.5 text-left text-[13px] transition-colors ${
                  isSame
                    ? "cursor-not-allowed opacity-55"
                    : "hover:bg-[#F7F7F8]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`flex h-4.5 w-4.5 items-center justify-center rounded-[5px] border ${
                      isSame
                        ? "border-[#E4E4E7] bg-[#F4F4F5]"
                        : checked
                          ? "border-[#18171D] bg-[#18171D] text-white"
                          : "border-[#D4D4D8] bg-white"
                    }`}
                  >
                    {checked && !isSame && (
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    )}
                  </span>
                  <span className="font-medium text-[#18171D]">
                    {dayObj.day}
                  </span>
                </span>

                {isSame ? (
                  <span className="text-[11px] text-[#71717A]">Same hours</span>
                ) : !dayObj.enabled ? (
                  <span className="text-[11px] font-medium text-[#2E9260]">
                    Turns it on
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-[11px] text-[#71717A]">
          Replaces the hours on the days you pick.
        </p>

        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-[8px] px-3.5 text-[12px] font-medium text-[#353241] hover:bg-[#F4F4F5]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={selectedDays.length === 0}
            onClick={() => onApply(selectedDays)}
            className={`h-9 rounded-[8px] px-4 text-[12px] font-medium transition-colors ${
              selectedDays.length > 0
                ? "bg-[#18171D] text-white hover:bg-[#2a2933]"
                : "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]"
            }`}
          >
            {ctaLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
