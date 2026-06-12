const fs = require('fs');
const path = require('path');

const exercisesDir = path.join(__dirname, 'src/components/exercises');

function fixIntervalExercise(filename) {
  const filePath = path.join(exercisesDir, filename);
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace playSequence body
  content = content.replace(
    /const playSequence = async \(\) => {[\s\S]*?};/,
    `const playSequence = async () => {
    if (isPlaying || !currentInterval.current) return;
    setIsPlaying(true);
    setHasPlayed(true);
    
    const { n1, n2 } = currentInterval.current;
    await playInterval(n1, n2, false); // melodic (broken)
    
    // Play harmonic without awaiting so user can guess immediately
    playInterval(n1, n2, true);
    setIsPlaying(false);
  };`
  );
  
  // Also remove the timer from anywhere else just in case
  content = content.replace(/if \(typeof window !== 'undefined'\) \(window as any\).eartrainTimer2 = setTimeout\(\(\) => setIsPlaying\(false\), \d+\);/g, '');

  fs.writeFileSync(filePath, content, 'utf8');
}

function fixChordExercise(filename) {
  const filePath = path.join(exercisesDir, filename);
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(
    /const playSequence = async \(\) => {[\s\S]*?};/,
    `const playSequence = async () => {
    if (isPlaying || !currentChord.current) return;
    setIsPlaying(true);
    setHasPlayed(true);
    
    const { root, typeObj } = currentChord.current;
    const notes = typeObj.pattern.map((semitones: number) => getNoteAtInterval(root, semitones));
    
    // Play broken
    for (let i = 0; i < notes.length; i++) {
      playNote(notes[i].note, notes[i].octave, 1, 1);
      const ok = await waitAudio(500);
      if (!ok) return;
    }
    
    await waitAudio(300);
    // Play block without await
    playChord(notes, 2.5);
    setIsPlaying(false);
  };`
  );
  
  // ensure waitAudio and playNote are imported
  if (!content.includes('waitAudio')) {
    content = content.replace('playChord,', 'playChord, waitAudio, playNote,');
  }

  fs.writeFileSync(filePath, content, 'utf8');
}

const intervalExercises = [
  'SecondsThirdsExercise.tsx',
  'FourthsFifthsExercise.tsx',
  'IntervalTrainingExercise.tsx',
  'WideIntervalsExercise.tsx',
  'VeryWideIntervalsExercise.tsx',
  'ExtendedIntervalsExercise.tsx'
];

const chordExercises = [
  'ChordQualityExercise.tsx',
  'SeventhChordsExercise.tsx'
];

intervalExercises.forEach(fixIntervalExercise);
chordExercises.forEach(fixChordExercise);

console.log("Fixed interval and chord exercises.");
