import { Trophy, Flame, Gem, Shield, TrendingUp, BarChart2, Target, Check, Lock, Award, Crown, Zap, Star, Music, Sparkles, Moon, Sun, Coffee, CalendarDays, Store } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useAuth } from "@/lib/useAuth";
import { supabase, type Profile } from "@/lib/supabase";
import { motion } from "framer-motion";
import { getRankForXP } from "@/lib/ranks";

import { AuthModal } from "./AuthModal";
import { GemShopModal } from "./GemShopModal";

import { useState, useEffect } from "react";
import { toast } from "sonner";

export function ProgressTab() {
  const { user, profile, updateProfile, profilePic } = useAuth();
  const [claimedBadges, setClaimedBadges] = useState<string[]>([]);
  const [isGemShopOpen, setIsGemShopOpen] = useState(false);
  const [leaderboard, setLeaderboard] = useState<Profile[]>([]);
  const [timeRange, setTimeRange] = useState<"7d"|"30d"|"60d"|"90d"|"1y"|"all">("7d");

  const getGraphData = () => {
    const data = [];
    const days = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : timeRange === "60d" ? 60 : timeRange === "90d" ? 90 : timeRange === "1y" ? 365 : 730;
    const interval = Math.max(1, Math.floor(days / (timeRange === "7d" ? 7 : 10)));
    const userCreatedAt = user?.created_at ? new Date(user.created_at).getTime() : new Date().getTime() - 86400000;
    
    let xpHistory: any = {};
    if (user) {
      xpHistory = JSON.parse(localStorage.getItem(`eartrain_xp_history_${user.id}`) || '{}');
    }
    
    // Build a cumulative array backwards starting from today's actual total XP
    let currentCumulativeXP = profile?.xp || 0;
    const historicalDataPoints = [];
    
    for (let i = 0; i <= days; i++) {
       const d = new Date();
       d.setDate(d.getDate() - i);
       
       const dateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
       const dailyXpGained = xpHistory[dateKey] || 0;
       
       historicalDataPoints.push({
         daysAgo: i,
         date: d,
         cumulativeXP: currentCumulativeXP,
         dailyXpGained: dailyXpGained
       });
       
       currentCumulativeXP -= dailyXpGained;
       if (currentCumulativeXP < 0) currentCumulativeXP = 0;
    }
    
    // Reverse the array to go oldest to newest
    historicalDataPoints.reverse();

    const points = [];
    for (let i = days; i >= 0; i -= interval) {
      if (i > 0 && i < interval) points.push(0);
      else points.push(i);
    }
    if (points[points.length - 1] !== 0) points.push(0);
    
    const uniquePoints = [...new Set(points)].sort((a,b) => b - a);

    for (let i of uniquePoints) {
      const p = historicalDataPoints.find(dp => dp.daysAgo === i);
      if (!p) continue;
      
      // Don't show data before account creation
      if (p.date.getTime() < userCreatedAt - 86400000) continue;
      
      const label = timeRange === "7d" ? p.date.toLocaleDateString("en-US", {weekday: "short"}) : p.date.toLocaleDateString("en-US", {month: "short", day: "numeric"});
      data.push({
        day: label,
        xp: p.cumulativeXP,
        exercises: Math.ceil(p.cumulativeXP / 15)
      });
    }
    
    return data;
  };

  useEffect(() => {
    if (user) {
      setClaimedBadges(JSON.parse(localStorage.getItem(`claimedBadges_${user.id}`) || '[]'));
    }
  }, [user]);

  useEffect(() => {
    if (!profile) return;
        const fetchLeaderboard = async () => {
      const isMock = import.meta.env.VITE_SUPABASE_URL === undefined || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co';
      if (isMock) {
        // If mock, just show the user and a fake bot
        setLeaderboard([
          profile,
          
        ].sort((a, b) => b.xp - a.xp));
        return;
      }

      try {
        const { data, error } = await supabase.from('profiles').select('*').order('xp', { ascending: false }).limit(10);
        if (data && data.length > 0 && !error) {
          setLeaderboard(data as Profile[]);
        } else {
          setLeaderboard([profile]); // Only show current user if no other data
        }
      } catch (e) {
        setLeaderboard([profile]);
      }
    };
    fetchLeaderboard();
  }, [profile]);

  const claimBadge = (badgeId: string, gems: number) => {
    if (claimedBadges.includes(badgeId) || !profile || !user) return;
    const newClaimed = [...claimedBadges, badgeId];
    setClaimedBadges(newClaimed);
    localStorage.setItem(`claimedBadges_${user.id}`, JSON.stringify(newClaimed));
    updateProfile({ gems: profile.gems + gems });
    toast.success(`Badge Claimed! +${gems} Gems`, { icon: <Gem className="text-emerald-500" /> });
  };

  if (!user || !profile) {
    return (
      <div className="text-center py-20 animate-in fade-in">
        <BarChart2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h3 className="text-xl font-bold text-foreground mb-2">Track Your Progress</h3>
        <p className="text-muted-foreground mb-6">Sign in to track your progress, earn achievements, and build your streak.</p>
        <AuthModal customTrigger={<Button variant="premium" className="px-8">Sign In</Button>} />
      </div>
    );
  }

  // Level Logic
  const currentXP = profile.xp;
  let calcLevel = 1;
  while (currentXP >= calcLevel * 50) calcLevel++;
  
  const levelStartXP = (calcLevel - 1) * 50;
  const xpIntoLevel = currentXP - levelStartXP;
  const xpForNextLevel = 50;
  const xpProgress = Math.min(100, Math.max(0, (xpIntoLevel / xpForNextLevel) * 100));
  const currentRank = getRankForXP(currentXP);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl mx-auto pb-20">
      
      {/* Top XP Card */}
      <Card className="p-8 mb-8 border border-orange-200 dark:border-orange-500/20 relative overflow-hidden shadow-2xl transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-amber-50 dark:hidden" />
        <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-red-900/60 to-orange-950/40 hidden dark:block" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 to-amber-400 dark:from-orange-500/40 dark:to-amber-500/20" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-center gap-6">
          <div className="flex items-center gap-8">
            <div className="text-foreground dark:text-white text-center flex-shrink-0">
              <div className="text-5xl font-extrabold font-serif text-orange-500 dark:text-orange-400 drop-shadow-sm">{calcLevel}</div>
              <div className="text-[10px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest mt-1">Level</div>
            </div>
            
            <div className="h-12 w-px bg-orange-200 dark:bg-white/10 hidden sm:block" />
            
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg bg-white dark:bg-black/40 border border-orange-200 dark:border-white/10 ${currentRank.color} ${currentRank.darkColor}`}>
                <currentRank.icon className="w-8 h-8 drop-shadow-sm" />
              </div>
              <div>
                <div className="text-sm text-orange-800 dark:text-white/80 font-bold mb-1 uppercase tracking-widest">{currentRank.name} Rank</div>
                <div className="text-3xl font-bold text-orange-950 dark:text-white flex items-center gap-3 drop-shadow-md">
                  {profile.xp.toLocaleString()} XP
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-300 font-bold border border-orange-500/20">
              <Gem className="w-5 h-5" /> {profile.gems}
            </div>
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300 font-bold border border-amber-500/20">
              <Shield className="w-5 h-5" /> {profile.streak_freezes}
            </div>
          </div>
        </div>
        
        <div className="mt-10 mb-3 flex justify-between text-xs text-orange-700 dark:text-white/80 font-bold uppercase tracking-wider relative z-10">
          <span>{xpIntoLevel} / {xpForNextLevel} XP</span>
          <span>Level {calcLevel + 1}</span>
        </div>
        <div className="h-3 w-full bg-orange-950/20 dark:bg-black/80 border border-orange-900/30 dark:border-black rounded-full overflow-hidden mb-8 shadow-inner relative z-10">
          <div className="h-full bg-orange-500 rounded-full" style={{ width: `${xpProgress}%` }}></div>
        </div>
        
        <button onClick={() => setIsGemShopOpen(true)} className="relative z-10 w-full py-4 rounded-xl bg-white/60 dark:bg-black/20 backdrop-blur-md border border-orange-200 dark:border-orange-500/20 text-orange-800 dark:text-white hover:bg-white/80 dark:hover:bg-black/30 transition-all text-sm font-bold flex items-center justify-center gap-2 group shadow-xl">
          <Store className="w-5 h-5 group-hover:text-brandOrange transition-colors" /> Open Gem Shop
        </button>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          
          {/* Practice Streak Card */}
          <Card className="p-8 relative overflow-hidden shadow-2xl border border-orange-200 dark:border-yellow-500/20 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-50 dark:hidden" />
            <div className="absolute inset-0 bg-gradient-to-br from-orange-950 via-amber-900/60 to-yellow-950/40 hidden dark:block" />
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 to-amber-300" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8 text-orange-950 dark:text-white font-serif text-2xl font-bold drop-shadow-md">
                <Flame className="w-6 h-6 text-orange-500 dark:text-orange-300" /> Practice Streak
              </div>
            <div className="grid grid-cols-2 gap-6 relative z-10">
              <div className="bg-white/60 dark:bg-black/20 backdrop-blur-sm border border-orange-200 dark:border-white/10 rounded-2xl p-6 text-center shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-orange-400/50 dark:bg-yellow-400/50"></div>
                <div className="text-7xl font-serif font-black text-orange-600 dark:text-white mb-4 tracking-tighter drop-shadow-md">{profile.current_streak}</div>
                <div className="text-sm text-orange-700 dark:text-white/80 font-bold uppercase mb-3">Current Streak</div>
              </div>
              <div className="bg-white/60 dark:bg-black/20 backdrop-blur-sm border border-orange-200 dark:border-white/10 rounded-2xl p-6 text-center shadow-xl">
                <div className="text-7xl font-serif font-black text-amber-600 dark:text-white mb-4 tracking-tighter drop-shadow-md">{profile.longest_streak}</div>
                <div className="text-sm text-orange-700 dark:text-white/80 font-bold uppercase mb-3">Best Streak</div>
              </div>
            </div>
            <p className="text-center mt-6 text-sm text-orange-700 dark:text-white/90 font-bold relative z-10">Practice today to keep your {profile.current_streak}-day streak alive! 🔥</p>
            </div>
          </Card>

          {/* Overall Growth Card */}
          <Card className="p-8 relative overflow-hidden shadow-2xl border border-orange-200 dark:border-red-500/20 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-rose-50 dark:hidden" />
            <div className="absolute inset-0 bg-gradient-to-br from-rose-950 via-red-950/60 to-orange-950/40 hidden dark:block" />
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 to-rose-400 dark:from-red-500/30 dark:to-orange-500/10" />
            <div className="relative z-10 flex items-center gap-3 mb-8 text-orange-950 dark:text-white font-serif text-2xl font-bold drop-shadow-md">
              <TrendingUp className="w-6 h-6 text-orange-500 dark:text-white" /> Overall Growth
            </div>
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-8 text-center flex flex-col items-center border border-orange-200 dark:border-white/10 shadow-xl bg-white/60 dark:bg-black/20 backdrop-blur-md hover:bg-white/80 dark:hover:bg-black/30 transition-colors">
                <div className="w-16 h-16 rounded-full bg-orange-500/10 dark:bg-white/10 flex items-center justify-center mb-4 border border-orange-400/30 dark:border-white/20">
                  <Flame className="w-8 h-8 text-orange-500 dark:text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-1 text-orange-950 dark:text-white">{profile.current_streak} Days</h3>
                <p className="text-orange-600 dark:text-white/80 font-bold uppercase text-xs">Current Streak</p>
              </Card>
              
              <Card className="p-8 text-center flex flex-col items-center border border-orange-200 dark:border-white/10 shadow-xl bg-white/60 dark:bg-black/20 backdrop-blur-md hover:bg-white/80 dark:hover:bg-black/30 transition-colors">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 dark:bg-white/10 flex items-center justify-center mb-4 border border-amber-400/30 dark:border-white/20">
                  <Trophy className="w-8 h-8 text-amber-500 dark:text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-1 text-orange-950 dark:text-white">{profile.xp.toLocaleString()} XP</h3>
                <p className="text-amber-600 dark:text-white/80 font-bold uppercase text-xs">Total Experience</p>
              </Card>

              <Card className="p-8 text-center flex flex-col items-center border border-orange-200 dark:border-white/10 shadow-xl bg-white/60 dark:bg-black/20 backdrop-blur-md hover:bg-white/80 dark:hover:bg-black/30 transition-colors">
                <div className="w-16 h-16 rounded-full bg-rose-500/10 dark:bg-white/10 flex items-center justify-center mb-4 border border-rose-400/30 dark:border-white/20">
                  <Target className="w-8 h-8 text-rose-500 dark:text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-1 text-orange-950 dark:text-white">Level {profile.level}</h3>
                <p className="text-rose-600 dark:text-white/80 font-bold uppercase text-xs">Current Rank</p>
              </Card>
            </div>
            <div className="flex flex-wrap items-center gap-2 mb-6 relative z-10 bg-black/5 dark:bg-white/5 p-1.5 rounded-xl w-max">
              {[
                { id: "7d", label: "7 Days" },
                { id: "30d", label: "30 Days" },
                { id: "60d", label: "60 Days" },
                { id: "90d", label: "90 Days" },
                { id: "1y", label: "1 Year" },
                { id: "all", label: "All Time" }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setTimeRange(t.id as any)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${timeRange === t.id ? 'bg-white dark:bg-orange-500 text-orange-600 dark:text-white shadow-sm' : 'text-orange-900/60 dark:text-white/50 hover:text-orange-900 dark:hover:text-white'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="relative z-10 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={getGraphData()} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorEx" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888', fontWeight: 600}} dy={10} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888', fontWeight: 600}} dx={-10} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888', fontWeight: 600}} dx={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff', fontWeight: 'bold' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#888' }} />
                  <Area yAxisId="left" type="monotone" dataKey="xp" name="Total XP Gained" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorXp)" />
                  <Area yAxisId="right" type="monotone" dataKey="exercises" name="Exercises Completed" stroke="#fbbf24" strokeWidth={3} fillOpacity={1} fill="url(#colorEx)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Leaderboard Card */}
        <Card className="p-8 relative overflow-hidden shadow-2xl border border-orange-200 dark:border-amber-500/20 transition-all duration-300 flex flex-col">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-amber-50 dark:hidden" />
          <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-yellow-950/60 to-orange-950/40 hidden dark:block" />
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-yellow-400 dark:from-amber-500/30 dark:to-yellow-500/10" />
          
          <div className="relative z-10 flex items-center justify-between mb-8">
            <div className="flex items-center gap-3 text-orange-950 dark:text-white font-serif text-2xl font-bold drop-shadow-md">
              <Trophy className="w-6 h-6 text-amber-500 dark:text-white" /> All-Time Leaderboard
            </div>
          </div>

          <div className="relative z-10 flex-1 space-y-3">
            {leaderboard.map((lbProfile, idx) => {
              const isCurrentUser = lbProfile.id === profile.id;
              const rankData = getRankForXP(lbProfile.xp);
              
              return (
                <div key={lbProfile.id + idx} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${isCurrentUser ? 'bg-amber-100/50 dark:bg-amber-500/10 border-amber-300 dark:border-amber-500/30 shadow-md scale-[1.02]' : 'bg-white/40 dark:bg-black/20 border-orange-200 dark:border-white/5 hover:bg-white/60 dark:hover:bg-black/30'}`}>
                  <div className="flex items-center gap-4">
                    <div className="font-black text-lg text-orange-800/50 dark:text-white/30 w-6 text-center">
                      #{idx + 1}
                    </div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white dark:bg-white/5 border border-orange-100 dark:border-white/10 shadow-sm overflow-hidden ${rankData.color} ${rankData.darkColor}`}>
                      {(() => {
                        const pic = lbProfile.id === profile?.id ? profilePic : localStorage.getItem(`profile_pic_${lbProfile.id}`);
                        if (pic) return <img src={pic} alt="Profile" className="w-full h-full object-cover" />;
                        return <rankData.icon className="w-5 h-5" />;
                      })()}
                    </div>
                    <div>
                      <div className={`font-bold text-base ${isCurrentUser ? 'text-amber-900 dark:text-amber-400' : 'text-orange-950 dark:text-white'}`}>
                        {lbProfile.display_name || 'Anonymous'}
                        {isCurrentUser && <span className="ml-2 text-[10px] uppercase tracking-wider bg-amber-500 text-white px-2 py-0.5 rounded-full">You</span>}
                      </div>
                      <div className="text-xs font-semibold text-orange-700/60 dark:text-white/50">{rankData.name} • Lvl {lbProfile.level}</div>
                    </div>
                  </div>
                  <div className="font-bold text-orange-900 dark:text-white tabular-nums tracking-tight">
                    {lbProfile.xp.toLocaleString()} <span className="text-orange-500/60 dark:text-white/40 text-xs">XP</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Achievements Card */}
      <Card className="mt-8 p-8 relative overflow-hidden shadow-2xl border border-orange-200 dark:border-rose-500/20 transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 to-orange-50 dark:hidden" />
        <div className="absolute inset-0 bg-gradient-to-br from-rose-950/50 via-orange-950/40 to-yellow-950/30 hidden dark:block" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-400 to-orange-400 dark:from-rose-500/30 dark:to-orange-500/10" />
        <div className="relative z-10 flex items-center justify-between mb-8">
          <div className="flex items-center gap-3 text-orange-950 dark:text-white font-serif text-2xl font-bold drop-shadow-md">
            <Award className="w-6 h-6 text-rose-500 dark:text-orange-400" /> Achievements & Badges
          </div>
          <div className="text-sm font-bold text-orange-700 dark:text-white/60">
            Earn Gems to buy Streak Freezes!
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { id: 'first_blood', name: 'First Notes', desc: 'Earn 50 XP', gems: 10, unlocked: profile.xp >= 50, icon: Music },
            { id: 'streak_3', name: 'Committed', desc: 'Reach a 3-day streak', gems: 15, unlocked: profile.longest_streak >= 3, icon: Flame },
            { id: 'streak_7', name: 'Unstoppable', desc: 'Reach a 7-day streak', gems: 25, unlocked: profile.longest_streak >= 7, icon: Zap },
            { id: 'level_5', name: 'Intermediate Ear', desc: 'Reach Level 5', gems: 20, unlocked: profile.level >= 5, icon: Target },
            { id: 'xp_1000', name: 'Veteran', desc: 'Earn 1000 total XP', gems: 20, unlocked: profile.xp >= 1000, icon: Trophy },
            { id: 'level_10', name: 'Master Pitch', desc: 'Reach Level 10', gems: 30, unlocked: profile.level >= 10, icon: Crown },
            { id: 'streak_14', name: 'Fortnight', desc: 'Reach a 14-day streak', gems: 40, unlocked: profile.longest_streak >= 14, icon: CalendarDays },
            { id: 'xp_5000', name: 'Maestro', desc: 'Earn 5000 total XP', gems: 50, unlocked: profile.xp >= 5000, icon: Star },
            { id: 'perfect_pitch', name: 'Perfect Pitch', desc: 'Get 100% on 5 exercises', gems: 50, unlocked: false, icon: Sparkles },
            { id: 'night_owl', name: 'Night Owl', desc: 'Practice after 10 PM', gems: 15, unlocked: false, icon: Moon },
            { id: 'early_bird', name: 'Early Bird', desc: 'Practice before 8 AM', gems: 15, unlocked: false, icon: Sun },
            { id: 'weekend_warrior', name: 'Weekend Warrior', desc: 'Practice on Saturday and Sunday', gems: 20, unlocked: false, icon: Coffee },
          ].map(badge => {
            const isClaimed = claimedBadges.includes(badge.id);
            const isUnlocked = badge.unlocked;
            const Icon = badge.icon;

            return (
              <div key={badge.id} className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${isClaimed ? 'bg-emerald-500/10 border-emerald-500/30 dark:bg-emerald-500/10 dark:border-emerald-500/20' : isUnlocked ? 'bg-orange-500/10 border-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.15)] scale-105 z-20' : 'bg-white/40 dark:bg-black/20 border-border opacity-70 grayscale'}`}>
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isClaimed ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : isUnlocked ? 'bg-orange-500/20 text-orange-600 dark:text-orange-400' : 'bg-gray-200 dark:bg-white/10 text-gray-500 dark:text-white/40'}`}>
                      {isClaimed ? <Check className="w-5 h-5" /> : isUnlocked ? <Icon className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                    </div>
                    <div className="flex items-center gap-1 text-sm font-bold text-orange-600 dark:text-orange-300">
                      <Gem className="w-3.5 h-3.5" /> {badge.gems}
                    </div>
                  </div>
                  <h4 className={`font-bold mb-1 ${isClaimed ? 'text-emerald-800 dark:text-emerald-100' : isUnlocked ? 'text-orange-950 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{badge.name}</h4>
                  <p className={`text-xs mb-4 ${isClaimed ? 'text-emerald-700/80 dark:text-emerald-200/70' : isUnlocked ? 'text-orange-800/80 dark:text-orange-100/70' : 'text-gray-500'}`}>{badge.desc}</p>
                </div>
                
                {isClaimed ? (
                  <div className="w-full py-2 text-center text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Claimed</div>
                ) : isUnlocked ? (
                  <Button variant="premium" size="sm" onClick={() => claimBadge(badge.id, badge.gems)} className="w-full shadow-md font-bold tracking-wide">
                    Claim Reward
                  </Button>
                ) : (
                  <div className="w-full py-2 text-center text-xs font-bold text-gray-400 uppercase tracking-wider">Locked</div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {isGemShopOpen && <GemShopModal onClose={() => setIsGemShopOpen(false)} />}
    </motion.div>
  );
}
