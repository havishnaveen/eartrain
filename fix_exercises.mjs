import fs from 'fs';
import path from 'path';

const files = [
  'MelodicContourExercise.tsx',
  'PitchMemoryExercise.tsx',
  'SingleOrChordExercise.tsx',
  'ConsonanceDissonanceExercise.tsx',
  'TuningExercise.tsx'
].map(f => path.join('src/components/exercises', f));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');

  // 1. Remove showNext state
  content = content.replace(/const \[showNext, setShowNext\] = useState\(false\);\n\s*/, '');
  
  // 2. Fix submitAnswer
  content = content.replace(/if \(isCorrect\) {[\s\S]*?\} else {/m, (match) => {
    return `if (isCorrect) {
      onAnswer(true);
      if (!onNext) {
        generateQuestion();
        setTimeout(playSequence, 1000);
      }
    } else {`;
  });

  // 3. Remove handleNext
  content = content.replace(/const handleNext = \(\) => {[\s\S]*?};\n\n/m, '');

  // 4. Remove the showNext overlay at the bottom
  content = content.replace(/\{showNext && \([\s\S]*?<div className="absolute inset-0 z-50 flex items-center justify-center bg-background\/80 backdrop-blur-sm rounded-xl">[\s\S]*?<\/div>\s*\)\}\s*/m, '');

  // 5. Change main div wrapper
  content = content.replace(/<div className="flex flex-col items-center p-8 bg-card rounded-xl">/g, '<div className="p-8 flex flex-col items-center">');

  // 6. Remove h2 and p title/subtitle
  content = content.replace(/<h2.*?<\/h2>\s*<p.*?<\/p>\s*/, '');

  // 7. Fix standard isRetry box
  // Check if it already has a custom isRetry box (with currentSequence or something)
  if (!content.includes('⚠ Try again!')) {
    content = content.replace(/(\{showHint)/, `{isRetry && (
        <div className="w-full bg-orange-500/10 border border-orange-500/50 text-orange-400 p-4 rounded-xl text-center font-bold mb-8">
          ⚠ Try again! Listen carefully and select a different answer.
        </div>
      )}\n\n      $1`);
  }

  // 8. Fix showHint style
  content = content.replace(/<p className="text-orange-900.*?>\s*Hint: (.*?)\s*<\/p>/g, 
    `<p className="text-cyan-400 bg-cyan-500/10 p-4 rounded-xl text-sm font-medium mb-8 max-w-lg text-center">\n          Hint: $1\n        </p>`);

  // 9. Fix play button style
  content = content.replace(/className="w-32 h-32 rounded-full bg-white dark:bg-orange-500 border-4 border-orange-500 dark:border-orange-400 flex items-center justify-center shadow-lg shadow-orange-500\/30 hover:scale-105 active:scale-95 transition-all mb-12 disabled:opacity-50"/g,
    `className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-all mb-8 disabled:opacity-50"`);
  
  // 10. Fix play button icon color
  content = content.replace(/text-orange-500 dark:text-white/g, 'text-white');

  // 11. Remove quizIsRetry ? 'hidden' : ''
  content = content.replace(/\$\{quizIsRetry \? 'hidden' : ''\}/g, '');
  content = content.replace(/className=\{`grid grid-cols-2 gap-6 w-full max-w-md `\}/g, 'className="grid grid-cols-2 gap-6 w-full max-w-md"');
  content = content.replace(/className=\{`flex gap-4 w-full justify-center `\}/g, 'className="flex gap-4 w-full justify-center"');

  // 12. Fix custom isRetry explanations (like in MelodicContour) to look like NoteDuration
  content = content.replace(/<div className="w-full flex flex-col items-center gap-6 mb-8">/g, '<div className="bg-[#1a1c23] border border-border rounded-xl p-8 my-6 w-full text-center flex flex-col items-center gap-6">');

  fs.writeFileSync(file, content);
}
console.log('Done!');
