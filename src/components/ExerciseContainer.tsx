import React from "react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowLeft, Swords, BookOpen, Eye, EyeOff, RotateCcw, CheckCircle, XCircle } from "lucide-react";
import { stopAllAudio, initAudio } from "@/lib/audio";
import { toast } from "sonner";
import { motion, } from "framer-motion";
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
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  
  // Clean up audio on unmount
  useEffect(() => {
    return () => { stopAllAudio(); };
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
    saveStats(correct);
    stopAllAudio();
    
    if (correct) {
      setCorrectCount(prev => prev + 1);
      setTotalCount(prev => prev + 1);
      if (profile) {
        const xpGain = mode === "performance" ? 15 : 0;
        updateProfile({ 
          gems: profile.gems + 2,
          xp: profile.xp + xpGain
        });
        toast.success(mode === "performance" ? `Correct! +15 XP & +2 Gems` : "Correct! +2 Gems", { icon: <CheckCircle className="text-emerald-500" />, className: "bg-emerald-500/10 border-emerald-500/50 text-emerald-500 font-bold" });
      }
    } else {
      setTotalCount(prev => prev + 1);
      if (profile) updateProfile({ gems: profile.gems + 1 });
      toast.error("Incorrect — Try Again (+1 Gem for trying)", { icon: <XCircle className="text-red-500" />, className: "bg-red-500/10 border-red-500/50 text-red-500 font-bold" });
    }
  };

  if (!mode) {
    return (
      <div className="max-w-3xl mx-auto py-12 animate-in fade-in">
        <Button variant="ghost" onClick={handleExit} className="mb-8"><ArrowLeft className="w-4 h-4 mr-2" /> Back</Button>
        <h2 className="text-4xl font-serif font-bold text-center mb-12">{name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-8 cursor-pointer hover:bg-white/5 hover:border-orange-500/50 transition-all text-center flex flex-col items-center gap-4 group" onClick={() => { initAudio(); setMode("practice"); }}>
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20">
              <BookOpen className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Practice</h3>
              <p className="text-muted-foreground">Hints available. Scores not saved.</p>
            </div>
          </Card>
          <Card className="p-8 cursor-pointer hover:bg-white/5 hover:border-orange-500/50 transition-all text-center flex flex-col items-center gap-4 group" onClick={() => { initAudio(); setMode("performance"); }}>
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

  const borderColors = ["border-cyan-500/30", "border-emerald-500/30", "border-orange-500/30", "border-purple-500/30"];
  const pct = totalCount === 0 ? 0 : Math.round((correctCount / totalCount) * 100);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto pt-6 pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <Button variant="outline" onClick={handleExit}><ArrowLeft className="w-4 h-4 mr-2" /> Back / Save & Exit</Button>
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
          <Button variant="outline" size="sm" onClick={() => { setCorrectCount(0); setTotalCount(0); stopAllAudio(); }}>
            <RotateCcw className="w-4 h-4 mr-2" /> Reset
          </Button>
          <div className={`px-4 py-2 rounded-lg border text-sm font-bold flex items-center gap-2 ${pct >= 70 ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-orange-500/10 border-orange-500/30 text-orange-400'}`}>
            Score: {correctCount} / {totalCount} ({pct}%)
          </div>
        </div>
      </div>

      <Card className={`overflow-hidden border-2 shadow-2xl ${borderColors[stage - 1]}`}>
        {children({ mode, showHint, onAnswer: handleAnswer })}
      </Card>
    </motion.div>
  );
}
