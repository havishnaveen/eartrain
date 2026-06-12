import { useState, useEffect } from "react";
import { useAuth } from "@/lib/useAuth";
import { toast } from "sonner";
import { X, Shield, Diamond, Store } from "lucide-react";

export function GemShopModal({ onClose }: { onClose: () => void }) {
  const { profile, updateProfile } = useAuth();
  const [isBuying, setIsBuying] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);
  const handleBuyStreakFreeze = async () => {
    if (!profile) return;
    if (profile.gems < 100) {
      toast.error("Not enough gems!");
      return;
    }
    
    setIsBuying(true);
    await updateProfile({ 
      gems: profile.gems - 100,
      streak_freezes: profile.streak_freezes + 1
    });
    setIsBuying(false);
    toast.success("Purchased 1 Streak Freeze!");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Blurred overlay */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-white dark:bg-[#1a1210] rounded-3xl shadow-2xl overflow-hidden border border-orange-200 dark:border-orange-900/50 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="relative h-32 bg-orange-500 bg-gradient-to-r from-orange-400 to-amber-500 flex items-center justify-center">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="text-white font-serif text-3xl font-bold flex items-center gap-3 drop-shadow-md">
            <Store className="w-8 h-8" /> Gem Shop
          </div>
        </div>
        
        {/* Body */}
        <div className="p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-6 p-4 bg-orange-50 dark:bg-orange-950/20 rounded-2xl border border-orange-100 dark:border-orange-900/30">
            <span className="font-bold text-orange-900 dark:text-orange-200 uppercase text-sm tracking-wider">Your Balance</span>
            <span className="flex items-center gap-2 font-black text-2xl text-orange-500">
              <Diamond className="w-6 h-6 fill-current" /> {profile?.gems || 0}
            </span>
          </div>

          <div className="space-y-4">
            {/* Item: Streak Freeze */}
            <div className="group relative p-4 rounded-2xl border-2 border-amber-200 dark:border-amber-900/30 hover:border-amber-400 dark:hover:border-amber-600/50 transition-colors bg-white dark:bg-black/20 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-500">
                  <Shield className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-orange-950 dark:text-orange-100">Streak Freeze</h3>
                  <p className="text-sm text-orange-800/60 dark:text-orange-200/60 leading-tight mt-1">
                    Protects your streak if you miss a day of practice.
                  </p>
                </div>
              </div>
              <button 
                onClick={handleBuyStreakFreeze}
                disabled={isBuying || (profile?.gems || 0) < 100}
                className="w-full py-3 rounded-xl font-bold text-sm tracking-wide uppercase transition-all
                  bg-amber-500 hover:bg-amber-400 text-white shadow-md disabled:opacity-50 disabled:cursor-not-allowed
                  flex justify-center items-center gap-2"
              >
                <Diamond className="w-4 h-4 fill-current" /> 100
              </button>
            </div>
            
            {/* Future items can be added here */}
          </div>
        </div>
      </div>
    </div>
  );
}
