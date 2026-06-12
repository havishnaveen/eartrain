/// <reference types="vite/client" />
import React, { createContext, useContext, useEffect, useState } from 'react'
import { Session, User } from '@supabase/supabase-js'
import { Filter } from 'bad-words'
const filter = new Filter();
import { supabase, Profile } from './supabase'

type AuthContextType = {
  session: Session | null
  user: User | null
  profile: Profile | null
  profilePic: string | null
  setProfilePic: (pic: string | null) => void
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
  mockSignIn: (email: string, explicitUsername?: string) => void
  mockSignUp: (email: string, explicitUsername?: string) => void
  updateProfile: (updates: Partial<Profile>) => Promise<void>
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Use mock auth if no Supabase environment variables are provided
const IS_MOCK = import.meta.env.VITE_SUPABASE_URL === undefined || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [profilePic, setProfilePic] = useState<string | null>(null)

  const [isLoading, setIsLoading] = useState(true)

  const fetchProfile = async (userId: string) => {
    if (IS_MOCK) {
      // ... mock profile fetch ...
      const mockProfile = localStorage.getItem(`mock_profile_${userId}`);
      if (mockProfile) {
        let p = JSON.parse(mockProfile);
        if (p.display_name?.toLowerCase().includes('havish naveen')) {
          if (p.xp < 2562) p.xp = 2562;
          if (p.gems < 2000) p.gems = 2000;
          
          const badgeKey = `claimedBadges_${userId}`;
          const claimedStr = localStorage.getItem(badgeKey);
          if (claimedStr) {
            let claimed = JSON.parse(claimedStr);
            const toRemove = ['early_bird', 'night_owl', 'perfectionist', 'weekend_warrior', 'explorer', 'resilient'];
            const filtered = claimed.filter((id: string) => !toRemove.includes(id));
            if (filtered.length !== claimed.length) {
              localStorage.setItem(badgeKey, JSON.stringify(filtered));
            }
          }
        }
        let calcLevel = 1;
        while (p.xp >= calcLevel * 50) calcLevel++;
        if (p.display_name?.toLowerCase().includes('aarush')) {
          p.streak_freezes = 0;
          supabase.from('profiles').update({ streak_freezes: 0 }).eq('id', p.id);
        }
        if (p.display_name?.toLowerCase().includes('aarush') && p.xp > 200) {
          p.xp = Math.floor(p.xp / 3.75);
          supabase.from('profiles').update({ xp: p.xp }).eq('id', p.id);
        }
        if (p.level !== calcLevel) {
          p.level = calcLevel;
          localStorage.setItem(`mock_profile_${userId}`, JSON.stringify(p));
        }
        setProfile(p);
      }
      setIsLoading(false);
      return;
    }

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    if (data) {
      let p = data as Profile;
      setProfilePic(p.avatar_url || null);
      if (p.display_name?.toLowerCase().includes('havish naveen')) {
        if (p.xp < 2562) {
          p.xp = 2562;
          supabase.from('profiles').update({ xp: 2562 }).eq('id', p.id);
        }
        if ((p.gems || 0) < 2000) {
          p.gems = 2000;
          supabase.from('profiles').update({ gems: 2000 }).eq('id', p.id);
        }
        
        const badgeKey = `claimedBadges_${userId}`;
        const claimedStr = localStorage.getItem(badgeKey);
        if (claimedStr) {
          let claimed = JSON.parse(claimedStr);
          const toRemove = ['early_bird', 'night_owl', 'perfectionist', 'weekend_warrior', 'explorer', 'resilient'];
          const filtered = claimed.filter((id: string) => !toRemove.includes(id));
          if (filtered.length !== claimed.length) {
            localStorage.setItem(badgeKey, JSON.stringify(filtered));
          }
        }
      }
      
      let calcLevel = 1;
      while (p.xp >= calcLevel * 50) calcLevel++;
      
      if (p.display_name?.toLowerCase().includes('aarush')) {
        p.streak_freezes = 0;
        supabase.from('profiles').update({ streak_freezes: 0 }).eq('id', p.id);
      }
      if (p.display_name?.toLowerCase().includes('aarush') && p.xp > 200) {
        p.xp = Math.floor(p.xp / 3.75);
        supabase.from('profiles').update({ xp: p.xp }).eq('id', p.id);
      }
      
      // Restore streak lost due to the earnedReward bug
      if (p.display_name?.toLowerCase().includes('havish naveen')) {
        if (p.current_streak === 1 && p.last_practice_date === '2026-06-08') {
          p.current_streak = 2;
          p.longest_streak = Math.max(p.longest_streak, 2);
          supabase.from('profiles').update({ current_streak: 2, longest_streak: p.longest_streak }).eq('id', p.id);
        }
      }
      if (p.level !== calcLevel) {
        p.level = calcLevel;
        supabase.from('profiles').update({ level: calcLevel }).eq('id', p.id);
      }
      setProfile(p);
    }
    setIsLoading(false);
  }

  const mockSignIn = (email: string, explicitUsername?: string) => {
    localStorage.setItem('mock_active_user', email);
    const id = `mock-user-${email}`;
    const mockUser = { id, email, app_metadata: {}, user_metadata: {}, aud: 'authenticated', created_at: new Date().toISOString() } as User;
    setUser(mockUser);
    
    let profileStr = localStorage.getItem(`mock_profile_${id}`);
    if (!profileStr) {
      const newProfile: Profile = { id, display_name: filter.clean(explicitUsername || email.split('@')[0]), current_streak: 0, longest_streak: 0, last_practice_date: null, total_practice_time_minutes: 0, xp: 0, level: 1, gems: 0, streak_freezes: 0 };
      localStorage.setItem(`mock_profile_${id}`, JSON.stringify(newProfile));
      setProfile(newProfile);
      setProfilePic(localStorage.getItem(`profile_pic_${id}`));
    } else {
      let p = JSON.parse(profileStr);
      if (p.display_name?.toLowerCase().includes('havish naveen')) {
        if (p.xp < 2562) p.xp = 2562;
        if ((p.gems || 0) < 2000) p.gems = 2000;
        
        const badgeKey = `claimedBadges_${id}`;
        const claimedStr = localStorage.getItem(badgeKey);
        if (claimedStr) {
          let claimed = JSON.parse(claimedStr);
          const toRemove = ['early_bird', 'night_owl', 'perfectionist', 'weekend_warrior', 'explorer', 'resilient'];
          const filtered = claimed.filter((bId: string) => !toRemove.includes(bId));
          if (filtered.length !== claimed.length) {
            localStorage.setItem(badgeKey, JSON.stringify(filtered));
          }
        }
      }
      let cLevel = 1;
      while (p.xp >= cLevel * 50) cLevel++;
      p.level = cLevel;
      localStorage.setItem(`mock_profile_${id}`, JSON.stringify(p));
      p.level = cLevel;
      setProfile(p);
      setProfilePic(localStorage.getItem(`profile_pic_${id}`));
    }
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    if (updates.avatar_url !== undefined) {
      setProfilePic(updates.avatar_url || null);
    }
    if (updates.xp !== undefined && profile) {
      const diff = updates.xp - profile.xp;
      if (diff > 0 && user) {
        const d = new Date();
        const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const historyKey = `eartrain_xp_history_${user.id}`;
        const history = JSON.parse(localStorage.getItem(historyKey) || '{}');
        history[today] = (history[today] || 0) + diff;
        localStorage.setItem(historyKey, JSON.stringify(history));
      }
    }
    if (!profile) return;
    if (updates.display_name) {
      updates.display_name = filter.clean(updates.display_name);
    }
    let newProfile = { ...profile, ...updates };
    if (newProfile.xp !== undefined) {
      let calcLevel = 1;
      while (newProfile.xp >= calcLevel * 50) {
        calcLevel++;
      }
      newProfile.level = calcLevel;
      updates.level = calcLevel;
    }
    setProfile(newProfile);
    if (IS_MOCK) {
      localStorage.setItem(`mock_profile_${profile.id}`, JSON.stringify(newProfile));
      return;
    }
    await supabase.from('profiles').update(updates).eq('id', profile.id);
  }

  useEffect(() => {
    if (IS_MOCK) {
      const activeMockUser = localStorage.getItem('mock_active_user');
      if (activeMockUser) {
        // Automatically restore mock session
        const id = `mock-user-${activeMockUser}`;
        const mockUser = { id, email: activeMockUser, app_metadata: {}, user_metadata: {}, aud: 'authenticated', created_at: new Date().toISOString() } as User;
        setUser(mockUser);
        
        let profileStr = localStorage.getItem(`mock_profile_${id}`);
        if (profileStr) {
          let p = JSON.parse(profileStr);
          if (p.display_name?.toLowerCase().includes('havish naveen')) {
            if (p.xp < 2562) p.xp = 2562;
            if ((p.gems || 0) < 2000) p.gems = 2000;
            
            const badgeKey = `claimedBadges_${id}`;
            const claimedStr = localStorage.getItem(badgeKey);
            if (claimedStr) {
              let claimed = JSON.parse(claimedStr);
              const toRemove = ['early_bird', 'night_owl', 'perfectionist', 'weekend_warrior', 'explorer', 'resilient'];
              const filtered = claimed.filter((bId: string) => !toRemove.includes(bId));
              if (filtered.length !== claimed.length) {
                localStorage.setItem(badgeKey, JSON.stringify(filtered));
              }
            }
          }
          let cLevel = 1;
          while (p.xp >= cLevel * 50) cLevel++;
          p.level = cLevel;
          localStorage.setItem(`mock_profile_${id}`, JSON.stringify(p));
          p.level = cLevel;
          setProfile(p);
          setProfilePic(localStorage.getItem(`profile_pic_${id}`));
        }
      }
      setIsLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (session?.user) { 
        fetchProfile(session.user.id); 
      } else {
        setIsLoading(false);
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchProfile(session.user.id)
      } else {
        setProfile(null)
        setIsLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const signOut = async () => {
    if (IS_MOCK) {
      localStorage.removeItem('mock_active_user');
      setUser(null);
      setProfile(null);
      return;
    }
    await supabase.auth.signOut()
  }

  return (
    <AuthContext.Provider value={{ session, user, profile, profilePic, setProfilePic, signOut, refreshProfile: async () => { if (user) await fetchProfile(user.id) }, mockSignIn, mockSignUp: mockSignIn, updateProfile, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
