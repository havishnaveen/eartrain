import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowRight, Music } from "lucide-react";
import { playNote, stopAllAudio } from "@/lib/audio";

export function PitchMemoryLesson({ onComplete }: any) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Pitch Memory",
      content: (
        <div className="space-y-4">
          <p>
            Ear training isn't just about recognizing intervals and chords; it's also about <strong>memory</strong>. 
          </p>
          <p>
            Can you hear a note, hold it in your mind, and recognize it again after a period of silence?
          </p>
        </div>
      ),
      interactive: null
    },
    {
      title: "Internalization",
      content: (
        <div className="space-y-4">
          <p>
            The secret to pitch memory is <strong>internalization</strong>. When you hear the target note, don't just listen passively. 
            Actively sing or hum the note in your head (or out loud!).
          </p>
          <p>
            In the upcoming exercise, you will hear a target note. Then there will be 4 seconds of silence. Finally, you will be given 3 options to listen to, and you must select the one that perfectly matches the target note.
          </p>
        </div>
      ),
      interactive: (
        <div className="flex flex-col items-center gap-6 mt-6">
          <Button 
            size="lg"
            onClick={() => {
              stopAllAudio();
              playNote('E', 4, 1.5, 1);
            }}
            className="w-full max-w-sm"
          >
            <Music className="w-5 h-5 mr-2" /> Play Practice Note
          </Button>
          <p className="text-sm text-muted-foreground">Click the button, then close your eyes and try to hear the note echoing in your mind.</p>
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
          onClick={() => { setStep(s => Math.max(0, s - 1)); stopAllAudio(); }}
          disabled={step === 0}
        >
          Previous
        </Button>
        {step < steps.length - 1 ? (
          <Button 
            size="lg" 
            onClick={() => { setStep(s => s + 1); stopAllAudio(); }}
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
