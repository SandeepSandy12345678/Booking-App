"use client";

import { AlertTriangle, X } from "lucide-react";
import React from "react";

interface CancelAllModalProps {
  open: boolean;
  count: number;
  onClose: () => void;
  onConfirm: () => void;
}

export function CancelAllModal({
  open,
  count,
  onClose,
  onConfirm,
}: CancelAllModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px] animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Cancel all upcoming calls"
        className="w-full max-w-[460px] rounded-[18px] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.20)] animate-modal-in"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FEF2F2] text-[#D94848]">
            <AlertTriangle className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#18171D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h2 className="mt-4 text-[18px] font-semibold text-[#18171D]">
          Cancel all {count} upcoming calls?
        </h2>
        <p className="mt-1.5 text-[13px] leading-[1.55] text-[#6B7280]">
          Everyone with an upcoming call will receive an automatic full refund
          and your booking link so they can reschedule for another day.
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] font-medium text-[#18171D] hover:bg-[#F7F7F8]"
          >
            Keep calls
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-10 rounded-[10px] bg-[#D94848] px-4 text-[13px] font-medium text-white hover:bg-[#c33c3c]"
          >
            Cancel all upcoming calls
          </button>
        </div>
      </div>
    </div>
  );
}
