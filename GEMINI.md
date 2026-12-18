# Creators.app — Workspace Rules (`GEMINI.md`)

## Project Overview
Next.js (App Router, TypeScript, Tailwind CSS) implementation of the **Creators.app** login, creator onboarding, website preview/customizer, and 1:1 call bookings flows based on the assignment Figma specification.

## Design Fidelity & Tokens
Match the Figma design closely in layout, spacing, proportions, states, and microcopy:
- **Canvas & Surfaces:** `#FFFFFF` primary canvas/modal surface, `#F4F4F5` / `#F7F7F8` subtle pills and containers, `#0D0D10` / `#18171D` dark hero and next-call cards, `1px solid #E4E4E7` borders.
- **Brand & Actions:** `#18171D` primary dark CTA, `#592EFF` brand purple accent (profile completion active step, website customizer CTA, preview accents), `#E5E7EB` / `#EAEAEF` disabled controls.
- **Semantic Colors:** `#DB332E` form validation & error borders, `#D94848` destructive/live call actions, `#2E9260` / `#12633A` success toasts & join-window pills, `#FEF3C7` / `#FFF7ED` amber warning & response-deadline badges.
- **Typography:** `Geist` (`400`, `500`, `600`) as primary UI/heading font; `Inter` (`400`, `500`, `600`) for control labels and `12px` validation messages; `Figtree`, `DM Sans`, and `Urbanist` loaded for the website customizer font picker.
- **Radii & Elevation:** `8px`–`10px` buttons/inputs (`40px` Bookings buttons, `48px` auth buttons), `12px`–`16px` cards, `18px` modals with `0 8px 24px rgba(0, 0, 0, 0.20)`.

## UI Craft Standards
- Build clean, human-crafted interfaces: crisp 1px borders, balanced padding, aligned baselines, consistent icon stroke widths (`1.5px`–`1.75px`), and authentic typography.
- Avoid generic decorative gradients, heavy drop shadows, neon glows, or extra UI chrome not present in the Figma design.
- Implement full interactive states (default, hover, focus, filled, disabled, loading, empty, error, toast, modal, and side-drawer transitions).

## Responsive Behavior
- Preserve exact Figma desktop composition at `1280px–1440px+`.
- Adapt cleanly across tablet (`<1024px`) and mobile (`<768px`, down to `375px`):
  - Persistent `Creators.app` sidebar collapses into a slide-over drawer with a mobile top bar.
  - Multi-column KPI grids, split booking layouts, and customizer columns stack gracefully without horizontal overflow.
  - Modals and side panels adapt cleanly to mobile viewports with accessible close/back controls.

## Code & Git Discipline
- Keep TypeScript strictly typed (no `any`), components small and modular under `src/components/`, shared state/context in `src/context/`, and seed data/types in `src/data/` and `src/types/`.
- Commit logical milestones incrementally with clear, descriptive commit messages.
- Verify `npm run build` and `npm run lint` pass before final commits and deployment.
