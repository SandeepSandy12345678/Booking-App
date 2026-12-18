"use client";

import { Calendar, Info, Phone, ShieldCheck, Video, X } from "lucide-react";
import React from "react";
import type { CallRequest } from "@/types";

interface RequestDetailsDrawerProps {
  request: CallRequest | null;
  onClose: () => void;
  onAccept: (request: CallRequest) => void;
  onDecline: (request: CallRequest) => void;
}

export function RequestDetailsDrawer({
  request,
  onClose,
  onAccept,
  onDecline,
}: RequestDetailsDrawerProps) {
  if (!request) return null;

  const firstName = request.name.split(" ")[0] ?? request.name;

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/35 backdrop-blur-[1px] animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Request details from ${request.name}`}
        className="flex h-full w-full max-w-[456px] flex-col justify-between bg-white shadow-2xl animate-slide-right"
      >
        {/* Top Content */}
        <div className="overflow-y-auto p-6 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <div
                style={{ backgroundColor: request.avatarBg }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[16px] font-semibold text-[#353241]"
              >
                {request.avatarInitials}
              </div>
              <div>
                <h2 className="text-[18px] font-semibold text-[#18171D]">
                  {request.name}
                </h2>
                <p className="mt-0.5 text-[13px] text-[#6B7280]">
                  {request.handle} · {request.memberSince}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#F4F4F5] px-2.5 py-0.5 text-[11px] font-medium text-[#353241]">
                    {request.badgeLabel}
                  </span>
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-medium text-[#B45309]">
                    {request.respondInLabel}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close details panel"
              className="rounded-lg p-1.5 text-[#71717A] transition-colors hover:bg-[#F4F4F5] hover:text-[#18171D]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          {/* Detail Rows */}
          <div className="mt-7 space-y-5 border-t border-[#F4F4F5] pt-6">
            <div>
              <p className="text-[12px] font-medium text-[#71717A]">Call</p>
              <p className="mt-1 flex items-center gap-2 text-[14px] font-medium text-[#18171D]">
                {request.medium === "Video" ? (
                  <Video className="h-4 w-4 text-[#6B7280]" strokeWidth={1.75} />
                ) : (
                  <Phone className="h-4 w-4 text-[#6B7280]" strokeWidth={1.75} />
                )}
                {request.medium} call · {request.durationMin} min
              </p>
            </div>

            <div>
              <p className="text-[12px] font-medium text-[#71717A]">When</p>
              <p className="mt-1 flex items-center gap-2 text-[14px] font-medium text-[#18171D]">
                <Calendar
                  className="h-4 w-4 text-[#6B7280]"
                  strokeWidth={1.75}
                />
                {request.istLabel}
              </p>
              {request.otherRequestsCount && (
                <p className="mt-2 flex items-start gap-2 rounded-[10px] bg-[#F7F7F8] px-3 py-2 text-[12px] text-[#6B7280]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#71717A]" />
                  <span>
                    {request.otherRequestsCount} other request for this time —
                    the first one you accept gets the slot
                  </span>
                </p>
              )}
            </div>

            <div>
              <p className="text-[12px] font-medium text-[#71717A]">Payment</p>
              <p className="mt-1 flex items-center gap-2 text-[14px] font-semibold text-[#18171D]">
                <ShieldCheck
                  className="h-4 w-4 text-[#2E9260]"
                  strokeWidth={1.75}
                />
                ₹{request.priceInr.toLocaleString("en-IN")} paid
              </p>
              <p className="mt-1 text-[12px] text-[#6B7280]">
                Held safely until you accept. Refunded to {firstName}{" "}
                automatically if you decline.
              </p>
            </div>

            <div className="rounded-[12px] border border-[#E4E4E7] bg-[#FAFAFB] p-4">
              <p className="text-[12px] font-semibold text-[#353241]">
                Message from {firstName}
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#4B5563]">
                &ldquo;{request.message}&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex items-center gap-3 border-t border-[#E4E4E7] bg-white px-6 py-4">
          <button
            type="button"
            onClick={() => onDecline(request)}
            className="h-10 flex-1 rounded-[10px] border border-[#FECACA] bg-white text-[13px] font-medium text-[#D94848] transition-colors hover:bg-[#FEF2F2]"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => onAccept(request)}
            className="h-10 flex-1 rounded-[10px] bg-[#18171D] text-[13px] font-medium text-white transition-colors hover:bg-[#2a2933]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
