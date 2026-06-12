import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, XCircle, Trophy, Gem } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/useAuth";
import { toast } from "sonner";
import { getStreakUpdates } from "@/lib/streak";

// Import all exercises
import { NoteDirectionExercise } from "./exercises/NoteDirectionExercise";
import { SecondsThirdsExercise } from "./exercises/SecondsThirdsExercise";
import { NoteDurationExercise } from "./exercises/NoteDurationExercise";
import { MajorMinorExercise } from "./exercises/MajorMinorExercise";
import { FourthsFifthsExercise } from "./exercises/FourthsFifthsExercise";
import { IntervalTrainingExercise } from "./exercises/IntervalTrainingExercise";
import { ChordQualityExercise } from "./exercises/ChordQualityExercise";
import { ScaleTypeExercise } from "./exercises/ScaleTypeExercise";
import { TimeSignatureExercise } from "./exercises/TimeSignatureExercise";
import { SeventhChordsExercise } from "./exercises/SeventhChordsExercise";
import { ChordInversionsExercise } from "./exercises/ChordInversionsExercise";
import { CadencesExercise } from "./exercises/CadencesExercise";
import { ExtendedIntervalsExercise } from "./exercises/ExtendedIntervalsExercise";
import { AdvancedScalesExercise } from "./exercises/AdvancedScalesExercise";
import { ExactNoteExercise } from "./exercises/ExactNoteExercise";
import { ModeClassificationExercise } from "./exercises/ModeClassificationExercise";
import { MelodicContourExercise } from "./exercises/MelodicContourExercise";
import { SingleOrChordExercise } from "./exercises/SingleOrChordExercise";
import { PitchMemoryExercise } from "./exercises/PitchMemoryExercise";
import { ConsonanceDissonanceExercise } from "./exercises/ConsonanceDissonanceExercise";
import { TuningExercise } from "./exercises/TuningExercise";



import { EXERCISES } from "./ExerciseList";

type StageQuizExerciseProps = {
  level?: number;
  stage: number;
  name: string;
  onExit: () => void;
};

export function StageQuizExercise({ stage, level, name, onExit }: StageQuizExerciseProps) {
  const { updateProfile, profile, user } = useAuth();
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState<{type: 'correct'|'incorrect', id: number} | null>(null);
  const [wasIncorrect, setWasIncorrect] = useState(false);

  const [gemsEarned, setGemsEarned] = useState(0);

  useEffect(() => {
    // Generate 20 random questions from this stage
    let available: string[] = [];
    if (stage === 3 && level) {
      available = EXERCISES.filter((ex: any) => ex.stage === 3 && ex.level && ex.level <= level).map((ex: any) => ex.id);
    } else {
      available = EXERCISES.filter((ex: any) => ex.stage === stage).map((ex: any) => ex.id);
    }
    if (available.length === 0) return;
    
    const qs: string[] = [];
    for (let i = 0; i < 20; i++) {
      let choice;
      do {
        choice = available[Math.floor(Math.random() * available.length)];
      } while (qs.length >= 2 && qs[qs.length - 1] === choice && qs[qs.length - 2] === choice);
      qs.push(choice);
    }
    setQuestions(qs);
  }, [stage]);

  useEffect(() => {
    if (feedback?.type === 'correct') {
      const timer = setTimeout(() => {
        handleNext();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleAnswer = (correct: boolean) => {
    if (correct) {
      setWasIncorrect(false);
      setScore(prev => prev + 10);
      setGemsEarned(prev => prev + 3);
      setFeedback({ type: 'correct', id: Date.now() });
    } else {
      setWasIncorrect(true);
      setScore(prev => Math.max(0, prev - 6));
      setGemsEarned(prev => Math.max(0, prev - 1));
      toast.error('Incorrect! -6 XP, -1 Gem', { icon: '❌' });
      handleNext();
    }
  };

  const handleNext = () => {
    setFeedback(null);
    if (currentIndex + 1 >= 20) {
      finishQuiz();
    } else {
      setCurrentIndex(c => c + 1);
    }
  };

  const finishQuiz = () => {
    setIsFinished(true);
    if (profile && (score > 0 || gemsEarned > 0)) {
      let profileUpdates: any = { 
        xp: (profile.xp || 0) + score,
        gems: (profile.gems || 0) + gemsEarned
      };
      
      const { updates: streakUpdates, toastMessage } = getStreakUpdates(profile, user?.id);
      profileUpdates = { ...profileUpdates, ...streakUpdates };
      
      updateProfile(profileUpdates);
      toast.success(`+${score} XP and +${gemsEarned} Gems Earned!`, { icon: '🏆' });
      
      if (toastMessage) {
        setTimeout(() => {
          toast.success(toastMessage);
        }, 1500);
      }
    }
    
    // Save quiz stats
    const quizId = level ? `stage-3-level-${level}-quiz` : `stage-${stage}-quiz`;
    const statsKey = `eartrain_stats_${profile?.id || 'guest'}_${quizId}`;
    const saved = JSON.parse(localStorage.getItem(statsKey) || '{"history": [], "attempts": 0}');
    
    saved.attempts += 1;
    const scorePct = Math.round((score / 200) * 100);
    saved.history.push({ attempt: saved.attempts, score: scorePct });
    
    if (saved.history.length > 10) saved.history = saved.history.slice(-10);
    localStorage.setItem(statsKey, JSON.stringify(saved));
  };

  const renderActiveExercise = () => {
    if (questions.length === 0) return null;
    const exId = questions[currentIndex];
    
    const props = {
      mode: "performance" as const,
      showHint: false,
      onAnswer: handleAnswer,
      onNext: handleNext
    };

    switch (exId) {
      case "direction": return <NoteDirectionExercise {...props} />;
      case "melodic-contour": return <MelodicContourExercise {...props} />;
      case "single-chord": return <SingleOrChordExercise {...props} />;
      case "pitch-memory": return <PitchMemoryExercise {...props} />;
      case "interval-2-3": return <SecondsThirdsExercise {...props} />;
      case "note-duration-basic": return <NoteDurationExercise {...props} extended={false} />;
      
      case "major-minor": return <MajorMinorExercise {...props} />;
      case "consonance-dissonance": return <ConsonanceDissonanceExercise {...props} />;
      case "tuning": return <TuningExercise {...props} />;
      case "note-duration-extended": return <NoteDurationExercise {...props} extended={true} />;
      case "interval-4-5": return <FourthsFifthsExercise {...props} />;
      
      case "interval-training": return <IntervalTrainingExercise {...props} />;
      case "chord-quality": return <ChordQualityExercise {...props} />;
      case "scale-type": return <ScaleTypeExercise {...props} />;
      case "time-sig": return <TimeSignatureExercise {...props} />;
      case "seventh-chords": return <SeventhChordsExercise {...props} />;
      case "chord-inversions": return <ChordInversionsExercise {...props} />;
      case "cadences": return <CadencesExercise {...props} extended={false} />;
      case "interval-extended": return <ExtendedIntervalsExercise {...props} maxOctaveSpan={2} />;
      case "cadences-extended": return <CadencesExercise {...props} extended={true} />;
      case "advanced-scales": return <AdvancedScalesExercise {...props} />;
      case "wide-intervals": return <ExtendedIntervalsExercise {...props} maxOctaveSpan={2} />;
      
      case "exact-note": return <ExactNoteExercise {...props} />;
      case "mode-classification": return <ModeClassificationExercise {...props} />;
      case "very-wide-intervals": return <ExtendedIntervalsExercise {...props} maxOctaveSpan={3} />;
      
      default: return null;
    }
  };

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-6 text-center animate-in fade-in zoom-in">
        <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-8 animate-bounce" />
        <h2 className="text-4xl font-serif font-bold mb-4">Quiz Complete!</h2>
        <p className="text-xl text-muted-foreground mb-8">
          You earned <strong className="text-orange-500">{score} XP</strong> and <strong className="text-pink-500">{gemsEarned} Gems</strong> for completing the {name}.
        </p>
        <Button size="lg" className="w-full sm:w-auto px-12 h-14 text-lg rounded-full bg-orange-500 hover:bg-orange-600 text-white" onClick={onExit}>
          Return to Stage {stage}
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pt-6 pb-20 px-4">
      <div className="sticky top-4 z-40 bg-background/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-border flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onExit}><ArrowLeft className="w-4 h-4 mr-2" /> Exit Quiz</Button>
          <span className="font-bold text-lg hidden sm:inline-block">{name}</span>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-500 font-bold">
            Question {currentIndex + 1} / 20
          </div>
          <div className="px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-500 font-bold flex items-center gap-2">
            <Trophy className="w-4 h-4" /> {score} XP
          </div>
          <div className="px-4 py-2 rounded-lg bg-pink-500/10 border border-pink-500/30 text-pink-500 font-bold flex items-center gap-2">
            <Gem className="w-4 h-4" /> {gemsEarned}
          </div>
        </div>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20, transition: { duration: wasIncorrect ? 0 : 0.3 } }}
            transition={{ duration: 0.3 }}
            className={`quiz-exercise-container bg-card border shadow-2xl rounded-2xl overflow-hidden`}
          >
            {renderActiveExercise()}
            
            {/* Prevent answering twice if feedback is showing */}
            {feedback && (
                <div className="absolute inset-0 z-[40] bg-transparent cursor-not-allowed flex flex-col items-center justify-end pb-12">
                   {feedback.type === 'incorrect' && (
                       <Button size="lg" className="quiz-continue-btn text-xl px-8 py-6 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl shadow-xl shadow-red-500/20 pointer-events-auto" onClick={handleNext}>
                           Continue
                       </Button>
                   )}
                </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="flex justify-center h-24 items-start w-full mt-8">
        <AnimatePresence>
          {feedback && (
            <motion.div 
              key={feedback.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }} 
              animate={{ opacity: 1, y: 0, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.9 }}
              className={`inline-flex px-8 py-4 rounded-full border-2 shadow-xl items-center gap-3 font-bold text-xl ${
                feedback.type === 'correct' 
                  ? 'bg-emerald-50 dark:bg-emerald-950/90 border-emerald-500 text-emerald-600 dark:text-emerald-400 shadow-emerald-500/30' 
                  : 'bg-red-50 dark:bg-red-950/90 border-red-500 text-red-600 dark:text-red-400 shadow-red-500/30'
              }`}
            >
              {feedback.type === 'correct' ? <CheckCircle className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
              {feedback.type === 'correct' ? "Correct! +10 XP" : "Incorrect! -6 XP"}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
