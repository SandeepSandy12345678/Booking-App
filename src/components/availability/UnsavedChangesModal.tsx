"use client";

import React from "react";

interface UnsavedChangesModalProps {
  mode: "leave" | "switch-tab" | null;
  onDiscard: () => void;
  onSave: () => void;
  onKeepEditing: () => void;
}

export function UnsavedChangesModal({
  mode,
  onDiscard,
  onSave,
  onKeepEditing,
}: UnsavedChangesModalProps) {
  if (!mode) return null;

  const isTabSwitch = mode === "switch-tab";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px] animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Save changes to availability?"
        className="w-full max-w-[440px] rounded-[18px] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.20)] animate-modal-in"
      >
        <h2 className="text-[18px] font-semibold text-[#18171D]">
          Save changes to availability?
        </h2>
        <p className="mt-2 text-[13px] leading-[1.55] text-[#6B7280]">
          {isTabSwitch
            ? "You changed your weekly hours. Save them before switching to Pricing, or they'll be lost."
            : "You changed your weekly hours. If you leave now, these changes won't be saved."}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onDiscard}
            className="h-10 rounded-[10px] border border-[#E4E4E7] bg-white text-[13px] font-medium text-[#18171D] transition-colors hover:bg-[#F7F7F8]"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={onSave}
            className="h-10 rounded-[10px] bg-[#18171D] text-[13px] font-medium text-white transition-colors hover:bg-[#2a2933]"
          >
            {isTabSwitch ? "Save availability" : "Save and leave"}
          </button>
        </div>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={onKeepEditing}
            className="text-[13px] font-medium text-[#6B7280] hover:text-[#18171D]"
          >
            {isTabSwitch ? "Stay on Availability" : "Keep editing"}
          </button>
        </div>
      </div>
    </div>
  );
}
