# Project State

## Core Architecture
- **Framework:** React + Vite
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Backend & Auth:** Supabase (Database, Authentication)
- **Routing:** `react-router-dom` (recently restored for exercises and lessons)
- **State Management:** Local storage for offline/temporary persistence (`eartrain_active_stage`, etc.) and a global context `useAuth.tsx` for managing the user profile, XP, and streak data.
- **Charts:** Recharts for data visualization (Progress Tab).
- **Icons:** `lucide-react`
- **Animations:** `framer-motion`

## Crucial Rules
- **Aesthetics & Theming:** We strictly enforce an **orange/white theme** in light mode. There should be absolutely no white text in light mode against white backgrounds. All generic placeholder colors (like indigo, cyan, blue) have been explicitly purged and replaced with vibrant, dynamic orange/amber equivalents to maintain a premium feel.
- **Micro-Animations:** Heavy reliance on hover effects, dynamic borders, and subtle glowing/shadows. No static "simple" layouts.
- **State Persistence:** Local storage caches must be accurately kept in sync with Supabase backend updates (when the user is authenticated).

## Current Status
- **Recently Completed:**
  1. We completely removed hardcoded XP "nerfs" targeted at specific user profiles that were artificially preventing the All-Time Leaderboard from updating accurately.
  2. We audited and fixed all exercise and lesson play buttons that were incorrectly styled as indigo/cyan/blue in light mode. They now correctly align with the orange/amber design system.
  3. We restored `react-router-dom` links for Exercises and Lessons (`/exercises/:id`, `/lessons/:id`) so that browser history and the back button function seamlessly.
  4. Fixed a visual bug in the Overall Growth chart where the left Y-axis was truncating higher value numerals (e.g., cutting off the first digit of values like 1000+) due to an improperly configured negative left margin.
- **Current Feature:** Preparation for conversation context migration. We are ensuring the application is perfectly stable for the upcoming demonstration.

## Known Issues
- **Leaderboard Realtime Sync:** We need to double-check if the leaderboard correctly syncs other users' live XP updates via Supabase realtime subscriptions, or if it strictly relies on a manual refresh to pull new DB values.
- **Mobile Navigation Parity:** The `MobileSelectionView.tsx` component does not yet have a dedicated "Lessons" tab integrated into its bottom navigation bar, unlike the desktop layout.
