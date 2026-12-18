"use client";

import React, { createContext, useContext, useState } from "react";
import {
  DEFAULT_CREATOR_PROFILE,
  INITIAL_AVAILABILITY,
  INITIAL_BRAND_REQUESTS,
  INITIAL_FAN_REQUESTS,
  INITIAL_PRICING_TIERS,
  INITIAL_UNAVAILABLE_RANGES,
  INITIAL_UPCOMING_CALLS,
  RECOMMENDED_BOOKING_RULES,
} from "@/data/mockData";
import type {
  BookingRules,
  CallRequest,
  CreatorProfile,
  DayAvailability,
  GlobalCallNotificationState,
  PricingTier,
  UnavailableRange,
  UpcomingCall,
  UpcomingCallStatus,
} from "@/types";

interface DeclinedUndoPayload {
  request: CallRequest;
  refundedInr: number;
}

interface AppStateContextValue {
  creator: CreatorProfile;
  setCreator: React.Dispatch<React.SetStateAction<CreatorProfile>>;
  isAuthenticated: boolean;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  hasCompletedBookingsSetup: boolean;
  setHasCompletedBookingsSetup: React.Dispatch<React.SetStateAction<boolean>>;

  requests: CallRequest[];
  acceptRequest: (id: string) => void;
  declineRequest: (id: string) => void;
  undoLastDecline: () => void;
  lastDeclined: DeclinedUndoPayload | null;
  dismissDeclineToast: () => void;

  upcomingCalls: UpcomingCall[];
  setUpcomingCallState: (id: string, status: UpcomingCallStatus) => void;
  cancelUpcomingCall: (id: string) => void;
  cancelAllUpcomingCalls: () => void;
  restoreDemoData: () => void;

  availability: DayAvailability[];
  setAvailability: React.Dispatch<React.SetStateAction<DayAvailability[]>>;
  unavailableRanges: UnavailableRange[];
  setUnavailableRanges: React.Dispatch<React.SetStateAction<UnavailableRange[]>>;
  timezone: string;
  setTimezone: React.Dispatch<React.SetStateAction<string>>;
  bookingRules: BookingRules;
  setBookingRules: React.Dispatch<React.SetStateAction<BookingRules>>;
  pricingTiers: PricingTier[];
  setPricingTiers: React.Dispatch<React.SetStateAction<PricingTier[]>>;

  globalNotification: GlobalCallNotificationState;
  setGlobalNotification: React.Dispatch<
    React.SetStateAction<GlobalCallNotificationState>
  >;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [creator, setCreator] = useState<CreatorProfile>(DEFAULT_CREATOR_PROFILE);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasCompletedBookingsSetup, setHasCompletedBookingsSetup] =
    useState(true);

  const [requests, setRequests] = useState<CallRequest[]>([
    ...INITIAL_FAN_REQUESTS,
    ...INITIAL_BRAND_REQUESTS,
  ]);
  const [lastDeclined, setLastDeclined] =
    useState<DeclinedUndoPayload | null>(null);

  const [upcomingCalls, setUpcomingCalls] = useState<UpcomingCall[]>(
    INITIAL_UPCOMING_CALLS
  );

  const [availability, setAvailability] =
    useState<DayAvailability[]>(INITIAL_AVAILABILITY);
  const [unavailableRanges, setUnavailableRanges] = useState<UnavailableRange[]>(
    INITIAL_UNAVAILABLE_RANGES
  );
  const [timezone, setTimezone] = useState("Asia/Kolkata (IST)");
  const [bookingRules, setBookingRules] = useState<BookingRules>(
    RECOMMENDED_BOOKING_RULES
  );
  const [pricingTiers, setPricingTiers] = useState<PricingTier[]>(
    INITIAL_PRICING_TIERS
  );

  const [globalNotification, setGlobalNotification] =
    useState<GlobalCallNotificationState>("none");

  const acceptRequest = (id: string) => {
    const req = requests.find((item) => item.id === id);
    if (!req) return;
    setRequests((prev) => prev.filter((item) => item.id !== id));
    const parts = req.dateLabel.split(", ");
    const dayInfo = parts[1]?.split(" ") ?? ["OCT", "8"];
    const newUpcoming: UpcomingCall = {
      id: `up-${req.id}-${Date.now()}`,
      name: req.name,
      dayBadgeTop: (dayInfo[0] ?? "OCT").toUpperCase(),
      dayBadgeNum: dayInfo[1] ?? "8",
      timeRange: req.timeRange,
      medium: req.medium,
      durationMin: req.durationMin,
      priceInr: req.priceInr,
      status: "scheduled",
      segment: req.segment,
      detailsNote: req.message,
    };
    setUpcomingCalls((prev) => [...prev, newUpcoming]);
  };

  const declineRequest = (id: string) => {
    const req = requests.find((item) => item.id === id);
    if (!req) return;
    setRequests((prev) => prev.filter((item) => item.id !== id));
    setLastDeclined({ request: req, refundedInr: req.priceInr });
  };

  const undoLastDecline = () => {
    if (!lastDeclined) return;
    setRequests((prev) => [lastDeclined.request, ...prev]);
    setLastDeclined(null);
  };

  const dismissDeclineToast = () => {
    setLastDeclined(null);
  };

  const setUpcomingCallState = (id: string, status: UpcomingCallStatus) => {
    setUpcomingCalls((prev) =>
      prev.map((call) => {
        if (call.id !== id) return call;
        if (status === "join-window") {
          return {
            ...call,
            status,
            startsInLabel: "Starts in 8 min",
            startedAgoLabel: undefined,
          };
        }
        if (status === "live") {
          return {
            ...call,
            status,
            startsInLabel: undefined,
            startedAgoLabel: "Started 2 min ago",
          };
        }
        return {
          ...call,
          status: "scheduled",
          startsInLabel: call.isToday ? "Starts in 2h 15m" : undefined,
          startedAgoLabel: undefined,
        };
      })
    );
  };

  const cancelUpcomingCall = (id: string) => {
    setUpcomingCalls((prev) => prev.filter((call) => call.id !== id));
  };

  const cancelAllUpcomingCalls = () => {
    setUpcomingCalls([]);
  };

  const restoreDemoData = () => {
    setRequests([...INITIAL_FAN_REQUESTS, ...INITIAL_BRAND_REQUESTS]);
    setUpcomingCalls(INITIAL_UPCOMING_CALLS);
    setLastDeclined(null);
  };

  return (
    <AppStateContext.Provider
      value={{
        creator,
        setCreator,
        isAuthenticated,
        setIsAuthenticated,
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
        globalNotification,
        setGlobalNotification,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
