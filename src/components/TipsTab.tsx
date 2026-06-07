import { useState, useEffect } from "react";
import { playNote, stopAllAudio, initAudio } from "@/lib/audio";
import { Card } from "./ui/card";
import { Music, Cake, Crown, Sun, Heart, Tv, ArrowUp, ArrowDown, ChevronDown, ChevronRight, Waves, Compass, Home, Rainbow, Smile, Target, Star, Cloud } from "lucide-react";

export function TipsTab() {
  const [expandedSection, setExpandedSection] = useState<string | null>("Interval Song References");
  const [intervalDir, setIntervalDir] = useState<"asc" | "desc">("asc");
  const [activeAudio, setActiveAudio] = useState<string | null>(null);

  useEffect(() => {
    return () => { stopAllAudio(); };
  }, []);

  const handlePlaySequence = (dir: string, id: number) => {
    const key = `${dir}_${id}`;
    if (activeAudio === key) {
      stopAllAudio();
      setActiveAudio(null);
      return;
    }
    
    stopAllAudio();
    initAudio();
    setActiveAudio(key);
    
    const seq = melodies[key];
    if (!seq) return;
    
    // Play the pure interval first
    playNote(seq.i[0].n, seq.i[0].o, 1.0, 1, 0);
    playNote(seq.i[1].n, seq.i[1].o, 1.0, 1, 1000);
    
    // Pause 1 second, then play the full melody excerpt
    const offset = 3000;
    seq.m.forEach(note => {
      playNote(note.n, note.o, note.d || 0.5, 1, offset + note.t);
    });
    
    // Reset active audio state after sequence finishes
    const totalTime = offset + Math.max(...seq.m.map(n => n.t)) + 1500;
    setTimeout(() => {
      setActiveAudio(prev => prev === key ? null : prev);
    }, totalTime);
  };


type AudioSequence = {
  i: [{n: string, o: number}, {n: string, o: number}]; // interval
  m: {n: string, o: number, t: number, d?: number}[]; // melody with optional custom duration
};

const melodies: Record<string, AudioSequence> = {
  "asc_1": {
    i: [{n: "E", o: 3}, {n: "F", o: 3}],
    m: [{n: "E", o: 3, t: 0, d: 0.5}, {n: "F", o: 3, t: 500, d: 0.5}, {n: "E", o: 3, t: 1000, d: 0.5}, {n: "F", o: 3, t: 1400, d: 0.5}, {n: "E", o: 3, t: 1700, d: 0.4}, {n: "F", o: 3, t: 1900, d: 0.4}, {n: "E", o: 3, t: 2100, d: 0.4}, {n: "F", o: 3, t: 2300, d: 0.4}]
  },
  "asc_2": {
    i: [{n: "C", o: 4}, {n: "D", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 0.3}, {n: "C", o: 4, t: 300, d: 0.3}, {n: "D", o: 4, t: 600, d: 0.6}, {n: "C", o: 4, t: 1200, d: 0.6}, {n: "F", o: 4, t: 1800, d: 0.6}, {n: "E", o: 4, t: 2400, d: 1.0}]
  },
  "asc_3": {
    i: [{n: "A", o: 3}, {n: "C", o: 4}],
    m: [{n: "A", o: 3, t: 0, d: 0.4}, {n: "C", o: 4, t: 400, d: 0.8}, {n: "D", o: 4, t: 1200, d: 0.4}, {n: "E", o: 4, t: 1600, d: 0.8}, {n: "F", o: 4, t: 2400, d: 0.4}, {n: "E", o: 4, t: 2800, d: 0.8}]
  },
  "asc_4": {
    i: [{n: "C", o: 4}, {n: "E", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 0.4}, {n: "E", o: 4, t: 400, d: 0.4}, {n: "F", o: 4, t: 800, d: 0.4}, {n: "G", o: 4, t: 1200, d: 1.5}, {n: "C", o: 4, t: 2700, d: 0.4}, {n: "E", o: 4, t: 3100, d: 0.4}, {n: "F", o: 4, t: 3500, d: 0.4}, {n: "G", o: 4, t: 3900, d: 1.5}]
  },
  "asc_5": {
    i: [{n: "C", o: 4}, {n: "F", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "F", o: 4, t: 800, d: 0.8}, {n: "F", o: 4, t: 1600, d: 0.4}, {n: "F", o: 4, t: 2000, d: 0.8}]
  },
  "asc_6": {
    i: [{n: "C", o: 4}, {n: "F#", o: 4}],
    m: [{n: "C", o: 4, t: 0, d: 0.8}, {n: "F#", o: 4, t: 800, d: 0.6}, {n: "G", o: 4, t: 1400, d: 1.0}]
  },
  "desc_1": {
    i: [{n: "C", o: 5}, {n: "B", o: 4}],
    m: [{n: "C", o: 5, t: 0, d: 0.8}, {n: "B", o: 4, t: 800, d: 0.6}, {n: "A", o: 4, t: 1400, d: 0.6}, {n: "G", o: 4, t: 2000, d: 1.2}]
  },
  "desc_2": {
    i: [{n: "E", o: 4}, {n: "D", o: 4}],
    m: [{n: "E", o: 4, t: 0, d: 0.4}, {n: "D", o: 4, t: 400, d: 0.4}, {n: "C", o: 4, t: 800, d: 0.4}, {n: "D", o: 4, t: 1200, d: 0.4}, {n: "E", o: 4, t: 1600, d: 0.4}, {n: "E", o: 4, t: 2000, d: 0.4}, {n: "E", o: 4, t: 2400, d: 0.8}]
  },
  "desc_3": {
    i: [{n: "G", o: 4}, {n: "E", o: 4}],
    m: [{n: "G", o: 4, t: 0, d: 0.8}, {n: "E", o: 4, t: 800, d: 1.2}, {n: "E", o: 4, t: 2000, d: 0.4}, {n: "G", o: 4, t: 2400, d: 0.4}, {n: "A", o: 4, t: 2800, d: 0.8}, {n: "G", o: 4, t: 3600, d: 0.8}]
  },
  "desc_4": {
    i: [{n: "E", o: 4}, {n: "C", o: 4}],
    m: [{n: "E", o: 4, t: 0, d: 1.0}, {n: "C", o: 4, t: 1000, d: 1.5}]
  },
  "desc_5": {
    i: [{n: "G", o: 4}, {n: "D", o: 4}],
    m: [{n: "G", o: 4, t: 0, d: 0.8}, {n: "G", o: 4, t: 800, d: 0.4}, {n: "D", o: 4, t: 1200, d: 0.8}, {n: "G", o: 4, t: 2000, d: 0.4}, {n: "A", o: 4, t: 2400, d: 0.8}, {n: "D", o: 4, t: 3200, d: 0.8}]
  },
  "desc_6": {
    i: [{n: "F", o: 4}, {n: "B", o: 3}],
    m: [{n: "F", o: 4, t: 0, d: 0.6}, {n: "B", o: 3, t: 600, d: 0.6}, {n: "F", o: 4, t: 1200, d: 0.6}, {n: "B", o: 3, t: 1800, d: 0.6}]
  }
};


  const ascIntervals = [
    { id: 1, name: "Minor 2nd", dir: "↑ ascending", song: "Jaws Theme", desc: 'The menacing two-note motif', icon: Waves, iconColor: "text-red-700 dark:text-red-200", bg: "bg-red-500/10 dark:bg-red-500/30", border: "border-red-400/30" },
    { id: 2, name: "Major 2nd", dir: "↑ ascending", song: "Happy Birthday", desc: '"Hap-py Birth-day to you"', icon: Cake, iconColor: "text-orange-700 dark:text-orange-200", bg: "bg-orange-500/10 dark:bg-orange-500/30", border: "border-orange-400/30" },
    { id: 3, name: "Minor 3rd", dir: "↑ ascending", song: "Greensleeves", desc: 'The opening melody "A-las my love"', icon: Crown, iconColor: "text-amber-700 dark:text-amber-200", bg: "bg-amber-500/10 dark:bg-amber-500/30", border: "border-amber-400/30" },
    { id: 4, name: "Major 3rd", dir: "↑ ascending", song: "When the Saints", desc: '"Oh when the saints" — first leap', icon: Sun, iconColor: "text-yellow-700 dark:text-yellow-200", bg: "bg-yellow-500/10 dark:bg-yellow-500/30", border: "border-yellow-400/30" },
    { id: 5, name: "Perfect 4th", dir: "↑ ascending", song: "Here Comes the Bride", desc: 'The iconic wedding march opening', icon: Heart, iconColor: "text-orange-600 dark:text-orange-300", bg: "bg-orange-500/10 dark:bg-orange-500/30", border: "border-orange-400/30" },
    { id: 7, name: "Perfect 5th", dir: "↑ ascending", song: "Star Wars Theme", desc: 'The heroic opening jump', icon: Star, iconColor: "text-blue-600 dark:text-blue-300", bg: "bg-blue-500/10 dark:bg-blue-500/30", border: "border-blue-400/30" },
    { id: 8, name: "Minor 6th", dir: "↑ ascending", song: "The Entertainer", desc: 'The upbeat ragtime leap', icon: Music, iconColor: "text-purple-600 dark:text-purple-300", bg: "bg-purple-500/10 dark:bg-purple-500/30", border: "border-purple-400/30" },
    { id: 9, name: "Major 6th", dir: "↑ ascending", song: "NBC Chimes", desc: 'The famous three-note broadcast tone', icon: Tv, iconColor: "text-indigo-600 dark:text-indigo-300", bg: "bg-indigo-500/10 dark:bg-indigo-500/30", border: "border-indigo-400/30" },
    { id: 10, name: "Minor 7th", dir: "↑ ascending", song: "Star Trek (Original)", desc: 'The final frontier melody', icon: Star, iconColor: "text-cyan-600 dark:text-cyan-300", bg: "bg-cyan-500/10 dark:bg-cyan-500/30", border: "border-cyan-400/30" },
    { id: 11, name: "Major 7th", dir: "↑ ascending", song: "Take On Me (Chorus)", desc: 'The high "Take On Me"', icon: Heart, iconColor: "text-pink-600 dark:text-pink-300", bg: "bg-pink-500/10 dark:bg-pink-500/30", border: "border-pink-400/30" },
    { id: 12, name: "Perfect Octave", dir: "↑ ascending", song: "Over the Rainbow", desc: '"Some-where over the rainbow"', icon: Cloud, iconColor: "text-emerald-600 dark:text-emerald-300", bg: "bg-emerald-500/10 dark:bg-emerald-500/30", border: "border-emerald-400/30" },
    { id: 13, name: "Tritone", dir: "↑ ascending", song: "The Simpsons Theme", desc: '"The Simp-sons" — the opening leap', icon: Tv, iconColor: "text-red-600 dark:text-red-300", bg: "bg-red-500/10 dark:bg-red-500/30", border: "border-red-400/30" },
  ];

  const descIntervals = [
    { id: 1, name: "Minor 2nd", dir: "↓ descending", song: "Joy to the World", desc: 'First two notes "Joy to"', icon: Waves, iconColor: "text-red-700 dark:text-red-200", bg: "bg-red-500/10 dark:bg-red-500/30", border: "border-red-400/30" },
    { id: 2, name: "Major 2nd", dir: "↓ descending", song: "Mary Had a Little Lamb", desc: '"Ma-ry" first two notes', icon: Cake, iconColor: "text-orange-700 dark:text-orange-200", bg: "bg-orange-500/10 dark:bg-orange-500/30", border: "border-orange-400/30" },
    { id: 3, name: "Minor 3rd", dir: "↓ descending", song: "Hey Jude", desc: '"Hey Jude" opening', icon: Crown, iconColor: "text-amber-700 dark:text-amber-200", bg: "bg-amber-500/10 dark:bg-amber-500/30", border: "border-amber-400/30" },
    { id: 4, name: "Major 3rd", dir: "↓ descending", song: "Swing Low, Sweet Chariot", desc: '"Swing low"', icon: Sun, iconColor: "text-yellow-700 dark:text-yellow-200", bg: "bg-yellow-500/10 dark:bg-yellow-500/30", border: "border-yellow-400/30" },
    { id: 5, name: "Perfect 4th", dir: "↓ descending", song: "O Come, All Ye Faithful", desc: '"O come"', icon: Heart, iconColor: "text-orange-600 dark:text-orange-300", bg: "bg-orange-500/10 dark:bg-orange-500/30", border: "border-orange-400/30" },
    { id: 7, name: "Perfect 5th", dir: "↓ descending", song: "Flintstones Theme", desc: 'The "Yabba dabba doo" drop', icon: Star, iconColor: "text-blue-600 dark:text-blue-300", bg: "bg-blue-500/10 dark:bg-blue-500/30", border: "border-blue-400/30" },
    { id: 8, name: "Minor 6th", dir: "↓ descending", song: "Love Story Theme", desc: 'The melancholic melody drop', icon: Heart, iconColor: "text-purple-600 dark:text-purple-300", bg: "bg-purple-500/10 dark:bg-purple-500/30", border: "border-purple-400/30" },
    { id: 9, name: "Major 6th", dir: "↓ descending", song: "Nobody Knows the Trouble", desc: 'The classic spiritual opening', icon: Music, iconColor: "text-indigo-600 dark:text-indigo-300", bg: "bg-indigo-500/10 dark:bg-indigo-500/30", border: "border-indigo-400/30" },
    { id: 10, name: "Minor 7th", dir: "↓ descending", song: "Watermelon Man", desc: 'The funky jazz opening drop', icon: Star, iconColor: "text-cyan-600 dark:text-cyan-300", bg: "bg-cyan-500/10 dark:bg-cyan-500/30", border: "border-cyan-400/30" },
    { id: 11, name: "Major 7th", dir: "↓ descending", song: "I Love You (Cole Porter)", desc: 'The jazz standard opening', icon: Heart, iconColor: "text-pink-600 dark:text-pink-300", bg: "bg-pink-500/10 dark:bg-pink-500/30", border: "border-pink-400/30" },
    { id: 12, name: "Perfect Octave", dir: "↓ descending", song: "Willow Weep for Me", desc: 'The dramatic bluesy drop', icon: Cloud, iconColor: "text-emerald-600 dark:text-emerald-300", bg: "bg-emerald-500/10 dark:bg-emerald-500/30", border: "border-emerald-400/30" },
    { id: 13, name: "Tritone", dir: "↓ descending", song: "European Police Siren", desc: 'The classic high-low siren', icon: Tv, iconColor: "text-red-600 dark:text-red-300", bg: "bg-red-500/10 dark:bg-red-500/30", border: "border-red-400/30" },
  ];

  const intervals = intervalDir === "asc" ? ascIntervals : descIntervals;

  const sections = [
    {
      title: "Interval Song References",
      stage: "Stages 1-3",
      icon: Music,
      content: (
        <>
          <p className="text-base text-orange-900 dark:text-orange-100 mb-8 mt-2 font-medium">
            Each example first plays the <strong className="text-orange-950 dark:text-white font-bold">interval</strong> by itself, pauses, then plays the full melody so you can hear it in context.
          </p>
          
          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setIntervalDir("asc")}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-black shadow-md transition-colors ${intervalDir === 'asc' ? 'bg-orange-500 text-white dark:text-black hover:bg-orange-600 dark:hover:bg-orange-400' : 'bg-white/50 dark:bg-white/10 border border-black/10 dark:border-white/20 text-orange-950 dark:text-white hover:bg-white/70 dark:hover:bg-white/20'}`}
            >
              <ArrowUp className="w-4 h-4"/> Ascending
            </button>
            <button 
              onClick={() => setIntervalDir("desc")}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-bold transition-colors ${intervalDir === 'desc' ? 'bg-orange-500 text-white dark:text-black hover:bg-orange-600 dark:hover:bg-orange-400' : 'bg-white/50 dark:bg-white/10 border border-black/10 dark:border-white/20 text-orange-950 dark:text-white hover:bg-white/70 dark:hover:bg-white/20'}`}
            >
              <ArrowDown className="w-4 h-4"/> Descending
            </button>
          </div>

          <div className="space-y-4">
            {intervals.map(inv => {
              const Icon = inv.icon;
              return (
                <div key={inv.id} className={`flex items-center p-5 rounded-2xl border ${inv.border} ${activeAudio === `${intervalDir}_${inv.id}` ? 'bg-orange-500/10 border-orange-500/50 scale-[1.02]' : 'bg-white/40 dark:bg-black/20 hover:bg-white/60 dark:hover:bg-black/30'} transition-all cursor-pointer shadow-sm`}
                  onClick={() => handlePlaySequence(intervalDir, inv.id)}>
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mr-6 transition-all ${activeAudio === `${intervalDir}_${inv.id}` ? 'bg-orange-500 text-white animate-pulse' : inv.bg}`}>
                    <Icon className={`w-7 h-7 ${inv.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-1.5">
                      <span className="font-black text-xl text-orange-950 dark:text-white">{inv.name}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-orange-800 dark:text-orange-200 bg-black/5 dark:bg-white/10 px-2.5 py-1 rounded">{inv.dir}</span>
                    </div>
                    <div className="text-sm text-orange-800 dark:text-orange-100 font-semibold mb-0.5">{inv.song}</div>
                    <div className="text-xs text-orange-700/70 dark:text-orange-200/70 italic">"{inv.desc}"</div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )
    },
    {
      title: "Major vs Minor",
      stage: "Stage 2",
      icon: Smile,
      content: (
        <div className="space-y-6 text-orange-900 dark:text-orange-100 leading-relaxed text-lg">
          <p>The core difference between Major and Minor is emotional resonance. <strong className="text-orange-950 dark:text-white">Major</strong> sounds bright, happy, and resolved (like a sunny day). <strong className="text-orange-950 dark:text-white">Minor</strong> sounds dark, sad, or tense (like a rainy day).</p>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-white/40 dark:bg-black/20 p-6 rounded-xl border border-orange-500/30 shadow-sm">
              <h4 className="font-bold text-orange-950 dark:text-white text-xl mb-2">Major</h4>
              <p className="text-sm text-orange-800 dark:text-orange-100">Interval pattern features a Major 3rd. It feels stable and uplifting.</p>
            </div>
            <div className="bg-white/40 dark:bg-black/20 p-6 rounded-xl border border-red-500/30 shadow-sm">
              <h4 className="font-bold text-orange-950 dark:text-white text-xl mb-2">Minor</h4>
              <p className="text-sm text-orange-800 dark:text-orange-100">Interval pattern features a Minor 3rd. It feels melancholy or tense.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Scale Recognition",
      stage: "Stage 3 (Levels 6-10)",
      icon: Rainbow,
      content: (
        <div className="space-y-6 text-orange-900 dark:text-orange-100 leading-relaxed text-lg">
          <p>Listening for specific altered notes is the key to scale recognition.</p>
          <ul className="list-disc pl-6 space-y-3">
            <li><strong className="text-orange-950 dark:text-white">Natural Minor</strong>: Standard minor scale, sounds somewhat medieval or folk-like.</li>
            <li><strong className="text-orange-950 dark:text-white">Harmonic Minor</strong>: Minor scale with a raised 7th. Distinctly "spooky" or Middle-Eastern sound.</li>
            <li><strong className="text-orange-950 dark:text-white">Melodic Minor</strong>: Raised 6th and 7th going up, natural minor going down. Sounds almost Major at the top.</li>
            <li><strong className="text-orange-950 dark:text-white">Pentatonic</strong>: 5-note scale. Sounds distinctly open, airy, and is impossible to play a dissonant note in.</li>
          </ul>
        </div>
      )
    },
    {
      title: "Cadence Recognition",
      stage: "Stage 3 (Levels 8-9)",
      icon: Home,
      content: (
        <div className="space-y-6 text-orange-900 dark:text-orange-100 leading-relaxed text-lg">
          <p>Cadences are musical punctuation marks at the end of phrases.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/40 dark:bg-black/20 p-5 rounded-xl border border-black/5 dark:border-white/10 shadow-sm"><strong className="text-orange-950 dark:text-white">Authentic (V → I)</strong><br/><span className="text-sm">The "period". Very final and satisfying.</span></div>
            <div className="bg-white/40 dark:bg-black/20 p-5 rounded-xl border border-black/5 dark:border-white/10 shadow-sm"><strong className="text-orange-950 dark:text-white">Plagal (IV → I)</strong><br/><span className="text-sm">The "Amen" cadence. Soft, spiritual resolution.</span></div>
            <div className="bg-white/40 dark:bg-black/20 p-5 rounded-xl border border-black/5 dark:border-white/10 shadow-sm"><strong className="text-orange-950 dark:text-white">Half (Anything → V)</strong><br/><span className="text-sm">The "comma". Unfinished, leaves you hanging.</span></div>
            <div className="bg-white/40 dark:bg-black/20 p-5 rounded-xl border border-black/5 dark:border-white/10 shadow-sm"><strong className="text-orange-950 dark:text-white">Deceptive (V → vi)</strong><br/><span className="text-sm">The "plot twist". Expects to end, but goes minor.</span></div>
          </div>
        </div>
      )
    },
    {
      title: "Mode Recognition",
      stage: "Stage 4",
      icon: Compass,
      content: (
        <div className="space-y-4 text-orange-900 dark:text-orange-100 leading-relaxed text-lg">
          <p>Modes are alterations of major/minor scales. Listen for the ONE note that makes it weird.</p>
          <div className="bg-white/40 dark:bg-black/20 p-6 rounded-xl border border-orange-500/20 shadow-sm">
            <h4 className="text-orange-950 dark:text-white font-bold mb-2">Major Modes</h4>
            <ul className="text-sm space-y-2 text-orange-800 dark:text-orange-100">
              <li>• <strong className="text-orange-950 dark:text-white">Lydian</strong>: Major with a #4. Sounds dreamy, floating, magical.</li>
              <li>• <strong className="text-orange-950 dark:text-white">Mixolydian</strong>: Major with a b7. Sounds rock/bluesy, dominant.</li>
            </ul>
          </div>
          <div className="bg-white/40 dark:bg-black/20 p-6 rounded-xl border border-red-500/20 shadow-sm">
            <h4 className="text-orange-950 dark:text-white font-bold mb-2">Minor Modes</h4>
            <ul className="text-sm space-y-2 text-orange-800 dark:text-orange-100">
              <li>• <strong className="text-orange-950 dark:text-white">Dorian</strong>: Minor with a raised 6. Sounds jazzy, heroic.</li>
              <li>• <strong className="text-orange-950 dark:text-white">Phrygian</strong>: Minor with a b2. Sounds dark, Spanish/flamenco.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Exact Note Recognition",
      stage: "Stage 4",
      icon: Target,
      content: (
        <div className="space-y-4 text-orange-900 dark:text-orange-100 leading-relaxed text-lg">
          <p>True absolute pitch is rare, but you can build <strong className="text-orange-950 dark:text-white">Pitch Memory</strong>.</p>
          <p>1. <strong className="text-orange-950 dark:text-white">Reference Songs</strong>: Memorize the exact pitch of your favorite song. (e.g. Let It Be is exactly C Major).</p>
          <p>2. <strong className="text-orange-950 dark:text-white">Vocal Resonance</strong>: Sing the lowest note you can comfortably hit. Memorize what note that is (e.g. E2). Use it as a measuring stick.</p>
          <p>3. <strong className="text-orange-950 dark:text-white">Timbre</strong>: On a piano, different keys have slightly different physical resonances. C major sounds "white" and clear, while Db sounds "warm" and fuzzy.</p>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-5xl mx-auto pb-20 space-y-6 animate-in fade-in zoom-in-95 duration-300">
      {sections.map((section, idx) => {
        const isExpanded = expandedSection === section.title;
        const Icon = section.icon;
        
        // Cycle through intense red/orange/yellow gradients for Dark mode, soft pastel gradients for Light mode
        const darkGradients = [
          "dark:from-red-900 dark:via-orange-900 dark:to-yellow-900 dark:border-orange-500/40",
          "dark:from-orange-900 dark:via-amber-900 dark:to-yellow-900 dark:border-yellow-500/40",
          "dark:from-rose-900 dark:via-red-900 dark:to-orange-900 dark:border-red-500/40",
          "dark:from-amber-900 dark:via-yellow-900 dark:to-orange-900 dark:border-amber-500/40",
          "dark:from-red-950 dark:via-rose-900 dark:to-red-800 dark:border-rose-500/40",
          "dark:from-yellow-900 dark:via-orange-900 dark:to-red-900 dark:border-orange-500/40",
        ];
        
        const lightGradients = [
          "from-orange-100 to-amber-100 border-orange-200",
          "from-amber-100 to-yellow-100 border-amber-200",
          "from-rose-100 to-orange-100 border-rose-200",
          "from-yellow-100 to-amber-100 border-yellow-200",
          "from-red-100 to-rose-100 border-red-200",
          "from-amber-100 to-orange-100 border-amber-200",
        ];

        const gradient = `${lightGradients[idx % lightGradients.length]} ${darkGradients[idx % darkGradients.length]}`;

        return (
          <Card key={section.title} className={`border shadow-2xl overflow-hidden bg-gradient-to-br ${gradient} transition-all duration-300`}>
            <div 
              className={`p-7 flex justify-between items-center cursor-pointer transition-colors ${isExpanded ? 'bg-black/5 dark:bg-black/20' : 'bg-transparent dark:bg-black/10 hover:bg-black/5 dark:hover:bg-black/20'}`}
              onClick={() => setExpandedSection(isExpanded ? null : section.title)}
            >
              <div className="flex items-center gap-5">
                <Icon className={`w-8 h-8 text-orange-600 dark:text-white drop-shadow-lg ${isExpanded ? 'scale-110 transition-transform' : ''}`} />
                <div>
                  <h3 className="font-serif text-3xl font-bold text-orange-950 dark:text-white mb-1">{section.title}</h3>
                  <p className="text-[12px] font-bold text-orange-600 dark:text-orange-200 uppercase tracking-widest">{section.stage}</p>
                </div>
              </div>
              {isExpanded ? <ChevronDown className="w-8 h-8 text-orange-800 dark:text-white" /> : <ChevronRight className="w-8 h-8 text-orange-800/70 dark:text-white/70" />}
            </div>
            
            {isExpanded && (
              <div className="px-7 pb-7 pt-4 bg-white/40 dark:bg-black/30 border-t border-black/5 dark:border-white/10 animate-in slide-in-from-top-4 duration-300">
                {section.content}
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
