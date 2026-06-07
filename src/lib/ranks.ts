import { Star, Shield, Medal, Trophy, Crown, Gem, Flame, Zap, Award, Target, Key, Compass, Music, Heart, Sun, Feather, Eye, Diamond, Hexagon } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Rank = {
  id: string;
  name: string;
  minXP: number;
  icon: LucideIcon;
  color: string;
  darkColor: string;
};

export const RANKS: Rank[] = [
  { id: "novice", name: "Novice", minXP: 0, icon: Star, color: "text-slate-400", darkColor: "dark:text-slate-500" },
  { id: "beginner", name: "Beginner", minXP: 50, icon: Shield, color: "text-slate-500", darkColor: "dark:text-slate-400" },
  { id: "amateur", name: "Amateur", minXP: 150, icon: Target, color: "text-zinc-600", darkColor: "dark:text-zinc-300" },
  { id: "apprentice", name: "Apprentice", minXP: 300, icon: Compass, color: "text-emerald-500", darkColor: "dark:text-emerald-400" },
  { id: "learner", name: "Learner", minXP: 500, icon: Key, color: "text-emerald-600", darkColor: "dark:text-emerald-300" },
  { id: "enthusiast", name: "Enthusiast", minXP: 750, icon: Heart, color: "text-rose-500", darkColor: "dark:text-rose-400" },
  { id: "scholar", name: "Scholar", minXP: 1000, icon: Eye, color: "text-blue-500", darkColor: "dark:text-blue-400" },
  { id: "adept", name: "Adept", minXP: 1500, icon: Zap, color: "text-blue-600", darkColor: "dark:text-blue-300" },
  { id: "musician", name: "Musician", minXP: 2000, icon: Music, color: "text-indigo-500", darkColor: "dark:text-indigo-400" },
  { id: "performer", name: "Performer", minXP: 3000, icon: Feather, color: "text-violet-500", darkColor: "dark:text-violet-400" },
  { id: "specialist", name: "Specialist", minXP: 4000, icon: Hexagon, color: "text-purple-500", darkColor: "dark:text-purple-400" },
  { id: "expert", name: "Expert", minXP: 5000, icon: Award, color: "text-fuchsia-500", darkColor: "dark:text-fuchsia-400" },
  { id: "professional", name: "Professional", minXP: 6500, icon: Medal, color: "text-pink-500", darkColor: "dark:text-pink-400" },
  { id: "virtuoso", name: "Virtuoso", minXP: 8000, icon: Flame, color: "text-orange-500", darkColor: "dark:text-orange-400" },
  { id: "master", name: "Master", minXP: 10000, icon: Trophy, color: "text-amber-500", darkColor: "dark:text-yellow-400" },
  { id: "grandmaster", name: "Grandmaster", minXP: 15000, icon: Gem, color: "text-cyan-500", darkColor: "dark:text-cyan-400" },
  { id: "maestro", name: "Maestro", minXP: 20000, icon: Crown, color: "text-yellow-600", darkColor: "dark:text-yellow-300" },
  { id: "prodigy", name: "Prodigy", minXP: 30000, icon: Diamond, color: "text-sky-500", darkColor: "dark:text-sky-400" },
  { id: "legend", name: "Legend", minXP: 50000, icon: Sun, color: "text-amber-600", darkColor: "dark:text-amber-300" },
  { id: "oracle", name: "Oracle", minXP: 100000, icon: Crown, color: "text-orange-600", darkColor: "dark:text-orange-300" },
];

export function getRankForXP(xp: number): Rank {
  let currentRank = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.minXP) {
      currentRank = rank;
    } else {
      break;
    }
  }
  return currentRank;
}

export function getNextRank(xp: number): Rank | null {
  for (const rank of RANKS) {
    if (rank.minXP > xp) {
      return rank;
    }
  }
  return null;
}
