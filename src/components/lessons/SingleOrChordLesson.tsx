import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowRight, Music } from "lucide-react";
import { playNote, stopAllAudio } from "@/lib/audio";

export function SingleOrChordLesson({ onComplete }: any) {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playNotes = (notes: string[]) => {
    if (isPlaying) return;
    setIsPlaying(true);
    stopAllAudio();
    
    notes.forEach(noteStr => {
      // noteStr is like "C4"
      const note = noteStr.slice(0, -1);
      const octave = parseInt(noteStr.slice(-1));
      playNote(note, octave, 1, 1);
    });

    setTimeout(() => {
      setIsPlaying(false);
    }, 1000);
  };

  const steps = [
    {
      title: "Single Note vs. Chord",
      content: (
        <div className="space-y-4">
          <p>
            The simplest sound in music is a <strong>single note</strong>. It has a pure, solitary texture.
          </p>
          <p>
            When two or more notes are played at exactly the same time, they form a <strong>chord</strong>. Chords have a richer, thicker texture because multiple frequencies are blending together.
          </p>
        </div>
      ),
      interactive: null
    },
    {
      title: "Single Note",
      content: (
        <div className="space-y-4">
          <p>
            Listen to this single note. Notice how clean and focused it sounds.
          </p>
        </div>
      ),
      interactive: (
        <div className="flex flex-col items-center gap-6 mt-6">
          <Button 
            size="lg"
            onClick={() => playNotes(['C4'])}
            disabled={isPlaying}
            className="w-full max-w-sm"
          >
            <Music className="w-5 h-5 mr-2" /> Play Single Note
          </Button>
        </div>
      )
    },
    {
      title: "Chord",
      content: (
        <div className="space-y-4">
          <p>
            Now listen to a chord. Notice the complex, layered sound compared to the single note.
          </p>
        </div>
      ),
      interactive: (
        <div className="flex flex-col items-center gap-6 mt-6">
          <Button 
            size="lg"
            onClick={() => playNotes(['C4', 'E4', 'G4'])}
            disabled={isPlaying}
            className="w-full max-w-sm"
          >
            <Music className="w-5 h-5 mr-2" /> Play Chord
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-3xl mx-auto pt-8 pb-20">
      

      <div className="mb-8 flex justify-between items-center text-sm font-bold text-muted-foreground">
        <span>Step {step + 1} of {steps.length}</span>
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <div key={i} className={`h-2 w-8 rounded-full ${i <= step ? 'bg-orange-500' : 'bg-orange-100 dark:bg-orange-900/30'}`} />
          ))}
        </div>
      </div>

      <Card className="p-8 border-2 shadow-xl bg-white dark:bg-card">
        <h1 className="text-3xl font-black text-orange-950 dark:text-white mb-6">{steps[step].title}</h1>
        <div className="text-lg text-orange-900/80 dark:text-orange-100/80 leading-relaxed mb-8">
          {steps[step].content}
        </div>
        {steps[step].interactive}
      </Card>

      <div className="flex justify-between mt-8">
        <Button 
          variant="outline" 
          size="lg" 
          onClick={() => { setStep(s => Math.max(0, s - 1)); stopAllAudio(); setIsPlaying(false); }}
          disabled={step === 0}
        >
          Previous
        </Button>
        {step < steps.length - 1 ? (
          <Button 
            size="lg" 
            onClick={() => { setStep(s => s + 1); stopAllAudio(); setIsPlaying(false); }}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            Next <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button 
            size="lg" 
            onClick={onComplete}
            className="bg-emerald-500 hover:bg-emerald-600 text-white"
          >
            Start Practice
          </Button>
        )}
      </div>
    </div>
  );
}
