import { Headphones, Flame, Sun, Moon } from "lucide-react"
import { useAuth } from "@/lib/useAuth"
import { AuthModal } from "./AuthModal"
import { Button } from "./ui/button"
import { Logo } from "./Logo"
import { SettingsMenu } from "./SettingsMenu"

export function Header() {
  const { user, profile } = useAuth()

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark')
    // Typically you'd persist this to localStorage as requested.
  }

  return (
    <header className="border-b border-border bg-background/90 backdrop-blur sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group">
          <Logo className="w-10 h-10 group-hover:scale-105 transition-transform" />
          <h1 className="text-2xl font-serif font-bold text-foreground leading-tight tracking-tight hidden sm:block">AURA</h1>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground font-medium">
            <Headphones className="w-4 h-4" />
            Use headphones
          </div>
          
          {user && profile && (
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-950/30 border border-orange-900/50 cursor-pointer hover:bg-orange-950/50 transition-colors">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-extrabold text-orange-500">{profile.current_streak}</span>
            </div>
          )}

          {user ? (
            <SettingsMenu />
          ) : (
            <>
              <Button variant="outline" size="icon" className="rounded-full" onClick={toggleTheme}>
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-orange-500" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-slate-400" />
                <span className="sr-only">Toggle theme</span>
              </Button>
              <AuthModal />
            </>
          )}
        </div>
      </div>
    </header>
  )
}
