const fs = require('fs');
const path = require('path');

const dir = 'src/components/lessons';

const template = (name, theoryText, demo1Name, demo2Name, isUpDown, tryItText, tryItOpts) => `
import { useState, useRef } from "react";
import { PianoKeyboard } from "./PianoKeyboard";
import { Button } from "@/components/ui/button";
import { Play, Check, X, ChevronRight } from "lucide-react";
import { playSequenceWithUI, SequenceEvent, stopAllAudio } from "@/lib/audio";
import { Link } from "react-router-dom";

export function ${name}Lesson() {
  const [activeNotes, setActiveNotes] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Try It State
  const [unlocked, setUnlocked] = useState(false);
  const [quizStatus, setQuizStatus] = useState<"idle" | "playing" | "wrong" | "correct">("idle");
  const targetDirection = useRef<string>("${tryItOpts[0]}");

  const playDemo1 = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    const events: SequenceEvent[] = ${demo1Name.events};
    await playSequenceWithUI(events, setActiveNotes);
    setIsPlaying(false);
  };

  const playDemo2 = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    const events: SequenceEvent[] = ${demo2Name.events};
    await playSequenceWithUI(events, setActiveNotes);
    setIsPlaying(false);
  };

  const currentSequence = useRef<SequenceEvent[]>([]);

  const generateQuiz = () => {
      const isFirst = Math.random() > 0.5;
      targetDirection.current = isFirst ? "${tryItOpts[0]}" : "${tryItOpts[1]}";
      
      const events: SequenceEvent[] = isFirst ? ${demo1Name.events} : ${demo2Name.events};
      currentSequence.current = events;
  };

  const playTryIt = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setQuizStatus("playing");
    
    if (currentSequence.current.length === 0) {
      generateQuiz();
    }
    
    await playSequenceWithUI(currentSequence.current, () => {}); 
    
    setIsPlaying(false);
    setQuizStatus(prev => prev === "wrong" ? "wrong" : "idle");
  };

  const handleGuess = (guess: string) => {
    if (quizStatus === "playing" || isPlaying) return;
    if (guess === targetDirection.current) {
      setQuizStatus("correct");
      setUnlocked(true);
      setTimeout(() => {
        generateQuiz();
        setQuizStatus("idle");
      }, 1500);
    } else {
      setQuizStatus("wrong");
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Brief Text */}
      <div className="prose prose-orange dark:prose-invert max-w-none">
        <p className="text-lg md:text-xl leading-relaxed text-stone-700 dark:text-stone-300 mb-6">
          ${theoryText}
        </p>
      </div>

      {/* Visual Anchor */}
      <div className="bg-stone-100 dark:bg-stone-900/50 rounded-2xl p-6 border border-stone-200 dark:border-stone-800">
        <PianoKeyboard startNote="C3" endNote="B4" activeNotes={activeNotes} />
      </div>

      {/* Audio Demos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          className="h-auto p-6 flex flex-col items-center justify-center gap-3 border-orange-200 dark:border-orange-900 hover:bg-orange-50 dark:hover:bg-orange-900/20"
          onClick={playDemo1}
          disabled={isPlaying}
        >
          <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center text-orange-600 dark:text-orange-400">
            <Play className="w-6 h-6 ml-1" />
          </div>
          <span className="font-bold text-lg">Audio Demo: ${demo1Name.label}</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-auto p-6 flex flex-col items-center justify-center gap-3 border-sky-200 dark:border-sky-900 hover:bg-sky-50 dark:hover:bg-sky-900/20"
          onClick={playDemo2}
          disabled={isPlaying}
        >
          <div className="w-12 h-12 rounded-full bg-sky-100 dark:bg-sky-900/50 flex items-center justify-center text-sky-600 dark:text-sky-400">
            <Play className="w-6 h-6 ml-1" />
          </div>
          <span className="font-bold text-lg">Audio Demo: ${demo2Name.label}</span>
        </Button>
      </div>

      {/* Try It Mechanic */}
      <div className="mt-12 pt-8 border-t border-stone-200 dark:border-stone-800">
        <h3 className="text-2xl font-bold mb-4">Try It Yourself!</h3>
        <p className="text-stone-600 dark:text-stone-400 mb-6">${tryItText}</p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button 
            size="lg"
            onClick={playTryIt}
            disabled={isPlaying}
            className="w-full sm:w-auto gap-2 bg-stone-800 hover:bg-stone-700 text-white"
          >
            <Play className="w-4 h-4" /> Hear Sequence
          </Button>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <Button 
              size="lg"
              variant="outline"
              disabled={isPlaying}
              className={\`flex-1 sm:w-32 border-2 \${quizStatus === 'correct' && targetDirection.current === '${tryItOpts[0]}' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : quizStatus === 'wrong' && targetDirection.current === '${tryItOpts[0]}' ? 'border-rose-500 bg-rose-50 text-rose-600' : 'hover:border-orange-500'}\`}
              onClick={() => handleGuess("${tryItOpts[0]}")}
            >
              ${tryItOpts[0]}
            </Button>
            <Button 
              size="lg"
              variant="outline"
              disabled={isPlaying}
              className={\`flex-1 sm:w-32 border-2 \${quizStatus === 'correct' && targetDirection.current === '${tryItOpts[1]}' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : quizStatus === 'wrong' && targetDirection.current === '${tryItOpts[1]}' ? 'border-rose-500 bg-rose-50 text-rose-600' : 'hover:border-sky-500'}\`}
              onClick={() => handleGuess("${tryItOpts[1]}")}
            >
              ${tryItOpts[1]}
            </Button>
          </div>
        </div>
        
        {quizStatus === "wrong" && (
           <div className="mt-4 text-rose-600 font-medium animate-in fade-in slide-in-from-top-2">
             <p className="font-bold mb-1"><X className="w-4 h-4 inline-block mr-1 mb-0.5" /> Incorrect! Let's break it down.</p>
             <p className="text-sm">If you guessed {targetDirection.current === "${tryItOpts[0]}" ? "${tryItOpts[1]}" : "${tryItOpts[0]}"}, try listening again and comparing the notes.</p>
           </div>
        )}

        {unlocked && (
          <div className="mt-8 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center justify-between animate-in fade-in slide-in-from-bottom-4">
            <div className="text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-2">
              <Check className="w-5 h-5" /> Lesson Unlocked! Great ear!
            </div>
            <Link to="/exercises">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                Go to Exercise <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        )}
      </div>

    </div>
  )
}
`;

const melodic = template('MelodicContour',
  "When notes are played in succession, they create a melody. The shape of this melody—whether it goes up, down, or changes direction—is called its contour. An Up-Down contour starts low, peaks in the middle, and goes back down. A Down-Up contour starts high, dips in the middle, and goes back up.",
  { label: 'Up-Down', events: `[{ notes: [{ note: "C", octave: 4 }], duration: 1, gapAfter: 0 }, { notes: [{ note: "F", octave: 4 }], duration: 1, gapAfter: 0 }, { notes: [{ note: "D", octave: 4 }], duration: 1, gapAfter: 0.5 }]` },
  { label: 'Down-Up', events: `[{ notes: [{ note: "G", octave: 4 }], duration: 1, gapAfter: 0 }, { notes: [{ note: "D", octave: 4 }], duration: 1, gapAfter: 0 }, { notes: [{ note: "F", octave: 4 }], duration: 1, gapAfter: 0.5 }]` },
  true,
  "Press play to hear a hidden melody, then identify if its contour is Up-Down or Down-Up.",
  ["Up-Down", "Down-Up"]
);

const singleChord = template('SingleOrChord',
  "A single note has a clear, pure sound. A chord is made of multiple notes played simultaneously, creating a richer, more complex sound. Being able to distinguish between one note and many notes is a fundamental skill.",
  { label: 'Single Note', events: `[{ notes: [{ note: "C", octave: 4 }], duration: 2, gapAfter: 0.5 }]` },
  { label: 'Chord', events: `[{ notes: [{ note: "C", octave: 4 }, { note: "E", octave: 4 }, { note: "G", octave: 4 }], duration: 2, gapAfter: 0.5 }]` },
  true,
  "Press play to hear a hidden sound, then identify if it is a Single note or a Chord.",
  ["Single", "Chord"]
);

const pitchMem = template('PitchMemory',
  "Pitch memory is the ability to remember a specific musical note after it has been played. This is crucial for recognizing melodies, tuning instruments, and singing in key. We'll practice remembering a reference note and comparing it to another note.",
  { label: 'Same Note', events: `[{ notes: [{ note: "E", octave: 4 }], duration: 1, gapAfter: 1.5 }, { notes: [{ note: "E", octave: 4 }], duration: 1, gapAfter: 0.5 }]` },
  { label: 'Different Note', events: `[{ notes: [{ note: "E", octave: 4 }], duration: 1, gapAfter: 1.5 }, { notes: [{ note: "F", octave: 4 }], duration: 1, gapAfter: 0.5 }]` },
  true,
  "Press play to hear a note, followed by a short silence, and then another note. Identify if the second note is the SAME as the first, or DIFFERENT.",
  ["Same", "Different"]
);

const tuning = template('Tuning',
  "Tuning involves comparing two pitches to see if they are exactly the same (in tune) or if one is slightly off (out of tune). When two notes are out of tune, you can often hear a 'wobbly' or 'beating' sound. When they are perfectly in tune, the sound is smooth.",
  { label: 'In Tune', events: `[{ notes: [{ note: "A", octave: 4 }, { note: "A", octave: 4 }], duration: 2, gapAfter: 0.5 }]` }, // In a real app we'd detune, but for this basic lesson we'll just use unison vs slightly different note
  { label: 'Out of Tune', events: `[{ notes: [{ note: "A", octave: 4 }, { note: "G#", octave: 4 }], duration: 2, gapAfter: 0.5 }]` },
  true,
  "Press play to hear two notes played together. Identify if they sound perfectly IN TUNE (smooth) or OUT OF TUNE (clashing or wobbly).",
  ["In Tune", "Out of Tune"]
);

const consonance = template('ConsonanceDissonance',
  "In music, intervals (two notes played together) can be categorized as Consonant or Dissonant. Consonant intervals sound stable, pleasant, and resolved. Dissonant intervals sound tense, clashing, and unresolved, wanting to move to a consonant interval.",
  { label: 'Consonant', events: `[{ notes: [{ note: "C", octave: 4 }, { note: "G", octave: 4 }], duration: 2, gapAfter: 0.5 }]` }, // Perfect 5th
  { label: 'Dissonant', events: `[{ notes: [{ note: "C", octave: 4 }, { note: "C#", octave: 4 }], duration: 2, gapAfter: 0.5 }]` }, // Minor 2nd
  true,
  "Press play to hear a two-note interval. Identify if it sounds CONSONANT (stable and pleasant) or DISSONANT (tense and clashing).",
  ["Consonant", "Dissonant"]
);

fs.writeFileSync(path.join(dir, 'MelodicContourLesson.tsx'), melodic);
fs.writeFileSync(path.join(dir, 'SingleOrChordLesson.tsx'), singleChord);
fs.writeFileSync(path.join(dir, 'PitchMemoryLesson.tsx'), pitchMem);
fs.writeFileSync(path.join(dir, 'TuningLesson.tsx'), tuning);
fs.writeFileSync(path.join(dir, 'ConsonanceDissonanceLesson.tsx'), consonance);

console.log("Rewrote 5 lessons to old format.");
