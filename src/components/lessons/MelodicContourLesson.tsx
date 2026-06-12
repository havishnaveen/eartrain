import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowRight, ArrowUpDown } from "lucide-react";
import { playNote, stopAllAudio, waitAudio } from "@/lib/audio";
import { MusicStaff } from "../MusicStaff";
import { PianoKeyboard } from "./PianoKeyboard";

export function MelodicContourLesson({ onComplete }: any) {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNotes, setActiveNotes] = useState<string[]>([]);

  const playSequenceWithUI = async (seq: {note: string, octave: number}[]) => {
    if (isPlaying) return;
    setIsPlaying(true);
    
    stopAllAudio();
    setActiveNotes([]);
    for (let i = 0; i < seq.length; i++) {
      setActiveNotes([seq[i].note + seq[i].octave]);
      playNote(seq[i].note, seq[i].octave, 0.5, 1);
      const ok = await waitAudio(600);
      if (!ok) {
        setActiveNotes([]);
        return;
      }
    }
    
    setActiveNotes(seq.map(n => n.note + n.octave));
    setIsPlaying(false);
  };

  const steps = [
    {
      title: "Melodic Contour",
      content: (
        <div className="space-y-4">
          <p>
            When notes are played in succession, they create a melody. The shape of this melody—whether it goes up, down, or stays the same—is called its <strong>contour</strong>.
          </p>
          <p>
            We've already practiced identifying if a melody simply goes up or down. Now we'll look at melodies that change direction.
          </p>
        </div>
      ),
      interactive: null
    },
    {
      title: "Up then Down",
      content: (
        <div className="space-y-4">
          <p>
            An <strong>Up-Down</strong> contour starts low, peaks in the middle, and goes back down, like a mountain.
          </p>
          <p>
            Listen to this example and watch how the notes move on the staff and keyboard.
          </p>
        </div>
      ),
      interactive: (
        <div className="flex flex-col items-center gap-6 mt-6">
          <Button 
            size="lg"
            onClick={() => playSequenceWithUI([
              {note: 'C', octave: 4}, 
              {note: 'F', octave: 4}, 
              {note: 'D', octave: 4}
            ])}
            disabled={isPlaying}
            className="w-full max-w-sm"
          >
            <ArrowUpDown className="w-5 h-5 mr-2" /> Play Up-Down Melody
          </Button>
          <div className="w-full max-w-md">
            <MusicStaff notes={[{note: 'C', octave: 4}, {note: 'F', octave: 4}, {note: 'D', octave: 4}]} caption="C4 → F4 → D4" />
          </div>
          <div className="w-full max-w-lg">
            <PianoKeyboard startNote="C4" endNote="G4" activeNotes={activeNotes} />
          </div>
        </div>
      )
    },
    {
      title: "Down then Up",
      content: (
        <div className="space-y-4">
          <p>
            A <strong>Down-Up</strong> contour starts high, dips in the middle, and goes back up, like a valley.
          </p>
          <p>
            Listen to this example and notice the "V" shape of the melody.
          </p>
        </div>
      ),
      interactive: (
        <div className="flex flex-col items-center gap-6 mt-6">
          <Button 
            size="lg"
            onClick={() => playSequenceWithUI([
              {note: 'G', octave: 4}, 
              {note: 'D', octave: 4}, 
              {note: 'F', octave: 4}
            ])}
            disabled={isPlaying}
            className="w-full max-w-sm"
          >
            <ArrowUpDown className="w-5 h-5 mr-2" /> Play Down-Up Melody
          </Button>
          <div className="w-full max-w-md">
            <MusicStaff notes={[{note: 'G', octave: 4}, {note: 'D', octave: 4}, {note: 'F', octave: 4}]} caption="G4 → D4 → F4" />
          </div>
          <div className="w-full max-w-lg">
            <PianoKeyboard startNote="C4" endNote="A4" activeNotes={activeNotes} />
          </div>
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
