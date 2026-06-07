import { useState } from "react";
import { useAuth } from "@/lib/useAuth";
import { BookOpen, Lightbulb, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { StageSelector } from "./StageSelector";
import { ExerciseList } from "./ExerciseList";
import { ProgressTab } from "./ProgressTab";
import { TipsTab } from "./TipsTab";
import { ActiveExerciseRouter } from "./ActiveExerciseRouter";

export function SelectionView() {
  const { user, profile } = useAuth();
  const [activeStage, setActiveStage] = useState(4);
  const [activeLevel, setActiveLevel] = useState(10);
  const [activeExercise, setActiveExercise] = useState<{id: string, name: string} | null>(null);
  
  return (
    <>
      {activeExercise ? (
        <motion.div key="exercise" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <ActiveExerciseRouter 
            exerciseId={activeExercise.id} 
            name={activeExercise.name} 
            stage={activeStage} 
            onExit={() => setActiveExercise(null)} 
          />
        </motion.div>
      ) : (
        <motion.div
          key="selection"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto max-w-7xl"
        >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 tracking-tight">Train Your Musical Ear</h2>
        {user ? (
          <p className="text-muted-foreground text-lg">Welcome back! Keep your {profile?.current_streak || 0}-day streak going.</p>
        ) : (
          <p className="text-muted-foreground text-lg">Sign in to track your progress, earn achievements, and build your streak.</p>
        )}
      </div>

      <Tabs defaultValue="exercises" className="w-full flex flex-col items-center">
        <TabsList className="mb-12">
          <TabsTrigger value="exercises" className="gap-2">
            <BookOpen className="w-4 h-4" /> Exercises
          </TabsTrigger>
          <TabsTrigger value="tips" className="gap-2">
            <Lightbulb className="w-4 h-4" /> Tips & Tricks
          </TabsTrigger>
          <TabsTrigger value="progress" className="gap-2">
            <BarChart3 className="w-4 h-4" /> Progress
          </TabsTrigger>
        </TabsList>

        <TabsContent value="exercises" className="w-full">
          <StageSelector activeStage={activeStage} onSelectStage={setActiveStage} activeLevel={activeLevel} onSelectLevel={setActiveLevel} />
          <ExerciseList stage={activeStage} level={activeLevel} onSelectExercise={(id, name) => setActiveExercise({id, name})} />
        </TabsContent>
        
        <TabsContent value="tips" className="w-full">
          <TipsTab />
        </TabsContent>
        
        <TabsContent value="progress" className="w-full">
          <ProgressTab />
        </TabsContent>
      </Tabs>
        </motion.div>
      )}
    </>
  );
}
