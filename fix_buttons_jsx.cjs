const fs = require('fs');
const path = require('path');

const dir = 'src/components/exercises';
const files = [
  'MelodicContourExercise.tsx',
  'SingleOrChordExercise.tsx',
  'PitchMemoryExercise.tsx',
  'TuningExercise.tsx',
  'ConsonanceDissonanceExercise.tsx'
];

for (const file of files) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    const buttonCode = `
      {showNext && !onNext && (
        <div className="mt-8 flex justify-center w-full animate-in fade-in zoom-in duration-300">
          <Button size="lg" className="px-8 text-lg font-bold bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg" onClick={handleNext}>Next Question</Button>
        </div>
      )}`;

    // Just insert it before the final `</div>\n  );` or `</div>\n    </div>\n  );`
    content = content.replace(/(<\/div>\s*<\/div>\s*\);\s*\})/, buttonCode + '\n    $1');
    content = content.replace(/(<\/div>\s*\);\s*\})/, buttonCode + '\n    $1');

    fs.writeFileSync(path.join(dir, file), content);
}

// Remove unused variables from lesson components
const lessonDir = 'src/components/lessons';
const lessonFiles = [
  'ConsonanceDissonanceLesson.tsx',
  'MelodicContourLesson.tsx',
  'PitchMemoryLesson.tsx',
  'SingleOrChordLesson.tsx',
  'TuningLesson.tsx'
];

for (const file of lessonFiles) {
    let content = fs.readFileSync(path.join(lessonDir, file), 'utf8');
    content = content.replace(/ArrowLeft, /g, '');
    content = content.replace(/, ArrowLeft/g, '');
    content = content.replace(/<ArrowLeft[^>]*>/g, '');
    
    // Some components might have `export function Lesson({ onComplete, onExit }: any)`
    // Since we removed onExit usage inside the body, onExit is technically unused.
    // That's fine, we can just leave it or rename it. TypeScript should be fine since it's `any`.
    fs.writeFileSync(path.join(lessonDir, file), content);
}

console.log("Fixed JSX");
