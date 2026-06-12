const fs = require('fs');
const path = require('path');

const dir = 'src/components/exercises';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    // Fix the white play button issue by replacing the gradient with solid cyan
    content = content.replace(/bg-gradient-to-br from-cyan-500 to-blue-500/g, 'bg-cyan-500');
    // Also fix the extended mode of NoteDuration if any
    content = content.replace(/from-emerald-500 to-teal-500/g, 'bg-emerald-500');

    // Add back the continue button for practice mode if it's one of our new exercises
    const isNewExercise = ['MelodicContourExercise.tsx', 'SingleOrChordExercise.tsx', 'PitchMemoryExercise.tsx', 'TuningExercise.tsx', 'ConsonanceDissonanceExercise.tsx'].includes(file);

    if (isNewExercise && !content.includes('showNext')) {
        // 1. Add showNext state
        content = content.replace(/(const \[hasPlayed, setHasPlayed\] = useState\(false\);)/, '$1\n  const [showNext, setShowNext] = useState(false);');

        // 2. Change submitAnswer to use showNext instead of auto-advancing
        content = content.replace(/if \(!onNext\) \{\s*generateQuestion\(\);\s*setTimeout\(playSequence, 1000\);\s*\}/g, 
            `if (!onNext) {\n        setShowNext(true);\n      }`);

        // 3. Add handleNext function
        content = content.replace(/const generateQuestion/g, 
            `const handleNext = () => {\n    setShowNext(false);\n    generateQuestion();\n    setTimeout(playSequence, 500);\n  };\n\n  const generateQuestion`);

        // 4. Add the button to the JSX, right before the closing div of the grid or something.
        // Actually, let's put it right after the answer buttons. 
        // We'll replace the closing `</div>` of the answer buttons wrapper to include the next button below it.
        // The answer buttons are usually inside a `<div className="grid ...">` or `<div className="flex gap-4">`.
        if (content.includes('grid grid-cols-2 gap-4 w-full')) {
           content = content.replace(/(<div className="grid grid-cols-2 gap-4 w-full[^>]*>[\s\S]*?<\/div>)/, 
            `$1\n      {showNext && !onNext && (\n        <div className="mt-8 flex justify-center w-full animate-in fade-in zoom-in duration-300">\n          <Button size="lg" className="px-8 text-lg font-bold bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg" onClick={handleNext}>Next Question</Button>\n        </div>\n      )}`);
        } else if (content.includes('flex gap-4 w-full')) {
           content = content.replace(/(<div className="flex gap-4 w-full[^>]*>[\s\S]*?<\/div>)/, 
            `$1\n      {showNext && !onNext && (\n        <div className="mt-8 flex justify-center w-full animate-in fade-in zoom-in duration-300">\n          <Button size="lg" className="px-8 text-lg font-bold bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg" onClick={handleNext}>Next Question</Button>\n        </div>\n      )}`);
        } else {
            // fallback, put it right before the last closing div
            content = content.replace(/(\s*)<\/div>\s*$/, 
            `$1  {showNext && !onNext && (\n        <div className="mt-8 flex justify-center w-full animate-in fade-in zoom-in duration-300">\n          <Button size="lg" className="px-8 text-lg font-bold bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg" onClick={handleNext}>Next Question</Button>\n        </div>\n      )}\n$1</div>\n`);
        }
    }

    fs.writeFileSync(path.join(dir, file), content);
}
console.log("Fixed buttons and next logic");
