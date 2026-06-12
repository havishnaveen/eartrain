import fs from 'fs';
import path from 'path';

const files = [
  'ConsonanceDissonanceExercise.tsx',
  'PitchMemoryExercise.tsx',
  'SingleOrChordExercise.tsx',
  'TuningExercise.tsx',
  'MelodicContourExercise.tsx'
].map(f => path.join('src/components/exercises', f));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');

  // Add isRetry if missing
  if (!content.includes('const [isRetry, setIsRetry] = useState(false);')) {
    content = content.replace(/const \[hasPlayed, setHasPlayed\] = useState\(false\);/, 
      'const [hasPlayed, setHasPlayed] = useState(false);\n  const [isRetry, setIsRetry] = useState(false);');
  }

  // Remove quizIsRetry from props
  content = content.replace(/quizIsRetry\?: boolean;/g, '');
  content = content.replace(/quizIsRetry/g, '');
  content = content.replace(/,\s*:\s*\w+Props/g, ': any'); // fix empty destructured prop gap
  content = content.replace(/\{ onAnswer, onNext, showHint,  \}/g, '{ onAnswer, onNext, showHint }');

  // Fix setIsRetry logic in submitAnswer
  if (!content.includes('setIsRetry(true)')) {
    content = content.replace(/onAnswer\(false\);/, 'setIsRetry(true);\n      onAnswer(false);');
  }

  // Reset isRetry in generateQuestion
  if (!content.includes('setIsRetry(false)')) {
    content = content.replace(/setHasPlayed\(false\);/, 'setHasPlayed(false);\n    setIsRetry(false);');
  }

  fs.writeFileSync(file, content);
}
console.log('Done isRetry fix!');
