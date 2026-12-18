"use client";

import { Video, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/context/AppStateContext";

export function GlobalCallNotification() {
  const { globalNotification, setGlobalNotification, setUpcomingCallState } =
    useAppState();
  const router = useRouter();

  if (globalNotification === "none") return null;

  const isLive = globalNotification === "live-now";

  const handleJoinAction = () => {
    setUpcomingCallState("up-kabir", isLive ? "live" : "join-window");
    setGlobalNotification("none");
    router.push("/bookings");
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-[396px] rounded-[16px] border border-[#E4E4E7] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.16)] animate-toast-up"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#18171D] text-[14px] font-semibold text-white">
          K
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.04em] text-[#D94848] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D94848]" />
                LIVE NOW
              </span>
            ) : (
              <span className="text-[11px] font-semibold tracking-[0.04em] text-[#6B7280] uppercase">
                STARTS IN 10 MIN
              </span>
            )}
            <button
              type="button"
              onClick={() => setGlobalNotification("none")}
              aria-label="Close notification"
              className="-mr-1 -mt-1 rounded-md p-1 text-[#71717A] transition-colors hover:bg-[#F4F4F5] hover:text-[#18171D]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
          <p className="mt-1 text-[14px] font-semibold leading-[1.35] text-[#18171D]">
            {isLive
              ? "Kabir is waiting — your call has started"
              : "Your call with Kabir is coming up"}
          </p>
          <p className="mt-0.5 text-[12px] text-[#6B7280]">
            Kabir Singh · Video · 30 min
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setGlobalNotification("none")}
              className="inline-flex h-9 flex-1 items-center justify-center rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] font-medium text-[#18171D] transition-colors hover:bg-[#F7F7F8]"
            >
              {isLive ? "Dismiss" : "Remind me in 5 min"}
            </button>
            <button
              type="button"
              onClick={handleJoinAction}
              className={`inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[10px] px-3 text-[13px] font-medium text-white transition-colors ${
                isLive
                  ? "bg-[#D94848] hover:bg-[#c33c3c]"
                  : "bg-[#18171D] hover:bg-[#2a2933]"
              }`}
            >
              <Video className="h-3.5 w-3.5" strokeWidth={1.75} />
              {isLive ? "Join now" : "Open lobby"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
