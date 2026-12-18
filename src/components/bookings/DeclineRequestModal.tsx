"use client";

import { Check, Info, X } from "lucide-react";
import React, { useState } from "react";
import { DECLINE_REASONS } from "@/data/mockData";
import type { CallRequest, DeclineReason } from "@/types";

interface DeclineRequestModalProps {
  request: CallRequest | null;
  onClose: () => void;
  onConfirmDecline: (request: CallRequest) => void;
}

export function DeclineRequestModal({
  request,
  onClose,
  onConfirmDecline,
}: DeclineRequestModalProps) {
  const [reason, setReason] = useState<DeclineReason>("I'm not available then");
  const [message, setMessage] = useState("");
  const [sendBookingLink, setSendBookingLink] = useState(true);

  if (!request) return null;

  const firstName = request.name.split(" ")[0] ?? request.name;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px] animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Decline ${firstName}'s request`}
        className="w-full max-w-[560px] rounded-[18px] bg-white p-6 sm:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.20)] animate-modal-in"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-semibold text-[#18171D]">
              Decline {firstName}&apos;s request?
            </h2>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              {request.dateLabel} · {request.timeRange.split(" – ")[0]} ·{" "}
              {request.medium} · {request.durationMin} min · ₹
              {request.priceInr.toLocaleString("en-IN")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-[#71717A] transition-colors hover:bg-[#F4F4F5] hover:text-[#18171D]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Reason Pills */}
        <div className="mt-5">
          <p className="text-[13px] font-medium text-[#18171D]">Reason</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {DECLINE_REASONS.map((item) => {
              const selected = reason === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setReason(item)}
                  className={`h-9 rounded-full px-3.5 text-[13px] font-medium transition-colors ${
                    selected
                      ? "bg-[#18171D] text-white"
                      : "border border-[#E4E4E7] bg-white text-[#353241] hover:bg-[#F7F7F8]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Note */}
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="decline-note"
              className="text-[13px] font-medium text-[#18171D]"
            >
              Message for {firstName} (optional)
            </label>
            <span className="text-[11px] text-[#71717A]">
              {message.length} / 300
            </span>
          </div>
          <p className="mt-0.5 text-[12px] text-[#6B7280]">
            {firstName} will see this. A short note on why helps.
          </p>
          <textarea
            id="decline-note"
            rows={3}
            maxLength={300}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`e.g. "So sorry ${firstName}, I'm travelling that day — would love to chat another time!"`}
            className="mt-2 w-full resize-none rounded-[10px] border border-[#E4E4E7] bg-white p-3 text-[13px] text-[#18171D] outline-none focus:border-[#18171D] placeholder:text-[#9CA3AF]"
          />
        </div>

        {/* Booking Link Checkbox */}
        <label className="mt-4 flex cursor-pointer items-start gap-3">
          <button
            type="button"
            role="checkbox"
            aria-checked={sendBookingLink}
            onClick={() => setSendBookingLink((v) => !v)}
            className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
              sendBookingLink
                ? "border-[#18171D] bg-[#18171D] text-white"
                : "border-[#D4D4D8] bg-white"
            }`}
          >
            {sendBookingLink && <Check className="h-3 w-3" strokeWidth={2.5} />}
          </button>
          <div>
            <span className="block text-[13px] font-medium text-[#18171D]">
              Send my booking link so {firstName} can pick another time
            </span>
            <span className="block text-[12px] text-[#6B7280]">
              They&apos;ll see your open times for the next 30 days.
            </span>
          </div>
        </label>

        {/* Refund Info Banner */}
        <div className="mt-4 flex items-center gap-2.5 rounded-[10px] bg-[#F4F4F5] px-3.5 py-2.5 text-[12px] text-[#353241]">
          <Info className="h-4 w-4 shrink-0 text-[#6B7280]" strokeWidth={1.75} />
          <span>
            {firstName} gets her ₹{request.priceInr.toLocaleString("en-IN")}{" "}
            back automatically. The slot opens up for others.
          </span>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] font-medium text-[#18171D] transition-colors hover:bg-[#F7F7F8]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirmDecline(request)}
            className="h-10 rounded-[10px] bg-[#D94848] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#c33c3c]"
          >
            Decline request
          </button>
        </div>
      </div>
    </div>
  );
}
