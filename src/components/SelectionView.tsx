import { useState, useEffect } from "react";
import { useAuth } from "@/lib/useAuth";
import { supabase } from "@/lib/supabase";
import { BookOpen, Lightbulb, BarChart3, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { StageSelector } from "./StageSelector";
import { ExerciseList } from "./ExerciseList";
import { ProgressTab } from "./ProgressTab";
import { TipsTab } from "./TipsTab";
import { LessonsTab } from "./LessonsTab";
import { ActiveExerciseRouter } from "./ActiveExerciseRouter";
import { ActiveLessonRouter } from "./ActiveLessonRouter";
import { AppTour } from "./AppTour";
import { useLocation, useNavigate } from "react-router-dom";
import { ALL_EXERCISES } from "./ExerciseList";
import { LESSONS } from "@/lib/lessons";

export function SelectionView() {
  const { user, profile, syncUserSettings } = useAuth();
  const [activeStage, setActiveStage] = useState(1);
  const [activeLevel, setActiveLevel] = useState(1);
  const [activeExercise, setActiveExercise] = useState<{id: string, name: string} | null>(null);
  const [activeLesson, setActiveLesson] = useState<{id: string, name: string} | null>(null);
  const [activeTab, setActiveTab] = useState("exercises");
  const [showTour, setShowTour] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === "/") {
      setActiveLesson(null);
      setActiveExercise(null);
    } else if (location.pathname === "/exercises") {
      setActiveLesson(null);
      setActiveExercise(null);
      setActiveTab("exercises");
      navigate("/", { replace: true });
    } else if (location.pathname.startsWith('/exercises/')) {
      const id = location.pathname.split('/')[2];
      const ex = ALL_EXERCISES.find(e => e.id === id);
      if (ex) {
        setActiveExercise({id: ex.id, name: ex.name});
        setActiveLesson(null);
      }
    } else if (location.pathname.startsWith('/lessons/')) {
      const id = location.pathname.split('/')[2];
      const lesson = LESSONS.find(l => l.id === id);
      if (lesson) {
        setActiveLesson({id: lesson.id, name: lesson.name});
        setActiveExercise(null);
      }
    }
  }, [location, navigate]);

  useEffect(() => {
    const prefStage = localStorage.getItem('eartrain_preferred_stage');
    const savedStage = localStorage.getItem('eartrain_active_stage');
    const savedLevel = localStorage.getItem('eartrain_active_level');
    
    let initialStage = 1;
    if (prefStage) {
      initialStage = parseInt(prefStage, 10);
    } else if (savedStage) {
      initialStage = parseInt(savedStage, 10);
    }
    
    setActiveStage(initialStage);
    if (savedLevel) setActiveLevel(parseInt(savedLevel, 10));

    const handleStageChanged = (e: any) => {
      const newStage = e.detail;
      setActiveStage(newStage);
      syncUserSettings({ eartrain_active_stage: newStage.toString() });
      
      setActiveLevel(prev => {
        if (newStage === 3 && (prev < 6 || prev > 10)) {
          syncUserSettings({ eartrain_active_level: '6' });
          return 6;
        }
        return prev;
      });
    };

    window.addEventListener('stage_changed', handleStageChanged);
    return () => {
      window.removeEventListener('stage_changed', handleStageChanged);
    };
  }, []);

  const handleStageChange = (stage: number) => {
    setActiveStage(stage);
    syncUserSettings({ eartrain_active_stage: stage.toString() });
    setActiveLevel(prev => {
      if (stage === 3 && (prev < 6 || prev > 10)) {
        syncUserSettings({ eartrain_active_level: '6' });
        return 6;
      }
      return prev;
    });
  };

  const handleLevelChange = (level: number) => {
    setActiveLevel(level);
    syncUserSettings({ eartrain_active_level: level.toString() });
  };

  const selectExercise = (id: string, _name: string) => {
    navigate('/exercises/' + id);
  };

  const selectLesson = (id: string, _name: string) => {
    navigate('/lessons/' + id);
  };

  const exitExerciseOrLesson = () => {
    navigate('/');
  };

  useEffect(() => {
    if (user && !user.user_metadata?.has_seen_tour && !localStorage.getItem('tour_done_v13')) {
      const timer = setTimeout(() => setShowTour(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [user]);

  return (
    <>
      {activeExercise ? (
        <motion.div key="exercise" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <ActiveExerciseRouter 
            exerciseId={activeExercise.id} 
            name={activeExercise.name} 
            stage={activeStage} 
            onExit={exitExerciseOrLesson} 
          />
        </motion.div>
      ) : activeLesson ? (
        <motion.div key="lesson" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <ActiveLessonRouter 
            lessonId={activeLesson.id} 
            name={activeLesson.name} 
            stage={activeStage} 
            onExit={exitExerciseOrLesson} 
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
          <p className="text-muted-foreground text-lg">
            {profile?.last_practice_date === new Date().toISOString().split('T')[0]
              ? `Great job today! You're on a ${profile?.current_streak || 0}-day streak.`
              : `Welcome back! Keep your ${profile?.current_streak || 0}-day streak going.`}
          </p>
        ) : (
          <p className="text-muted-foreground text-lg">Sign in to track your progress, earn achievements, and build your streak.</p>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full flex flex-col items-center">
        <TabsList id="tour-tabs" className="mb-12">
          <TabsTrigger value="exercises" className="gap-2">
            <BookOpen className="w-4 h-4" /> Exercises
          </TabsTrigger>
          <TabsTrigger value="lessons" id="tour-lessons-tab" className="gap-2">
            <GraduationCap className="w-4 h-4" /> Lessons
          </TabsTrigger>
          <TabsTrigger value="tips" className="gap-2">
            <Lightbulb className="w-4 h-4" /> Tips & Tricks
          </TabsTrigger>
          <TabsTrigger value="progress" className="gap-2">
            <BarChart3 className="w-4 h-4" /> Progress
          </TabsTrigger>
        </TabsList>

        <TabsContent value="exercises" className="w-full">
          <StageSelector activeStage={activeStage} onSelectStage={handleStageChange} activeLevel={activeLevel} onSelectLevel={handleLevelChange} />
          <ExerciseList stage={activeStage} level={activeLevel} onSelectExercise={selectExercise} />
        </TabsContent>
        
        <TabsContent value="lessons" className="w-full">
          <StageSelector activeStage={activeStage} onSelectStage={handleStageChange} activeLevel={activeLevel} onSelectLevel={handleLevelChange} />
          <LessonsTab stage={activeStage} level={activeLevel} onSelectLesson={selectLesson} />
        </TabsContent>
        
        <TabsContent value="tips" id="tour-tips-content" className="w-full">
          <TipsTab />
        </TabsContent>
        
        <TabsContent value="progress" className="w-full">
          <ProgressTab />
        </TabsContent>
      </Tabs>
          <footer className="text-center text-xs text-muted-foreground/60 py-12 pb-6 w-full">&copy; 2026 EarTrain. All rights reserved. Do not copy.</footer>
        </motion.div>
      )}

      {showTour && (
        <AppTour
          steps={[
            { target: 'center', title: 'Welcome to the EarTrain Tour!', content: 'EarTrain is an interactive platform designed to help you practice active listening and relative pitch. It is an invaluable tool for preparing for Certificate of Merit (CM) or just becoming a better musician.' },
            { 
              target: '#tour-stage-selector', 
              title: 'Choose Your Stage', 
              content: (
                <div className="space-y-2 mt-2 text-sm">
                  <p>The app is split into 4 progressive stages:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Stage 1:</strong> Absolute Beginners</li>
                    <li><strong>Stage 2:</strong> Piano Students</li>
                    <li><strong>Stage 3:</strong> Exam Prep (CM)</li>
                    <li><strong>Stage 4:</strong> Advanced Skills</li>
                  </ul>
                </div>
              ),
              onBeforeShow: async () => {
                setActiveTab('exercises');
                await new Promise(r => setTimeout(r, 200));
                document.getElementById('tour-stage-selector')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                await new Promise(r => setTimeout(r, 600));
              }
            },
            { 
              target: '#tour-level-selector', 
              title: 'CM Level Selection', 
              content: <>These numbered levels <strong>directly correspond to CM (Certificate of Merit) levels</strong>. However, you can choose any level and pick any exercise at any time!</>,
              onBeforeShow: async () => {
                setActiveStage(3);
                await new Promise(r => setTimeout(r, 400));
                document.getElementById('tour-level-selector')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                await new Promise(r => setTimeout(r, 600));
              }
            },
            { 
              target: '#tour-streak', 
              title: 'Keep Your Streak Alive', 
              content: 'Practice every day to maintain your streak and earn bonus rewards!',
              onBeforeShow: async () => {
                document.getElementById('tour-streak')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                await new Promise(r => setTimeout(r, 600));
              }
            },
            { 
              target: '#tour-tabs', 
              title: 'Navigation', 
              content: 'Use this bar to switch between interactive Exercises, Lessons, helpful Tips & Tricks, and your personal Progress dashboard.',
              onBeforeShow: async () => {
                document.getElementById('tour-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                await new Promise(r => setTimeout(r, 600));
              }
            },
            { 
              target: '#tour-lessons-tab', 
              title: 'New Lessons Tab!', 
              content: 'Switching to Lessons... Here you can find interactive, step-by-step guides for every topic. If you are ever stuck on an exercise, come here first!',
              onBeforeShow: async () => {
                document.getElementById('tour-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                await new Promise(r => setTimeout(r, 600));
                setActiveTab('lessons');
                await new Promise(r => setTimeout(r, 200));
              }
            },
            { 
              target: '#tour-tips-content', 
              title: 'Tips & Tricks', 
              content: 'Switching to Tips & Tricks... Here you can find comprehensive guides and memory aids for difficult intervals and chords.',
              onBeforeShow: async () => {
                document.getElementById('tour-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                await new Promise(r => setTimeout(r, 600));
                setActiveTab('tips');
                await new Promise(r => setTimeout(r, 200));
              }
            },
            { 
              target: '#tour-overall-growth', 
              title: 'Track Your Growth', 
              content: 'Switching over to your Progress tab... Here you can view your total XP, current rank, and interactive charts of your daily performance!',
              onBeforeShow: async () => {
                document.getElementById('tour-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                await new Promise(r => setTimeout(r, 600));
                setActiveTab('progress');
                await new Promise(r => setTimeout(r, 200));
              }
            },
            { 
              target: '#tour-leaderboard', 
              title: 'Compete Globally', 
              content: 'See how you stack up against other musicians around the world on the All-Time Leaderboard.',
              onBeforeShow: async () => {
                document.getElementById('tour-leaderboard')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                await new Promise(r => setTimeout(r, 600));
              }
            },
            { 
              target: '#tour-badges', 
              title: 'Unlock Badges', 
              content: 'Hit milestones to unlock badges and earn huge gem payouts.',
              onBeforeShow: async () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                await new Promise(r => setTimeout(r, 600));
              }
            },
            {
              target: '#badges-modal-content',
              title: 'Claim Your Rewards',
              content: 'This is the Badges Menu! You can claim your earned gems here to buy Streak Freezes and other items in the Gem Shop.',
              onBeforeShow: async () => {
                const btn = document.getElementById('tour-badges');
                if (btn) btn.click();
                await new Promise(r => setTimeout(r, 600));
              }
            }
          ]}
          onComplete={async () => {
            const closeBtn = document.querySelector('#badges-modal-content button');
            if (closeBtn) (closeBtn as HTMLButtonElement).click();
            syncUserSettings({ tour_done_v13: 'true' });
            if (user && !user.id.startsWith('mock')) {
              await supabase.auth.updateUser({ data: { has_seen_tour: true } });
            }
            setShowTour(false);
            setActiveTab('exercises');
          }}
          onSkip={async () => {
            const closeBtn = document.querySelector('#badges-modal-content button');
            if (closeBtn) (closeBtn as HTMLButtonElement).click();
            syncUserSettings({ tour_done_v13: 'true' });
            if (user && !user.id.startsWith('mock')) {
              await supabase.auth.updateUser({ data: { has_seen_tour: true } });
            }
            setShowTour(false);
            setActiveTab('exercises');
          }}
        />
      )}
    </>
  );
}
