import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { LogOut, Sun, Moon, Settings, Shield } from "lucide-react";
import { useAuth } from "@/lib/useAuth";
import { AccountSettingsModal } from "./AccountSettingsModal";

export function SettingsMenu() {
  const { user, profile, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(document.documentElement.classList.contains('dark'));
  };

  if (!user || !profile) return null;

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 pl-3 pr-1 py-1 rounded-full bg-white/60 dark:bg-white/5 border border-border hover:bg-white/80 dark:hover:bg-white/10 shadow-sm transition-colors"
      >
        <span className="text-sm font-semibold max-w-[100px] truncate text-orange-950 dark:text-white">{profile.display_name || user.email?.split('@')[0]}</span>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-slate-600 dark:text-white shadow-sm border border-slate-300 dark:border-slate-600">
          <Settings className="w-4 h-4" />
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-72 bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
          <div className="p-4 border-b border-border bg-black/5 dark:bg-white/5">
            <p className="text-base font-bold text-foreground truncate">{profile.display_name || 'User'}</p>
            <p className="text-sm text-muted-foreground truncate mb-3">{user.email}</p>
            <div className="flex items-center gap-2 text-xs font-mono bg-background border border-border rounded-lg p-2 shadow-inner">
              <Shield className="w-3.5 h-3.5 text-orange-500" />
              <span className="truncate text-muted-foreground">Password: **********</span>
            </div>
          </div>
          
          <div className="p-2 space-y-1">
            <button 
              onClick={toggleTheme}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-foreground rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4 text-orange-400" /> : <Moon className="w-4 h-4 text-slate-500" />}
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </button>
            
            <button 
              onClick={() => {
                setIsOpen(false);
                setShowSettingsModal(true);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-foreground rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <Settings className="w-4 h-4 text-muted-foreground" />
              Account Settings
            </button>
          </div>
          
          <div className="p-2 border-t border-border">
            <button 
              onClick={() => {
                setIsOpen(false);
                signOut();
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Log Out
            </button>
          </div>
        </div>
      )}
      
      {showSettingsModal && createPortal(
        <AccountSettingsModal onClose={() => setShowSettingsModal(false)} />,
        document.body
      )}
    </div>
  );
}
