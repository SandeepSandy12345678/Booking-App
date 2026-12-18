"use client";

import React from "react";
import { AppStateProvider } from "@/context/AppStateContext";
import { GlobalCallNotification } from "@/components/notifications/GlobalCallNotification";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppStateProvider>
      {children}
      <GlobalCallNotification />
    </AppStateProvider>
  );
}
