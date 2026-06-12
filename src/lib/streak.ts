import { Profile } from "./supabase";

export function getEffectiveStreak(profile: Profile): number {
  if (!profile.last_practice_date) return 0;
  
  // Use local timezone dates to avoid UTC offset issues
  const today = new Date();
  const todayStr = new Date(today.getTime() - (today.getTimezoneOffset() * 60000)).toISOString().split('T')[0];
  
  const lastPractice = profile.last_practice_date;
  
  if (todayStr === lastPractice) {
    return profile.current_streak;
  }
  
  const todayDate = new Date(todayStr);
  const lastDate = new Date(lastPractice);
  
  const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays > 1) {
    if (profile.streak_freezes && diffDays <= profile.streak_freezes + 1) {
      return profile.current_streak;
    }
    return 0;
  }
  
  return profile.current_streak;
}
