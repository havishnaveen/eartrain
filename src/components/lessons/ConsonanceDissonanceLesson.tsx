import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowRight, Music } from "lucide-react";
import { playNote, stopAllAudio } from "@/lib/audio";

export function ConsonanceDissonanceLesson({ onComplete }: any) {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playInterval = (root: string, top: string) => {
    if (isPlaying) return;
    setIsPlaying(true);
    stopAllAudio();
    
    playNote(root.slice(0, -1), parseInt(root.slice(-1)), 1.5, 1);
    playNote(top.slice(0, -1), parseInt(top.slice(-1)), 1.5, 1);

    setTimeout(() => {
      setIsPlaying(false);
    }, 1500);
  };

  const steps = [
    {
      title: "Consonance vs. Dissonance",
      content: (
        <div className="space-y-4">
          <p>
            When two notes are played together, they form a harmonic interval. Depending on the relationship between their frequencies, they can sound either <strong>Consonant</strong> or <strong>Dissonant</strong>.
          </p>
        </div>
      ),
      interactive: null
    },
    {
      title: "Consonance",
      content: (
        <div className="space-y-4">
          <p>
            <strong>Consonant</strong> intervals sound smooth, pleasant, and stable. The notes blend well together and don't feel like they "need" to go anywhere.
          </p>
          <p>
            Examples of consonant intervals are Perfect 4ths, Perfect 5ths, and Major/Minor 3rds and 6ths.
          </p>
        </div>
      ),
      interactive: (
        <div className="flex flex-col items-center gap-6 mt-6">
          <Button 
            size="lg"
            onClick={() => playInterval('C4', 'G4')}
            disabled={isPlaying}
            className="w-full max-w-sm bg-emerald-500 hover:bg-emerald-600"
          >
            <Music className="w-5 h-5 mr-2" /> Play Perfect 5th (Consonant)
          </Button>
          <Button 
            size="lg"
            onClick={() => playInterval('C4', 'E4')}
            disabled={isPlaying}
            className="w-full max-w-sm bg-emerald-500 hover:bg-emerald-600"
          >
            <Music className="w-5 h-5 mr-2" /> Play Major 3rd (Consonant)
          </Button>
        </div>
      )
    },
    {
      title: "Dissonance",
      content: (
        <div className="space-y-4">
          <p>
            <strong>Dissonant</strong> intervals sound harsh, clashing, and unstable. They create musical tension and feel like they want to resolve into a consonant interval.
          </p>
          <p>
            Examples of dissonant intervals are Minor 2nds, Major 7ths, and the Tritone.
          </p>
        </div>
      ),
      interactive: (
        <div className="flex flex-col items-center gap-6 mt-6">
          <Button 
            size="lg"
            onClick={() => playInterval('C4', 'C#4')}
            disabled={isPlaying}
            className="w-full max-w-sm bg-red-500 hover:bg-red-600"
          >
            <Music className="w-5 h-5 mr-2" /> Play Minor 2nd (Dissonant)
          </Button>
          <Button 
            size="lg"
            onClick={() => playInterval('C4', 'F#4')}
            disabled={isPlaying}
            className="w-full max-w-sm bg-red-500 hover:bg-red-600"
          >
            <Music className="w-5 h-5 mr-2" /> Play Tritone (Dissonant)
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
