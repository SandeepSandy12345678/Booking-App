"use client";

import { Mic, MicOff, PhoneOff, Video, VideoOff, X } from "lucide-react";
import React, { useState } from "react";
import type { UpcomingCall } from "@/types";

interface CallLobbyModalProps {
  call: UpcomingCall | null;
  onClose: () => void;
}

export function CallLobbyModal({ call, onClose }: CallLobbyModalProps) {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [joined, setJoined] = useState(false);

  if (!call) return null;

  const isLive = call.status === "live";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px] animate-fade-in">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Call lobby with ${call.name}`}
        className="w-full max-w-[520px] rounded-[18px] bg-[#18171D] p-6 text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] animate-modal-in"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              {isLive ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D94848]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#FCA5A5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D94848]" />
                  Live now
                </span>
              ) : (
                <span className="rounded-full bg-[#2E9260]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#86EFAC]">
                  {call.startsInLabel ?? "Lobby open"}
                </span>
              )}
              <span className="text-[12px] text-[#A1A1AA]">
                {call.medium} · {call.durationMin} min
              </span>
            </div>
            <h2 className="mt-2 text-[19px] font-semibold">
              {joined ? `In call with ${call.name}` : `Ready to join ${call.name}?`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close call lobby"
            className="rounded-lg p-1.5 text-[#A1A1AA] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Camera Preview */}
        <div className="mt-5 flex h-[220px] flex-col items-center justify-center rounded-[14px] border border-white/10 bg-[#0D0D10]">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-[20px] font-semibold text-white">
            {joined ? call.name[0] : "AK"}
          </div>
          <p className="mt-3 text-[13px] text-[#D4D4D8]">
            {joined
              ? `${call.name} is connected · HD ${call.medium.toLowerCase()} active`
              : camOn
                ? "Camera & mic look good"
                : "Camera is off"}
          </p>
        </div>

        {/* Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMicOn((v) => !v)}
              className={`flex h-10 items-center gap-2 rounded-[10px] border px-3.5 text-[13px] font-medium transition-colors ${
                micOn
                  ? "border-white/15 bg-white/10 text-white"
                  : "border-[#D94848]/40 bg-[#D94848]/20 text-[#FCA5A5]"
              }`}
            >
              {micOn ? (
                <Mic className="h-4 w-4" />
              ) : (
                <MicOff className="h-4 w-4" />
              )}
              {micOn ? "Mic on" : "Muted"}
            </button>
            <button
              type="button"
              onClick={() => setCamOn((v) => !v)}
              className={`flex h-10 items-center gap-2 rounded-[10px] border px-3.5 text-[13px] font-medium transition-colors ${
                camOn
                  ? "border-white/15 bg-white/10 text-white"
                  : "border-[#D94848]/40 bg-[#D94848]/20 text-[#FCA5A5]"
              }`}
            >
              {camOn ? (
                <Video className="h-4 w-4" />
              ) : (
                <VideoOff className="h-4 w-4" />
              )}
              {camOn ? "Cam on" : "Cam off"}
            </button>
          </div>

          {joined ? (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#D94848] px-5 text-[13px] font-semibold text-white hover:bg-[#c33c3c]"
            >
              <PhoneOff className="h-4 w-4" />
              Leave call
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setJoined(true)}
              className={`inline-flex h-10 items-center gap-2 rounded-[10px] px-5 text-[13px] font-semibold transition-colors ${
                isLive
                  ? "bg-[#D94848] text-white hover:bg-[#c33c3c]"
                  : "bg-white text-[#18171D] hover:bg-[#F4F4F5]"
              }`}
            >
              <Video className="h-4 w-4" />
              {isLive ? "Join now" : "Join call"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
