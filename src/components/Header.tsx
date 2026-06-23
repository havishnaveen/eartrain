import { Headphones, Flame, Award } from "lucide-react"
import { useAuth } from "@/lib/useAuth"
import { AuthModal } from "./AuthModal"
import { Logo } from "./Logo"
import { SettingsMenu } from "./SettingsMenu"
import { BadgesModal } from "./BadgesModal"
import { getUnclaimedBadgesCount } from "@/lib/badges"
import { useState, useEffect, useRef } from "react"
import { toast } from "sonner"

export function Header() {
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
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group">
          <Logo className="w-10 h-10 group-hover:scale-105 transition-transform" />
          <h1 className="text-2xl font-serif font-bold text-foreground leading-tight tracking-tight hidden sm:block">EarTrain</h1>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <Headphones className="w-4 h-4" />
            Use headphones
          </div>
          
          {user && profile && (
            <>
              <button 
                id="tour-badges"
                onClick={() => setIsBadgesModalOpen(true)}
                className="relative flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/50 hover:bg-orange-200 dark:hover:bg-orange-950/50 hover:scale-105 transition-all text-orange-600 dark:text-orange-500 shadow-sm"
                title="Badges"
              >
                <Award className="w-5 h-5" />
                {(() => {
                  if (unclaimedCount > 0) {
                    return (
                      <div className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 bg-amber-500 text-white text-[10px] font-black rounded-full shadow-sm animate-pulse border-2 border-white dark:border-[#050608]">
                        {unclaimedCount > 9 ? '9+' : unclaimedCount}
                      </div>
                    );
                  }
                  return null;
                })()}
              </button>
              <div id="tour-streak" className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/50 cursor-pointer hover:bg-orange-200 dark:hover:bg-orange-950/50 transition-colors">
                <Flame className="w-4 h-4 text-orange-600 dark:text-orange-500" />
                <span className="text-sm font-extrabold text-orange-600 dark:text-orange-500">{profile.current_streak}</span>
              </div>
            </>
          )}

          {user ? (
            <SettingsMenu />
          ) : (
              <AuthModal />
          )}
        </div>
      </div>
      {isBadgesModalOpen && profile && (
        <BadgesModal profile={profile} onClose={() => setIsBadgesModalOpen(false)} />
      )}
    </header>
  )
}
