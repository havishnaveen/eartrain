const fs = require('fs');
const path = require('path');

const dir = 'src/components/lessons';
const files = [
  'ConsonanceDissonanceLesson.tsx',
  'MelodicContourLesson.tsx',
  'PitchMemoryLesson.tsx',
  'SingleOrChordLesson.tsx',
  'TuningLesson.tsx'
];

for (const file of files) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    content = content.replace(/, stopAllAudio/g, '');
    content = content.replace(/stopAllAudio, /g, '');
    
    // Add any props back so ActiveLessonRouter doesn't complain
    content = content.replace(/export function (\w+)Lesson\(\) \{/, 'export function $1Lesson({ onComplete, onExit }: any) {');
    
    fs.writeFileSync(path.join(dir, file), content);
}

console.log("Fixed TS errors");
