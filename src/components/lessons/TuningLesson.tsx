import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowRight, Music } from "lucide-react";
import { playNote, stopAllAudio } from "@/lib/audio";

export function TuningLesson({ onComplete }: any) {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playTuningExample = (detuneCents: number) => {
    if (isPlaying) return;
    setIsPlaying(true);
    stopAllAudio();
    
    // Play base note
    playNote('C', 4, 1.5, 1, 0, 0);
    
    // Play target note an octave higher
    setTimeout(() => {
      playNote('C', 5, 1.5, 1, 0, detuneCents);
    }, 2000);

    setTimeout(() => {
      setIsPlaying(false);
    }, 3500);
  };

  const steps = [
    {
      title: "Pitch Precision (Tuning)",
      content: (
        <div className="space-y-4">
          <p>
            When playing an instrument with continuous pitch (like a violin, trombone, or singing voice), you have to use your ear to constantly adjust your intonation.
          </p>
          <p>
            A note that is slightly too high is called <strong>Sharp</strong>. A note that is slightly too low is called <strong>Flat</strong>. A note that is exactly on pitch is <strong>In Tune</strong>.
          </p>
        </div>
      ),
      interactive: null
    },
    {
      title: "In Tune",
      content: (
        <div className="space-y-4">
          <p>
            When two notes are perfectly in tune, their sound waves align harmoniously.
          </p>
          <p>
            Listen to this Perfect Octave. Notice how the second note feels centered and "locks in" with the first note.
          </p>
        </div>
      ),
      interactive: (
        <div className="flex flex-col items-center gap-6 mt-6">
          <Button 
            size="lg"
            onClick={() => playTuningExample(0)}
            disabled={isPlaying}
            className="w-full max-w-sm bg-emerald-500 hover:bg-emerald-600"
          >
            <Music className="w-5 h-5 mr-2" /> Play In Tune Example
          </Button>
        </div>
      )
    },
    {
      title: "Sharp vs Flat",
      content: (
        <div className="space-y-4">
          <p>
            Now listen to a note that is slightly <strong>Sharp</strong> (too high) and slightly <strong>Flat</strong> (too low). The difference is only 25 cents (1/4 of a semitone), but you can feel it!
          </p>
          <p>
            A sharp note feels strained. A flat note feels heavy and dull.
          </p>
        </div>
      ),
      interactive: (
        <div className="flex flex-col items-center gap-6 mt-6">
          <Button 
            size="lg"
            onClick={() => playTuningExample(25)}
            disabled={isPlaying}
            className="w-full max-w-sm bg-red-500 hover:bg-red-600"
          >
            <Music className="w-5 h-5 mr-2" /> Play Sharp (+25c)
          </Button>
          <Button 
            size="lg"
            onClick={() => playTuningExample(-25)}
            disabled={isPlaying}
            className="w-full max-w-sm bg-red-500 hover:bg-red-600"
          >
            <Music className="w-5 h-5 mr-2" /> Play Flat (-25c)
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
