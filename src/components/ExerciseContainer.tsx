import React from "react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowLeft, Swords, BookOpen, Eye, EyeOff, RotateCcw, CheckCircle, XCircle } from "lucide-react";
import { stopAllAudio, initAudio, preloadAllNotes } from "@/lib/audio";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/useAuth";

export type ExerciseContainerProps = {
  id: string;
  name: string;
  stage: number;
  onExit: () => void;
  children: (props: { mode: "practice" | "performance", showHint: boolean, onAnswer: (correct: boolean) => void }) => React.ReactNode;
};

export function ExerciseContainer({ id, name, stage, onExit, children }: ExerciseContainerProps) {
  const { user, profile, updateProfile } = useAuth();
  const [mode, setMode] = useState<"practice" | "performance" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [failedCurrentAttempt, setFailedCurrentAttempt] = useState(false);
  const [feedback, setFeedback] = useState<{type: 'correct' | 'incorrect', id: number} | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 2000);
    return () => clearTimeout(timer);
  }, [feedback]);
  
  // Clean up audio on unmount
  useEffect(() => {
    return () => { 
      stopAllAudio(); 
      if (typeof window !== 'undefined') {
        if ((window as any).eartrainTimer) clearTimeout((window as any).eartrainTimer);
        if ((window as any).eartrainTimer2) clearTimeout((window as any).eartrainTimer2);
      }
    };
  }, []);

  const handleExit = () => {
    stopAllAudio();
    // Stats are now saved incrementally per answer
    onExit();
  };

  
  // We incrementally track the attempt in a ref so it doesn't create new history entries for the same session
  const sessionAttemptRef = React.useRef<{attemptId: number, total: number, correct: number} | null>(null);

  const saveStats = (isCorrect: boolean) => {
    if (mode === "performance" && user) {
      const statsKey = `eartrain_stats_${user.id}_${id}`;
      const saved = JSON.parse(localStorage.getItem(statsKey) || '{"history": [], "attempts": 0}');
      
      if (!sessionAttemptRef.current) {
        saved.attempts += 1;
        sessionAttemptRef.current = { attemptId: saved.attempts, total: 1, correct: isCorrect ? 1 : 0 };
        saved.history.push({ attempt: saved.attempts, score: isCorrect ? 100 : 0 });
      } else {
        sessionAttemptRef.current.total += 1;
        if (isCorrect) sessionAttemptRef.current.correct += 1;
        const scorePct = Math.round((sessionAttemptRef.current.correct / sessionAttemptRef.current.total) * 100);
        
        // update the last entry
        const lastEntry = saved.history.find((h: any) => h.attempt === sessionAttemptRef.current!.attemptId);
        if (lastEntry) lastEntry.score = scorePct;
      }
      
      if (saved.history.length > 10) saved.history = saved.history.slice(-10);
      localStorage.setItem(statsKey, JSON.stringify(saved));
    }
  };


  const handleAnswer = (correct: boolean) => {
    if (isTransitioning) return;
    saveStats(correct);
    stopAllAudio();
    
    if (correct) {
      setCorrectCount(prev => prev + 1);
      setTotalCount(prev => prev + 1);
      
      const earnedReward = !failedCurrentAttempt;
      
      if (profile) {
        const now = new Date();
        const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
        
        let newStreak = profile.current_streak;
        let newLongest = profile.longest_streak;
        let lastDate = profile.last_practice_date;
        let profileUpdates: Partial<typeof profile> = {};
        
        setIsTransitioning(true);
        setTimeout(() => setIsTransitioning(false), 500);

        const localStreakKey = `eartrain_last_streak_date_${user?.id || "guest"}`;
        const localLastStreakDate = localStorage.getItem(localStreakKey);

        if (user && lastDate !== today && localLastStreakDate !== today) {
          localStorage.setItem(localStreakKey, today);
          let streakUpdated = false;
          let freezesUsed = 0;
          
          if (lastDate) {
            const todayD = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const lastDParts = lastDate.split('-').map(Number);
            const lastD = new Date(lastDParts[0], lastDParts[1] - 1, lastDParts[2]);
            const diffTime = Math.abs(todayD.getTime() - lastD.getTime());
            const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24)); 
            
            if (diffDays === 1) {
              newStreak += 1;
              streakUpdated = true;
            } else if (diffDays > 1 && (profile.streak_freezes || 0) >= diffDays - 1) {
              newStreak += 1;
              streakUpdated = true;
              freezesUsed = diffDays - 1;
            } else if (diffDays > 0) {
              newStreak = 1;
              streakUpdated = true;
            }
          } else {
            newStreak = 1;
            streakUpdated = true;
          }
          
          if (newStreak > newLongest) newLongest = newStreak;
          
          if (streakUpdated && newStreak > 1 && freezesUsed === 0) {
            toast.success(`Streak increased to ${newStreak} days!`);
          } else if (freezesUsed > 0) {
            toast.success(`${freezesUsed} Streak Freeze${freezesUsed > 1 ? 's' : ''} used! You're now on a ${newStreak} day streak! ❄️`);
            profileUpdates.streak_freezes = (profile.streak_freezes || 0) - freezesUsed;
          }
          
          profileUpdates.current_streak = newStreak;
          profileUpdates.longest_streak = newLongest;
          profileUpdates.last_practice_date = today;
        }

        if (earnedReward && mode === "performance") {
          profileUpdates.gems = (profile.gems || 0) + 2;
          profileUpdates.xp = (profile.xp || 0) + 8;
        }

        if (Object.keys(profileUpdates).length > 0) {
          updateProfile(profileUpdates);
        }
        
        setFeedback({ type: 'correct', id: Date.now() });
      }
      setFailedCurrentAttempt(false);
    } else {
      setFailedCurrentAttempt(true);
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 500);
      setTotalCount(prev => prev + 1);
      setFeedback({ type: 'incorrect', id: Date.now() });
    }
  };

  if (!mode) {
    return (
      <div className="max-w-3xl mx-auto py-12 animate-in fade-in">
        <Button variant="ghost" onClick={handleExit} className="mb-8"><ArrowLeft className="w-4 h-4 mr-2" /> Back</Button>
        <h2 className="text-4xl font-serif font-bold text-center mb-12">{name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-8 cursor-pointer hover:bg-white/5 hover:border-orange-500/50 transition-all text-center flex flex-col items-center gap-4 group" onClick={() => { initAudio(); preloadAllNotes(); setMode("practice"); }}>
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20">
              <BookOpen className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Practice</h3>
              <p className="text-muted-foreground">Hints available. Scores not saved.</p>
            </div>
          </Card>
          <Card className="p-8 cursor-pointer hover:bg-white/5 hover:border-orange-500/50 transition-all text-center flex flex-col items-center gap-4 group" onClick={() => { initAudio(); preloadAllNotes(); setMode("performance"); }}>
            <div className="w-16 h-16 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20">
              <Swords className="w-8 h-8 text-orange-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Performance</h3>
              <p className="text-muted-foreground">No hints. Scores tracked for XP.</p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const borderColors = ["border-orange-300 dark:border-cyan-500/30", "border-orange-300 dark:border-emerald-500/30", "border-orange-400 dark:border-orange-500/30", "border-orange-400 dark:border-purple-500/30"];
  const pct = totalCount === 0 ? 0 : Math.round((correctCount / totalCount) * 100);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto pt-6 pb-20">
      <div className="sticky top-4 z-40 bg-background/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <Button variant="outline" onClick={handleExit}><ArrowLeft className="w-4 h-4 mr-2" /> {mode === "practice" ? "Leave" : "Save & Exit"}</Button>
        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-lg bg-card border border-border flex items-center gap-2 text-sm font-bold">
            {mode === "practice" ? <BookOpen className="w-4 h-4 text-cyan-400" /> : <Swords className="w-4 h-4 text-orange-400" />}
            <span className="capitalize">{mode}</span>
          </div>
          {mode === "practice" && (
            <Button variant="outline" size="sm" onClick={() => setShowHint(!showHint)}>
              {showHint ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />} Hint
            </Button>
          )}
          {mode !== "performance" && (
            <Button variant="outline" size="sm" onClick={() => { setCorrectCount(0); setTotalCount(0); stopAllAudio(); }}>
              <RotateCcw className="w-4 h-4 mr-2" /> Reset
            </Button>
          )}
          <div className={`px-4 py-2 rounded-lg border text-sm font-bold flex items-center gap-2 ${pct >= 70 ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-orange-500/10 border-orange-500/30 text-orange-400'}`}>
            Score: {correctCount} / {totalCount} ({pct}%)
          </div>
        </div>
      </div>

      <Card className={`overflow-hidden border-2 shadow-2xl bg-white dark:bg-card shadow-orange-500/10 dark:shadow-none ${borderColors[stage - 1]}`}>
        {children({ mode, showHint, onAnswer: handleAnswer })}
      </Card>

      <div className="flex justify-center h-24 items-start w-full">
        <AnimatePresence>
          {feedback && (
            <motion.div 
              key={feedback.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }} 
              animate={{ opacity: 1, y: 0, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.9 }}
              className={`inline-flex mt-6 px-8 py-4 rounded-full border-2 shadow-xl items-center gap-3 font-bold text-xl ${
                feedback.type === 'correct' 
                  ? 'bg-emerald-50 dark:bg-emerald-950/90 border-emerald-500 text-emerald-600 dark:text-emerald-400 shadow-emerald-500/30' 
                  : 'bg-red-50 dark:bg-red-950/90 border-red-500 text-red-600 dark:text-red-400 shadow-red-500/30'
              }`}
            >
              {feedback.type === 'correct' ? <CheckCircle className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
              {feedback.type === 'correct' ? "Correct!" : "Incorrect — Try Again"}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
