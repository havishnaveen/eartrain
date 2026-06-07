import { ExerciseContainer } from "./ExerciseContainer";
import { NoteDirectionExercise } from "./exercises/NoteDirectionExercise";
import { SecondsThirdsExercise } from "./exercises/SecondsThirdsExercise";
import { NoteDurationExercise } from "./exercises/NoteDurationExercise";
import { MajorMinorExercise } from "./exercises/MajorMinorExercise";
import { FourthsFifthsExercise } from "./exercises/FourthsFifthsExercise";
import { IntervalTrainingExercise } from "./exercises/IntervalTrainingExercise";
import { ChordQualityExercise } from "./exercises/ChordQualityExercise";
import { ScaleTypeExercise } from "./exercises/ScaleTypeExercise";
import { TimeSignatureExercise } from "./exercises/TimeSignatureExercise";
import { SeventhChordsExercise } from "./exercises/SeventhChordsExercise";
import { ChordInversionsExercise } from "./exercises/ChordInversionsExercise";
import { CadencesExercise } from "./exercises/CadencesExercise";
import { ExtendedIntervalsExercise } from "./exercises/ExtendedIntervalsExercise";
import { AdvancedScalesExercise } from "./exercises/AdvancedScalesExercise";
import { ExactNoteExercise } from "./exercises/ExactNoteExercise";
import { ModeClassificationExercise } from "./exercises/ModeClassificationExercise";
type ActiveExerciseRouterProps = {
  exerciseId: string;
  stage: number;
  name: string;
  onExit: () => void;
}

export function ActiveExerciseRouter({ exerciseId, stage, name, onExit }: ActiveExerciseRouterProps) {
  
  const getExerciseComponent = (props: any) => {
    switch (exerciseId) {
      case "direction": return <NoteDirectionExercise {...props} />;
      case "interval-2-3": return <SecondsThirdsExercise {...props} />;
      case "note-duration-basic": return <NoteDurationExercise {...props} extended={false} />;
      
      case "major-minor": return <MajorMinorExercise {...props} />;
      case "note-duration-extended": return <NoteDurationExercise {...props} extended={true} />;
      case "interval-4-5": return <FourthsFifthsExercise {...props} />;
      
      case "interval-training": return <IntervalTrainingExercise {...props} />;
      case "chord-quality": return <ChordQualityExercise {...props} />;
      case "scale-type": return <ScaleTypeExercise {...props} />;
      case "time-sig": return <TimeSignatureExercise {...props} />;
      case "seventh-chords": return <SeventhChordsExercise {...props} />;
      case "chord-inversions": return <ChordInversionsExercise {...props} />;
      case "cadences": return <CadencesExercise {...props} extended={false} />;
      case "interval-extended": return <ExtendedIntervalsExercise {...props} maxOctaveSpan={2} />;
      case "cadences-extended": return <CadencesExercise {...props} extended={true} />;
      case "advanced-scales": return <AdvancedScalesExercise {...props} />;
      case "wide-intervals": return <ExtendedIntervalsExercise {...props} maxOctaveSpan={2} />;
      
      case "exact-note": return <ExactNoteExercise {...props} />;
      case "mode-classification": return <ModeClassificationExercise {...props} />;
      case "very-wide-intervals": return <ExtendedIntervalsExercise {...props} maxOctaveSpan={3} />;
      
      default:
        return (
          <div className="py-20 text-center text-muted-foreground">
            <p>Exercise "{name}" is under construction!</p>
            <p className="text-sm mt-2">More exercises coming soon.</p>
          </div>
        );
    }
  }

  return (
    <ExerciseContainer id={exerciseId} name={name} stage={stage} onExit={onExit}>
      {(props) => getExerciseComponent(props)}
    </ExerciseContainer>
  );
}
