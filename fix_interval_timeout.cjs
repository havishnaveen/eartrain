const fs = require('fs');
const files = [
  'src/components/exercises/IntervalTrainingExercise.tsx',
  'src/components/exercises/ExtendedIntervalsExercise.tsx',
  'src/components/exercises/SecondsThirdsExercise.tsx',
  'src/components/exercises/FourthsFifthsExercise.tsx'
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/setTimeout\(\(\) => setIsPlaying\(false\), 3000\);/g, 'setIsPlaying(false);');
  fs.writeFileSync(file, content);
}
console.log("Fixed interval timeouts!");
