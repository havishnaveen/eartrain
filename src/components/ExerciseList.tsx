import { useState } from "react";
import { Card } from "./ui/card";
import { useAuth } from "@/lib/useAuth";
import { ArrowUpDown, Music, Timer, Piano, Target, Compass, Rainbow, Home, ChevronDown, ChevronUp, BarChart, TrendingUp, Brain, Activity } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";

type ExerciseListProps = {
  stage: number;
  level: number;
  onSelectExercise: (id: string, name: string) => void;
}

export const EXERCISES = [
  // Stage 1
  { id: "direction", stage: 1, name: "Note Direction", desc: "Determine if sequence moves up or down.", icon: ArrowUpDown },
  { id: "melodic-contour", stage: 1, name: "Melodic Contour", desc: "Determine if melody goes Up-Down or Down-Up.", icon: ArrowUpDown },
  { id: "single-chord", stage: 1, name: "Single vs Chord", desc: "Identify a single note or a chord.", icon: Music },
  { id: "pitch-memory", stage: 1, name: "Pitch Memory", desc: "Internalize and remember a target note.", icon: Brain },
  { id: "interval-2-3", stage: 1, name: "Seconds vs Thirds", desc: "Identify 2nd vs 3rd interval.", icon: Music },
  { id: "note-duration-basic", stage: 1, name: "Note Duration (Basic)", desc: "Whole, Half, or Quarter note.", icon: Timer },
  
  // Stage 2
  { id: "major-minor", stage: 2, name: "Major vs Minor", desc: "Identify major or minor scale melody.", icon: Piano },
  { id: "consonance-dissonance", stage: 2, name: "Consonance vs Dissonance", desc: "Identify consonant or dissonant intervals.", icon: Activity },
  { id: "tuning", stage: 2, name: "Tuning", desc: "Identify if note is in tune, sharp, or flat.", icon: Target },
  { id: "note-duration-extended", stage: 2, name: "Note Duration (Extended)", desc: "Includes eighth and sixteenth notes.", icon: Timer },
  { id: "interval-4-5", stage: 2, name: "Fourths vs Fifths", desc: "Identify 4th vs 5th interval.", icon: Music },
  
  // Stage 3
  { id: "interval-training", stage: 3, level: 6, name: "Interval Training", desc: "2nd through 7th intervals.", icon: ArrowUpDown },
  { id: "chord-quality", stage: 3, level: 6, name: "Chord Quality", desc: "Major, Minor, Augmented, Diminished triads.", icon: Piano },
  { id: "scale-type", stage: 3, level: 6, name: "Scale Type", desc: "Major and various minor scales.", icon: Rainbow },
  { id: "time-sig", stage: 3, level: 6, name: "Time Signature", desc: "Identify time signature from a melody.", icon: Timer },
  { id: "seventh-chords", stage: 3, level: 7, name: "7th Chord Quality", desc: "Add 7ths to chord recognition.", icon: Piano },
  { id: "chord-inversions", stage: 3, level: 8, name: "Chord Inversions", desc: "Identify inverted chords.", icon: Piano },
  { id: "cadences", stage: 3, level: 8, name: "Cadences", desc: "Authentic, Plagal, Deceptive, Half.", icon: Home },
  { id: "interval-extended", stage: 3, level: 9, name: "Extended Intervals", desc: "Intervals across multiple octaves.", icon: ArrowUpDown },
  { id: "cadences-extended", stage: 3, level: 9, name: "Extended Cadences", desc: "Longer cadence resolution.", icon: Home },
  { id: "advanced-scales", stage: 3, level: 10, name: "Advanced Scales", desc: "Pentatonic, Blues, Whole Tone.", icon: Rainbow },
  { id: "wide-intervals", stage: 3, level: 10, name: "Wide Intervals", desc: "Intervals up to two octaves.", icon: ArrowUpDown },
  
  // Stage 4
  { id: "exact-note", stage: 4, name: "Exact Note Recognition", desc: "Identify the exact note being played.", icon: Target },
  { id: "mode-classification", stage: 4, name: "Mode Classification", desc: "Identify Dorian, Phrygian, Lydian, etc.", icon: Compass },
  { id: "very-wide-intervals", stage: 4, name: "Very Wide Intervals", desc: "Intervals across 3 octaves.", icon: ArrowUpDown },
];

const STAGE_1_2_4_QUIZZES = [1, 2, 4].map(stage => ({
    id: `stage-${stage}-quiz`,
    stage,
    name: `Stage ${stage} Quiz`,
    desc: "Test your mastery of all topics in this stage! 20 questions, XP rewards.",
    icon: Target,
    isQuiz: true,
}));

const STAGE_3_QUIZZES = [6, 7, 8, 9, 10].map(level => ({
    id: `stage-3-level-${level}-quiz`,
    stage: 3,
    level,
    name: `Level ${level} Quiz`,
    desc: `Test your mastery of all Level ${level} topics! 20 questions, XP rewards.`,
    icon: Target,
    isQuiz: true,
}));

export const ALL_EXERCISES = [
  ...STAGE_1_2_4_QUIZZES,
  ...STAGE_3_QUIZZES,
  ...EXERCISES
];

export function ExerciseList({ stage, level, onSelectExercise }: ExerciseListProps) {
  const filtered = ALL_EXERCISES.filter(ex => {
    if (ex.stage !== stage) return false;
    if (stage === 3 && (ex as any).level && (ex as any).level > level) return false;
    if (stage === 3 && (ex as any).isQuiz && (ex as any).level !== level) return false;
    return true;
  }).sort((a: any, b: any) => (b.level || 0) - (a.level || 0));

  // Light mode: vibrant gradients per stage. Dark mode: warm dark base with unique accent glow per stage.
  const getStageClasses = (s: number) => {
    if (s === 1) return {
      color: "text-orange-600 dark:text-white", bgIcon: "bg-orange-500/10 dark:bg-white/20",
      lightBg: "absolute inset-0 bg-white/80 dark:hidden",
      darkBg: "absolute inset-0 bg-[#1a1210] hidden dark:block",
      darkAccent: "absolute -bottom-10 -right-10 w-48 h-48 bg-orange-600/20 rounded-full blur-3xl hidden dark:block",
      darkAccent2: "absolute -top-10 -left-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl hidden dark:block",
      glowClass: "hover:shadow-[0_0_30px_rgba(234,88,12,0.1)] dark:hover:shadow-[0_0_20px_rgba(234,88,12,0.15)]",
      lightBorder: "border-orange-200 dark:border-orange-800/40",
      topAccent: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 to-amber-400 dark:from-orange-500/40 dark:via-amber-500/20 dark:to-transparent",
    };
    if (s === 2) return {
      color: "text-amber-600 dark:text-white", bgIcon: "bg-amber-500/10 dark:bg-white/20",
      lightBg: "absolute inset-0 bg-white/80 dark:hidden",
      darkBg: "absolute inset-0 bg-[#171012] hidden dark:block",
      darkAccent: "absolute -bottom-10 -right-10 w-48 h-48 bg-amber-600/20 rounded-full blur-3xl hidden dark:block",
      darkAccent2: "absolute -top-10 -left-10 w-32 h-32 bg-red-500/10 rounded-full blur-3xl hidden dark:block",
      glowClass: "hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] dark:hover:shadow-[0_0_20px_rgba(225,29,72,0.15)]",
      lightBorder: "border-amber-200 dark:border-amber-800/40",
      topAccent: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-yellow-400 dark:from-orange-500/40 dark:via-amber-500/20 dark:to-transparent",
    };
    if (s === 3) return {
      color: "text-amber-600 dark:text-white", bgIcon: "bg-amber-500/10 dark:bg-white/20",
      lightBg: "absolute inset-0 bg-white/80 dark:hidden",
      darkBg: "absolute inset-0 bg-[#150e10] hidden dark:block",
      darkAccent: "absolute -bottom-10 -right-10 w-48 h-48 bg-red-700/20 rounded-full blur-3xl hidden dark:block",
      darkAccent2: "absolute -top-10 -left-10 w-32 h-32 bg-orange-600/10 rounded-full blur-3xl hidden dark:block",
      glowClass: "hover:shadow-[0_0_30px_rgba(244,63,94,0.1)] dark:hover:shadow-[0_0_20px_rgba(185,28,28,0.15)]",
      lightBorder: "border-amber-200 dark:border-red-800/40",
      topAccent: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-orange-400 dark:from-orange-500/40 dark:via-amber-500/20 dark:to-transparent",
    };
    return {
      color: "text-yellow-600 dark:text-white", bgIcon: "bg-yellow-500/10 dark:bg-white/20",
      lightBg: "absolute inset-0 bg-white/80 dark:hidden",
      darkBg: "absolute inset-0 bg-[#18140e] hidden dark:block",
      darkAccent: "absolute -bottom-10 -right-10 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl hidden dark:block",
      darkAccent2: "absolute -top-10 -left-10 w-32 h-32 bg-yellow-600/10 rounded-full blur-3xl hidden dark:block",
      glowClass: "hover:shadow-[0_0_30px_rgba(250,204,21,0.1)] dark:hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]",
      lightBorder: "border-yellow-200 dark:border-amber-800/40",
      topAccent: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 dark:from-orange-500/40 dark:via-amber-500/20 dark:to-transparent",
    };
  }

  const { color, bgIcon, lightBg, darkBg, darkAccent, darkAccent2, glowClass, lightBorder, topAccent } = getStageClasses(stage);
  
  const [expandedStatsId, setExpandedStatsId] = useState<string | null>(null);
  const { user } = useAuth();

  const getExerciseStats = (id: string) => {
    if (!user) return null;
    const saved = localStorage.getItem(`eartrain_stats_${user.id}_${id}`);
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    if (!parsed || !parsed.attempts || parsed.attempts === 0) return null;

    const history = parsed.history as { attempt: number, score: number }[];
    const avg = Math.round(history.reduce((acc, curr) => acc + curr.score, 0) / history.length);
    const best = Math.max(...history.map(h => h.score));

    return {
      attempts: parsed.attempts,
      average: `${avg}%`,
      best: `${best}%`,
      history
    };
  };

  return (
    <div>
      <h3 className="text-muted-foreground text-sm font-bold uppercase tracking-widest mb-5 ml-1">Available Exercises</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {filtered.map((ex) => {
          const Icon = ex.icon;
          return (
            <Card key={ex.id} onClick={() => onSelectExercise(ex.id, ex.name)} className={`group cursor-pointer border flex flex-col justify-between min-h-[240px] transition-all duration-500 relative overflow-hidden hover:scale-[1.02] ${glowClass} ${lightBorder} ${(ex as any).isQuiz ? 'ring-2 ring-orange-500 shadow-xl shadow-orange-500/20' : ''}`}>
              {/* Light mode: white bg */}
              {(ex as any).isQuiz && <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-amber-500/10 dark:from-orange-500/20 dark:to-amber-500/20" />}
              <div className={lightBg} />
              {/* Dark mode: warm dark base + subtle colored accent blobs */}
              <div className={darkBg} />
              <div className={darkAccent} />
              <div className={darkAccent2} />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-transparent group-hover:bg-black/5 dark:group-hover:bg-transparent transition-colors" />
              {/* Top accent line */}
              <div className={topAccent} />
              
              {(ex as any).isQuiz && (
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-orange-500 text-white text-[10px] font-black tracking-widest shadow-md z-30 animate-pulse">
                  QUIZ
                </div>
              )}
              
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-orange-500/10 dark:bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:scale-110 border border-orange-200 dark:border-white/10 z-20">
                <div className={`w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-orange-500 dark:border-l-white border-b-[6px] border-b-transparent ml-1`}></div>
              </div>
              <div className="p-8 z-10 relative">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${bgIcon} dark:bg-white/5 dark:border dark:border-white/10 shadow-inner`}>
                    <Icon className={`w-7 h-7 ${color} dark:text-orange-300`} />
                  </div>
                </div>
                <h4 className="font-serif text-2xl font-bold text-orange-950 dark:text-white mb-3 tracking-tight leading-tight group-hover:text-orange-900 dark:group-hover:text-white transition-colors">{ex.name}</h4>
                <p className="text-sm text-orange-800/70 dark:text-white/60 mb-5 font-semibold leading-relaxed">{ex.desc}</p>
                
                {(ex as any).level && (
                  <span className="inline-block px-3 py-1.5 rounded-md text-xs font-extrabold text-orange-500 bg-orange-500/10">
                    Level {(ex as any).level}+
                  </span>
                )}
              </div>
              
              {/* View Stats Section */}
              <div 
                className="relative z-20 border-t border-black/5 dark:border-white/5 bg-black/5 dark:bg-black/40 backdrop-blur-sm mt-auto"
                onClick={(e) => {
                  e.stopPropagation();
                  setExpandedStatsId(expandedStatsId === ex.id ? null : ex.id);
                }}
              >
                <div className="py-3 px-4 flex items-center justify-center gap-2 text-sm font-bold text-orange-800/60 dark:text-white/50 hover:text-orange-900 dark:hover:text-white transition-colors">
                  <BarChart className="w-4 h-4" />
                  {expandedStatsId === ex.id ? 'Hide Stats' : 'View Stats'}
                  {expandedStatsId === ex.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
                
                {expandedStatsId === ex.id && (
                  (() => {
                    const stats = getExerciseStats(ex.id);
                    if (!stats) {
                      return (
                        <div className="p-6 border-t border-black/5 dark:border-white/5 animate-in slide-in-from-top-2 relative overflow-hidden" onClick={e => e.stopPropagation()}>
                          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/5 dark:bg-white/5 backdrop-blur-md">
                            <span className="px-4 py-2 bg-white/80 dark:bg-black/60 rounded-xl font-black text-orange-900 dark:text-orange-200 shadow-xl border border-orange-200 dark:border-orange-500/30">
                              You haven't done this exercise yet.
                            </span>
                          </div>
                          <div className="opacity-20 pointer-events-none select-none filter blur-sm">
                            <div className="grid grid-cols-4 gap-3 mb-6">
                              {[1, 2, 3, 4].map(i => (
                                <div key={i} className="bg-white dark:bg-white/5 rounded-xl p-3 text-center shadow-sm h-16"></div>
                              ))}
                            </div>
                            <div className="h-32 w-full bg-white dark:bg-white/5 rounded-xl"></div>
                          </div>
                        </div>
                      );
                    }
                    
                    return (
                      <div className="p-6 border-t border-black/5 dark:border-white/5 animate-in slide-in-from-top-2" onClick={e => e.stopPropagation()}>
                        <div className="grid grid-cols-4 gap-3 mb-6">
                          <div className="bg-white dark:bg-white/5 rounded-xl p-3 text-center shadow-sm">
                            <div className="text-xl font-black text-orange-950 dark:text-white">{stats.attempts}</div>
                            <div className="text-[10px] uppercase font-bold text-orange-800/60 dark:text-white/50">Attempts</div>
                          </div>
                          <div className="bg-white dark:bg-white/5 rounded-xl p-3 text-center shadow-sm">
                            <div className="text-xl font-black text-orange-950 dark:text-white">{stats.average}</div>
                            <div className="text-[10px] uppercase font-bold text-orange-800/60 dark:text-white/50">Average</div>
                          </div>
                          <div className="bg-white dark:bg-emerald-500/10 rounded-xl p-3 text-center shadow-sm border border-emerald-100 dark:border-emerald-500/20">
                            <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">{stats.best}</div>
                            <div className="text-[10px] uppercase font-bold text-emerald-700/60 dark:text-emerald-500/60">Best</div>
                          </div>
                          <div className="bg-white dark:bg-white/5 rounded-xl p-3 flex flex-col items-center justify-center shadow-sm">
                            <TrendingUp className="w-5 h-5 text-emerald-500 mb-1" />
                            <div className="text-[10px] uppercase font-bold text-orange-800/60 dark:text-white/50">Trend</div>
                          </div>
                        </div>
                        
                        <div className="h-32 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={stats.history}>
                              <XAxis dataKey="attempt" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#888'}} />
                              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#888'}} domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} />
                              <RechartsTooltip 
                                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                                itemStyle={{ color: '#fff' }}
                                formatter={(value: number) => [`${value}%`, 'Score']}
                              />
                              <Line type="monotone" dataKey="score" stroke="#f97316" strokeWidth={3} dot={{r: 4, fill: '#f97316', strokeWidth: 0}} activeDot={{r: 6}} />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
