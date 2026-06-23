import { Flame, Award } from "lucide-react"
import { useAuth } from "@/lib/useAuth"
import { AuthModal } from "../AuthModal"
import { Logo } from "../Logo"
import { SettingsMenu } from "../SettingsMenu"
import { BadgesModal } from "../BadgesModal"
import { getEffectiveStreak } from "@/lib/streak"
import { getUnclaimedBadgesCount } from "@/lib/badges"
import { useState, useEffect, useRef } from "react"
import { toast } from "sonner"

export function MobileHeader() {
  const { user, profile } = useAuth()
  const [isBadgesModalOpen, setIsBadgesModalOpen] = useState(false)
  const [unclaimedCount, setUnclaimedCount] = useState(0)
  const lastToastCount = useRef(-1)

  useEffect(() => {
    const updateCount = () => {
      if (user && profile && !isBadgesModalOpen) {
        const claimedStr = localStorage.getItem(`claimedBadges_${user.id}`);
        const claimedBadges = claimedStr ? JSON.parse(claimedStr) : [];
        const count = getUnclaimedBadgesCount(profile, claimedBadges);
        setUnclaimedCount(count);
        
        if (count > 0 && count !== lastToastCount.current) {
          lastToastCount.current = count;
          toast.success(`You have ${count} unclaimed badge${count > 1 ? 's' : ''}!`, {
            icon: '🏆',
            description: 'Click the badges icon to claim your gems!',
            duration: 6000,
            action: {
              label: 'View',
              onClick: () => setIsBadgesModalOpen(true)
            }
          });
        }
      } else if (user && profile) {
        const claimedStr = localStorage.getItem(`claimedBadges_${user.id}`);
        const claimedBadges = claimedStr ? JSON.parse(claimedStr) : [];
        setUnclaimedCount(getUnclaimedBadgesCount(profile, claimedBadges));
      }
    };
    updateCount();
    window.addEventListener('syncDataUpdate', updateCount);
    return () => window.removeEventListener('syncDataUpdate', updateCount);
  }, [user, profile, isBadgesModalOpen]);

  return (
    <header className="border-b border-border bg-background/90 backdrop-blur sticky top-0 z-50 transition-colors">
      <div className="px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo className="w-8 h-8" />
        </div>
        
        <div className="flex items-center gap-3">
          {user && profile && (
            <>
              <button 
                onClick={() => setIsBadgesModalOpen(true)}
                className="relative flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/50 text-orange-600 dark:text-orange-500 shadow-sm"
              >
                <Award className="w-4 h-4" />
                {(() => {
                  if (unclaimedCount > 0) {
                    return (
                      <div className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 bg-amber-500 text-white text-[9px] font-black rounded-full shadow-sm animate-pulse border-2 border-white dark:border-[#050608]">
                        {unclaimedCount > 9 ? '9+' : unclaimedCount}
                      </div>
                    );
                  }
                  return null;
                })()}
              </button>
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/50">
                <Flame className="w-4 h-4 text-orange-600 dark:text-orange-500" />
                <span className="text-xs font-extrabold text-orange-600 dark:text-orange-500">{getEffectiveStreak(profile)}</span>
              </div>
            </>
          )}

          {user ? (
            <SettingsMenu />
          ) : (
            <AuthModal customTrigger={<button className="px-3 py-1.5 text-xs font-bold bg-orange-500 text-white rounded-lg">Sign In</button>} />
          )}
        </div>
      </div>
      {isBadgesModalOpen && profile && (
        <BadgesModal profile={profile} onClose={() => setIsBadgesModalOpen(false)} />
      )}
    </header>
  )
}
