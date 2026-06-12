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

    // First remove ANY existing "Next Question" or "CONTINUE" blurry screens to start clean
    content = content.replace(/\{\s*showNext && !onNext && \([\s\S]*?<\/div>\s*\)\s*\}/g, '');

    // Now insert the blurry screen right after the return's main div
    const blurryScreen = `
      {showNext && !onNext && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-xl animate-in fade-in duration-300">
          <Button size="lg" className="quiz-continue-btn text-xl px-8 py-6 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/20" onClick={handleNext}>CONTINUE</Button>
        </div>
      )}`;

    content = content.replace(/(return \(\s*<div[^>]*>)/, `$1\n${blurryScreen}`);
    
    // In order for absolute inset-0 to work correctly, the parent div must be relative!
    // So we need to make sure the main div has relative.
    content = content.replace(/(return \(\s*<div className=")([^"]+)(")/, (match, p1, p2, p3) => {
        if (!p2.includes('relative')) {
            return `${p1}${p2} relative overflow-hidden${p3}`;
        }
        return match;
    });

    fs.writeFileSync(path.join(dir, file), content);
}
console.log("Fixed blurry screen");
