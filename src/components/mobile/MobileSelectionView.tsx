import { useState, useEffect } from "react";
import { useAuth } from "@/lib/useAuth";
import { useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Lightbulb, BarChart3, GraduationCap } from "lucide-react";
import { motion, } from "framer-motion";
import { StageSelector } from "../StageSelector";
import { ExerciseList } from "../ExerciseList";
import { ProgressTab } from "../ProgressTab";
import { TipsTab } from "../TipsTab";
import { ActiveExerciseRouter } from "../ActiveExerciseRouter";
import { ALL_EXERCISES } from "../ExerciseList";

export function MobileSelectionView() {
  const { user } = useAuth();
  const [activeStage, setActiveStage] = useState(1);
  const [activeLevel, setActiveLevel] = useState(1);
  const [activeExercise, setActiveExercise] = useState<{id: string, name: string} | null>(null);
  const [activeTab, setActiveTab] = useState<"exercises" | "tips" | "progress" | "lessons">("exercises");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === "/") {
      setActiveExercise(null);
    } else if (location.pathname === "/exercises") {
      setActiveExercise(null);
      setActiveTab("exercises");
      navigate("/", { replace: true });
    } else if (location.pathname.startsWith('/exercises/')) {
      const id = location.pathname.split('/')[2];
      const ex = ALL_EXERCISES.find(e => e.id === id);
      if (ex) {
        setActiveExercise({id: ex.id, name: ex.name});
      }
    }
  }, [location, navigate]);

  useEffect(() => {
    const savedStage = localStorage.getItem('eartrain_active_stage');
    const savedLevel = localStorage.getItem('eartrain_active_level');
    
    if (savedStage) setActiveStage(parseInt(savedStage, 10));
    if (savedLevel) setActiveLevel(parseInt(savedLevel, 10));
  }, []);

  const handleStageChange = (stage: number) => {
    setActiveStage(stage);
    localStorage.setItem('eartrain_active_stage', stage.toString());
    if (stage === 3 && (activeLevel < 6 || activeLevel > 10)) {
      setActiveLevel(6);
      localStorage.setItem('eartrain_active_level', '6');
    }
  };

  const handleLevelChange = (level: number) => {
    setActiveLevel(level);
    localStorage.setItem('eartrain_active_level', level.toString());
  };

  const selectExercise = (id: string, name: string) => {
    navigate('/exercises/' + id);
  };

  const exitExercise = () => {
    navigate('/');
  };

  return (
    <>
      {activeExercise ? (
        <motion.div key="exercise" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="h-full">
          <ActiveExerciseRouter 
            exerciseId={activeExercise.id} 
            name={activeExercise.name} 
            stage={activeStage} 
            onExit={exitExercise} 
          />
        </motion.div>
      ) : (
        <motion.div
          key="selection"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col h-full relative pb-20"
        >
          <div className="px-4 mb-6 mt-4 text-center">
            <h2 className="text-3xl font-serif font-bold mb-2 tracking-tight">EarTrain</h2>
            {user ? (
              <p className="text-muted-foreground text-sm">Keep your streak going!</p>
            ) : (
              <p className="text-muted-foreground text-sm">Sign in to track progress.</p>
            )}
          </div>

          <div className="flex-1 overflow-y-auto px-4">
            {activeTab === "exercises" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300 pb-8">
                <StageSelector activeStage={activeStage} onSelectStage={handleStageChange} activeLevel={activeLevel} onSelectLevel={handleLevelChange} />
                <ExerciseList stage={activeStage} level={activeLevel} onSelectExercise={selectExercise} />
              </div>
            )}
            
            {activeTab === "tips" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 pb-8">
                <TipsTab />
              </div>
            )}
            
            {activeTab === "progress" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 pb-8">
                <ProgressTab />
              </div>
            )}
          </div>

          {/* Bottom Navigation Bar */}
          <div className="fixed bottom-0 left-0 right-0 h-16 bg-background/90 backdrop-blur-md border-t border-border z-40 flex items-center justify-around px-2 pb-safe">
            <button
              onClick={() => setActiveTab("exercises")}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${activeTab === "exercises" ? "text-orange-500" : "text-muted-foreground hover:text-foreground"}`}
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-[10px] font-bold">Practice</span>
            </button>
            <button
              onClick={() => setActiveTab("tips")}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${activeTab === "tips" ? "text-orange-500" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Lightbulb className="w-5 h-5" />
              <span className="text-[10px] font-bold">Tips</span>
            </button>
            <button
              onClick={() => setActiveTab("progress")}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${activeTab === "progress" ? "text-orange-500" : "text-muted-foreground hover:text-foreground"}`}
            >
              <BarChart3 className="w-5 h-5" />
              <span className="text-[10px] font-bold">Progress</span>
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
}
