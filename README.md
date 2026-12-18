# Creators.app — Creator Login & 1:1 Bookings

Frontend implementation of the **Creators.app** creator registration, website customizer, and 1:1 call bookings flows built with Next.js (App Router), TypeScript, and Tailwind CSS.

- **Live Demo:** https://bookingappinterview.vercel.app
- **Repository:** https://github.com/SandeepSandy12345678/Booking-App

## Implemented Flows

### 1. Creator Registration & Login (`/`, `/onboarding/website`)
- **Lo-Fi Landing Page (`/`):** Responsive navigation bar, hero section, and blurred-backdrop authentication triggers (`Sign In`, `Join as a Creator`, `Get Started`).
- **Auth Modal (`3a`–`3f`):**
  - Email (`3a`) and Mobile Number (`3a-phone`) toggle with inline validation (`#DB332E`).
  - Existing account password entry (`3b`), password recovery request & inbox confirmation (`3b-recovery-1`, `3b-recovery-2`), and new account password creation (`3c`) with strength rules.
  - 6-digit OTP verification (`3e`) with paste support, countdown resend timer, and error state (`000000`).
  - Profile completion (`3f`) with photo upload, circular zoom/crop modal (`CropPhotoModal`), live `creators.app/<username>` preview, username availability check, and suggestion chips.
- **Website Preview & Customizer (`/onboarding/website` — `3g`):**
  - Live interactive desktop creator website preview (`1a`) reacting in real time to 4 color themes (`Purple`, `Charcoal`, `Orange`, `Red`) and 4 font families (`Geist`, `Figtree`, `DM Sans`, `Urbanist`).

### 2. Bookings Dashboard & Availability (`/home`, `/bookings`, `/bookings/availability`)
- **Persistent App Shell:** Responsive `Creators.app` sidebar (collapsing to a mobile slide-over drawer) with `YOUR WEBSITE`, `OVERVIEW`, `MAIN`, `MORE`, and user profile sections.
- **First-Time Intro (`C0`) & Active Calls (`C1`):** KPI stat cards, `Brands | Fans` toggle, `NEEDS YOUR RESPONSE` cards, `UPCOMING` schedule, dark `Next call` card, and AI agent summary card.
- **Request Details & Decline Flows (`C23`, `C36`, `C32`):** Slide-over details drawer, decline modal with reason pills + optional note + booking link toggle, and green refund toast with `Undo`.
- **Join Window, Live Call & Notifications (`C48`, `C50`, `C49`, `C51`, `C51b`):** 10-minute join window, live call state, call lobby modal, cancel-all confirmation, and floating global call notifications across dashboard pages.
- **Availability & Pricing (`C5`, `C25`, `C26`, `C26b`, `C27`, `C40`–`C42`):** Weekly hours editor with inline 30-minute time slot picker, Copy Hours popover (detecting matching days), October 2026 range calendar for unavailable days with booked-call conflict warnings, booking rules, pricing tab, and unsaved-changes modals.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore the application.
