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
    const ok = await waitAudio(750); // WAIT for second note to finish
    if (!ok) return;
    
    // Play harmonic without awaiting so user can guess immediately
    playInterval(n1, n2, true);
    setIsPlaying(false);
  };`
  );
  
  // ensure waitAudio is imported
  if (!content.includes('waitAudio')) {
    content = content.replace('playInterval,', 'playInterval, waitAudio,');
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

intervalExercises.forEach(fixIntervalExercise);
console.log("Fixed interval exercises timing.");
