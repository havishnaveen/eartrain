const fs = require('fs');
const path = require('path');

const exercisesDir = path.join(__dirname, 'src/components/exercises');

function fixScaleExercise(filename) {
  const filePath = path.join(exercisesDir, filename);
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace eartrainTimer2 lines with just setIsPlaying(false)
  content = content.replace(/if \(typeof window !== 'undefined'\) \(window as any\).eartrainTimer2 = setTimeout\(\(\) => setIsPlaying\(false\), .*?\);/g, 'setIsPlaying(false);');

  fs.writeFileSync(filePath, content, 'utf8');
}

['ScaleTypeExercise.tsx', 'AdvancedScalesExercise.tsx', 'ModeClassificationExercise.tsx'].forEach(fixScaleExercise);

console.log("Fixed scale exercises delay.");
