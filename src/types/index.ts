export type AuthMethod = "email" | "phone";

export type AuthStep =
  | "entry"
  | "password-login"
  | "password-create"
  | "recovery-request"
  | "recovery-sent"
  | "otp"
  | "profile-complete";

export type WebsiteThemeColor = "purple" | "charcoal" | "orange" | "red";

export type WebsiteFont = "Geist" | "Figtree" | "DM Sans" | "Urbanist";

export interface CreatorProfile {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
  avatarUrl: string | null;
  themeColor: WebsiteThemeColor;
  font: WebsiteFont;
  bio: string;
}

export type CallMedium = "Video" | "Voice";
export type CallerSegment = "fans" | "brands";

export type DeclineReason =
  | "I'm not available then"
  | "Not something I offer"
  | "Fully booked this week"
  | "Other";

export interface CallRequest {
  id: string;
  name: string;
  handle: string;
  avatarInitials: string;
  avatarBg: string;
  medium: CallMedium;
  durationMin: number;
  priceInr: number;
  dateLabel: string;
  timeRange: string;
  istLabel: string;
  respondInLabel: string;
  badgeLabel: string;
  segment: CallerSegment;
  otherRequestsCount?: number;
  message: string;
  memberSince: string;
}

export type UpcomingCallStatus = "scheduled" | "join-window" | "live";

export interface UpcomingCall {
  id: string;
  name: string;
  dayBadgeTop: string;
  dayBadgeNum: string;
  isToday?: boolean;
  timeRange: string;
  medium: CallMedium;
  durationMin: number;
  priceInr: number;
  startsInLabel?: string;
  status: UpcomingCallStatus;
  startedAgoLabel?: string;
  segment: CallerSegment;
  detailsNote: string;
}

export interface TimeRangeSlot {
  id: string;
  start: string;
  end: string;
}

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface DayAvailability {
  day: DayOfWeek;
  enabled: boolean;
  slots: TimeRangeSlot[];
}

export interface UnavailableRange {
  id: string;
  dateRangeLabel: string;
  note: string;
  days: number[];
}

export interface BookingRules {
  breakBetweenCalls: string;
  noticeBeforeBooking: string;
  bookUpTo: string;
}

export interface PricingTier {
  id: string;
  title: string;
  medium: CallMedium;
  durationMin: number;
  priceInr: number;
  enabled: boolean;
  description: string;
}

export type GlobalCallNotificationState = "none" | "upcoming-10m" | "live-now";
