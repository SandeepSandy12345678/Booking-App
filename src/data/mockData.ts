import type {
  BookingRules,
  CallRequest,
  CreatorProfile,
  DayAvailability,
  PricingTier,
  UnavailableRange,
  UpcomingCall,
  WebsiteFont,
  WebsiteThemeColor,
} from "@/types";

export const THEME_COLOR_OPTIONS: {
  id: WebsiteThemeColor;
  label: string;
  hex: string;
}[] = [
  { id: "purple", label: "Purple", hex: "#592EFF" },
  { id: "charcoal", label: "Charcoal", hex: "#000000" },
  { id: "orange", label: "Orange", hex: "#FF4D00" },
  { id: "red", label: "Red", hex: "#EF2323" },
];

export const FONT_OPTIONS: {
  id: WebsiteFont;
  label: string;
  cssVar: string;
}[] = [
  { id: "Geist", label: "Geist", cssVar: "var(--font-geist-sans)" },
  { id: "Figtree", label: "Figtree", cssVar: "var(--font-figtree)" },
  { id: "DM Sans", label: "DM Sans", cssVar: "var(--font-dm-sans)" },
  { id: "Urbanist", label: "Urbanist", cssVar: "var(--font-urbanist)" },
];

export const DEFAULT_CREATOR_PROFILE: CreatorProfile = {
  firstName: "Aanya",
  lastName: "Kapoor",
  username: "aanya",
  email: "aanya@example.com",
  phone: "+91 98765 43210",
  avatarUrl: null,
  themeColor: "purple",
  font: "Geist",
  bio: "Wellness coach, slow morning routines & mindful movement. Helping creators build sustainable daily rituals.",
};

export const TAKEN_USERNAMES = new Set([
  "aanya.official",
  "taken",
  "creators",
  "admin",
  "maya",
]);

export const INITIAL_FAN_REQUESTS: CallRequest[] = [
  {
    id: "req-priya",
    name: "Priya Sharma",
    handle: "@priya.wellness",
    avatarInitials: "P",
    avatarBg: "#E9E5FF",
    medium: "Video",
    durationMin: 30,
    priceInr: 1500,
    dateLabel: "Thu, Oct 8",
    timeRange: "4:00 – 4:30 PM",
    istLabel: "Thu, Oct 8 · 4:00 – 4:30 PM IST",
    respondInLabel: "Respond in 22h",
    badgeLabel: "First-time booking",
    segment: "fans",
    otherRequestsCount: 1,
    message:
      "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
    memberSince: "Fan since Aug 2026",
  },
  {
    id: "req-rohan",
    name: "Rohan Mehta",
    handle: "@rohan.lifts",
    avatarInitials: "R",
    avatarBg: "#E6F4EA",
    medium: "Voice",
    durationMin: 15,
    priceInr: 800,
    dateLabel: "Fri, Oct 9",
    timeRange: "11:00 – 11:15 AM",
    istLabel: "Fri, Oct 9 · 11:00 – 11:15 AM IST",
    respondInLabel: "Respond in 40h",
    badgeLabel: "Booked 2 calls before",
    segment: "fans",
    message:
      "Quick fitness Q&A, following up on your last reel.",
    memberSince: "Fan since Mar 2026",
  },
];

export const INITIAL_BRAND_REQUESTS: CallRequest[] = [
  {
    id: "req-nike",
    name: "Nike India",
    handle: "@nikewomen.in",
    avatarInitials: "N",
    avatarBg: "#F4F4F5",
    medium: "Video",
    durationMin: 30,
    priceInr: 4500,
    dateLabel: "Fri, Oct 9",
    timeRange: "2:00 – 2:30 PM",
    istLabel: "Fri, Oct 9 · 2:00 – 2:30 PM IST",
    respondInLabel: "Respond in 18h",
    badgeLabel: "Brand collab · Q4 Campaign",
    segment: "brands",
    message:
      "We'd love to discuss a 3-reel wellness & morning run series for our upcoming Q4 launch in Mumbai and Bengaluru.",
    memberSince: "Verified Brand Partner",
  },
  {
    id: "req-lenskart",
    name: "Lenskart Studio",
    handle: "@lenskart",
    avatarInitials: "L",
    avatarBg: "#EEF2FF",
    medium: "Video",
    durationMin: 15,
    priceInr: 2500,
    dateLabel: "Sat, Oct 10",
    timeRange: "5:00 – 5:15 PM",
    istLabel: "Sat, Oct 10 · 5:00 – 5:15 PM IST",
    respondInLabel: "Respond in 32h",
    badgeLabel: "AI pre-screened",
    segment: "brands",
    message:
      "Following up on the AI discovery call — budget is ₹85,000 for 2 reels + story frames, timeline is late October.",
    memberSince: "Verified Brand Partner",
  },
];

export const INITIAL_UPCOMING_CALLS: UpcomingCall[] = [
  {
    id: "up-kabir",
    name: "Kabir Singh",
    dayBadgeTop: "TODAY",
    dayBadgeNum: "5",
    isToday: true,
    timeRange: "4:00 – 4:30 PM",
    medium: "Video",
    durationMin: 30,
    priceInr: 1500,
    startsInLabel: "Starts in 2h 15m",
    status: "scheduled",
    segment: "fans",
    detailsNote: "1:1 Video consultation on creator content calendar and daily wellness habits.",
  },
  {
    id: "up-ananya",
    name: "Ananya Rao",
    dayBadgeTop: "WED",
    dayBadgeNum: "7",
    timeRange: "6:00 – 6:15 PM",
    medium: "Voice",
    durationMin: 15,
    priceInr: 800,
    status: "scheduled",
    segment: "fans",
    detailsNote: "Voice check-in on recovery stretching routine.",
  },
  {
    id: "up-meera",
    name: "Meera Iyer",
    dayBadgeTop: "SAT",
    dayBadgeNum: "10",
    timeRange: "12:00 – 12:30 PM",
    medium: "Video",
    durationMin: 30,
    priceInr: 1500,
    status: "scheduled",
    segment: "fans",
    detailsNote: "Portfolio & wellness studio branding feedback session.",
  },
];

export const INITIAL_AVAILABILITY: DayAvailability[] = [
  {
    day: "Monday",
    enabled: true,
    slots: [
      { id: "mon-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "mon-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    enabled: true,
    slots: [
      { id: "tue-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "tue-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    enabled: true,
    slots: [
      { id: "wed-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "wed-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Thursday",
    enabled: true,
    slots: [
      { id: "thu-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "thu-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Friday",
    enabled: true,
    slots: [
      { id: "fri-1", start: "10:00 AM", end: "1:00 PM" },
      { id: "fri-2", start: "3:00 PM", end: "6:00 PM" },
    ],
  },
  {
    day: "Saturday",
    enabled: true,
    slots: [{ id: "sat-1", start: "11:00 AM", end: "3:00 PM" }],
  },
  {
    day: "Sunday",
    enabled: false,
    slots: [],
  },
];

export const INITIAL_UNAVAILABLE_RANGES: UnavailableRange[] = [
  {
    id: "unavail-1",
    dateRangeLabel: "OCT 15–18",
    note: "Travelling",
    days: [15, 16, 17, 18],
  },
];

export const RECOMMENDED_BOOKING_RULES: BookingRules = {
  breakBetweenCalls: "15 min",
  noticeBeforeBooking: "24 hours",
  bookUpTo: "30 days ahead",
};

export const INITIAL_PRICING_TIERS: PricingTier[] = [
  {
    id: "tier-video-30",
    title: "1:1 Video Call · 30 min",
    medium: "Video",
    durationMin: 30,
    priceInr: 1500,
    enabled: true,
    description: "Deep-dive consultation, Q&A, or routine audit over HD video.",
  },
  {
    id: "tier-voice-15",
    title: "1:1 Voice Call · 15 min",
    medium: "Voice",
    durationMin: 15,
    priceInr: 800,
    enabled: true,
    description: "Quick audio check-in or personalized advice without video.",
  },
  {
    id: "tier-brand-30",
    title: "Brand Discovery Call · 30 min",
    medium: "Video",
    durationMin: 30,
    priceInr: 4500,
    enabled: true,
    description: "Campaign briefing, deliverables scoping, and timeline alignment.",
  },
];

export const TIME_OPTIONS_30M: string[] = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
];

export const OCTOBER_2026_BOOKED_CALLS: {
  day: number;
  summary: string;
}[] = [
  { day: 21, summary: "Ananya Rao · Wed, Oct 21 · 6:00 PM · Voice" },
  { day: 22, summary: "Mamaearth · Thu, Oct 22 · 2:00 PM · Video" },
];

export const TIMEZONE_OPTIONS = [
  "Asia/Kolkata (IST)",
  "America/New_York (EST)",
  "Europe/London (GMT)",
  "Asia/Singapore (SGT)",
  "America/Los_Angeles (PST)",
];

export const DECLINE_REASONS = [
  "I'm not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
] as const;
