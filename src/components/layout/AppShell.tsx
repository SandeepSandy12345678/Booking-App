"use client";

import {
  BarChart3,
  Bot,
  Briefcase,
  CalendarClock,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Home,
  Menu,
  MessageSquare,
  PhoneCall,
  Wallet,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { useAppState } from "@/context/AppStateContext";

interface AppShellProps {
  children: React.ReactNode;
  onBeforeNavigate?: (targetHref: string) => boolean;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  badge?: number;
  matchPrefix?: boolean;
}

const OVERVIEW_ITEMS: NavItem[] = [
  { label: "Home", href: "/home", icon: Home },
  { label: "Bookings", href: "/bookings", icon: PhoneCall, matchPrefix: true },
  { label: "Messages", href: "/home#messages", icon: MessageSquare },
  { label: "Analytics", href: "/home#analytics", icon: BarChart3 },
];

const MAIN_ITEMS: NavItem[] = [
  { label: "Brands & Work", href: "/bookings?tab=brands", icon: Briefcase, badge: 3 },
  { label: "DM Automation", href: "/home#automation", icon: Bot },
  { label: "Scheduling Posts", href: "/home#scheduling", icon: CalendarClock },
];

const MORE_ITEMS: NavItem[] = [
  { label: "Wallet & Earnings", href: "/home#wallet", icon: Wallet },
  { label: "Learn & Earn", href: "/home#learn", icon: GraduationCap },
];

interface SidebarBodyProps {
  initials: string;
  username: string;
  isItemActive: (item: NavItem) => boolean;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  onCloseMobile: () => void;
}

function SidebarBody({
  initials,
  username,
  isItemActive,
  onLinkClick,
  onCloseMobile,
}: SidebarBodyProps) {
  return (
    <div className="flex h-full flex-col justify-between bg-[#FAFAFB] px-3 py-4">
      <div className="space-y-5">
        {/* Brand Logo */}
        <div className="flex items-center justify-between px-2 pt-1">
          <Link
            href="/"
            onClick={(e) => onLinkClick(e, "/")}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#18171D] text-[12px] font-bold text-white">
              C
            </div>
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#18171D]">
              Creators.app
            </span>
          </Link>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="rounded-md p-1 text-[#6B7280] hover:bg-[#EAEAEF] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* YOUR WEBSITE */}
        <div>
          <p className="px-2 text-[10px] font-semibold tracking-[0.06em] text-[#71717A] uppercase">
            YOUR WEBSITE
          </p>
          <Link
            href="/onboarding/website"
            onClick={(e) => onLinkClick(e, "/onboarding/website")}
            className="mt-2 flex items-center justify-between rounded-[10px] border border-[#E4E4E7] bg-white px-2.5 py-2 transition-colors hover:border-[#D4D4D8]"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#18171D] text-[11px] font-semibold text-white">
                {initials}
              </div>
              <span className="truncate text-[12px] font-medium text-[#18171D]">
                creators.app/{username || "aanya"}
              </span>
            </div>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#71717A]" />
          </Link>
        </div>

        {/* OVERVIEW */}
        <div>
          <p className="px-2 text-[10px] font-semibold tracking-[0.06em] text-[#71717A] uppercase">
            OVERVIEW
          </p>
          <nav className="mt-1.5 space-y-0.5">
            {OVERVIEW_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => onLinkClick(e, item.href)}
                  className={`flex items-center justify-between rounded-[10px] px-2.5 py-2 text-[13px] transition-colors ${
                    active
                      ? "border border-[#E4E4E7] bg-white font-semibold text-[#18171D] shadow-2xs"
                      : "font-medium text-[#6B7280] hover:bg-[#F1F1F4] hover:text-[#18171D]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 ${active ? "text-[#18171D]" : "text-[#71717A]"}`}
                      strokeWidth={1.75}
                    />
                    <span>{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* MAIN */}
        <div>
          <p className="px-2 text-[10px] font-semibold tracking-[0.06em] text-[#71717A] uppercase">
            MAIN
          </p>
          <nav className="mt-1.5 space-y-0.5">
            {MAIN_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => onLinkClick(e, item.href)}
                  className="flex items-center justify-between rounded-[10px] px-2.5 py-2 text-[13px] font-medium text-[#6B7280] transition-colors hover:bg-[#F1F1F4] hover:text-[#18171D]"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[#71717A]" strokeWidth={1.75} />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#DB332E] px-1 text-[10px] font-semibold text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* MORE */}
        <div>
          <p className="px-2 text-[10px] font-semibold tracking-[0.06em] text-[#71717A] uppercase">
            MORE
          </p>
          <nav className="mt-1.5 space-y-0.5">
            {MORE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => onLinkClick(e, item.href)}
                  className="flex items-center justify-between rounded-[10px] px-2.5 py-2 text-[13px] font-medium text-[#6B7280] transition-colors hover:bg-[#F1F1F4] hover:text-[#18171D]"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[#71717A]" strokeWidth={1.75} />
                    <span>{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Profile Card */}
      <div className="pt-4">
        <button
          type="button"
          className="flex w-full items-center justify-between rounded-[10px] border border-[#E4E4E7] bg-white px-2.5 py-2 text-left transition-colors hover:bg-[#F7F7F8]"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4F4F5] text-[11px] font-semibold text-[#18171D]">
              KD
            </div>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-[#18171D]">
                Karina Dang
              </p>
              <p className="truncate text-[11px] text-[#71717A]">
                karinadang.design@gmail...
              </p>
            </div>
          </div>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#71717A]" />
        </button>
      </div>
    </div>
  );
}

export function AppShell({ children, onBeforeNavigate }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { creator } = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials =
    ((creator.firstName?.[0] ?? "A") + (creator.lastName?.[0] ?? "K")).toUpperCase();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    if (onBeforeNavigate && !onBeforeNavigate(href)) {
      e.preventDefault();
      return;
    }
    if (href.startsWith("/")) {
      e.preventDefault();
      router.push(href);
    }
  };

  const isItemActive = (item: NavItem) => {
    if (item.href === "/bookings" && item.matchPrefix) {
      return pathname.startsWith("/bookings");
    }
    if (item.href === "/home") {
      return pathname === "/home";
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-white text-[#18171D] lg:flex">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden w-[236px] shrink-0 border-r border-[#E4E4E7] bg-[#FAFAFB] lg:sticky lg:top-0 lg:block lg:h-screen">
        <SidebarBody
          initials={initials}
          username={creator.username}
          isItemActive={isItemActive}
          onLinkClick={handleLinkClick}
          onCloseMobile={() => setMobileOpen(false)}
        />
      </aside>

      {/* Mobile Header */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E4E4E7] bg-white px-4 lg:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E4E4E7] text-[#18171D]"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#18171D] text-[11px] font-bold text-white">
              C
            </div>
            <span className="text-[14px] font-semibold text-[#18171D]">
              Creators.app
            </span>
          </div>
        </div>
        <Link
          href="/bookings"
          onClick={(e) => handleLinkClick(e, "/bookings")}
          className="rounded-[8px] bg-[#F4F4F5] px-2.5 py-1.5 text-[12px] font-medium text-[#18171D]"
        >
          Bookings
        </Link>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/35 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 h-full w-[256px] border-r border-[#E4E4E7] bg-[#FAFAFB] shadow-xl">
            <SidebarBody
              initials={initials}
              username={creator.username}
              isItemActive={isItemActive}
              onLinkClick={handleLinkClick}
              onCloseMobile={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <main className="min-w-0 flex-1 bg-white">{children}</main>
    </div>
  );
}
