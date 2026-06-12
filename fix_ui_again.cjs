const fs = require('fs');
const path = require('path');

const dir = 'src/components/exercises';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');

    // Restore the color scheme
    content = content.replace(/className="w-32 h-32 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500\/30 hover:scale-105 active:scale-95 transition-all mb-[^"]* disabled:opacity-50"/g,
      `className="w-32 h-32 rounded-full bg-white dark:bg-orange-500 border-4 border-orange-500 dark:border-orange-400 flex items-center justify-center shadow-lg shadow-orange-500/30 hover:scale-105 active:scale-95 transition-all mb-12 disabled:opacity-50"`);
    
    // Also might have been bg-emerald-500
    content = content.replace(/className="w-32 h-32 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500\/30 hover:scale-105 active:scale-95 transition-all mb-[^"]* disabled:opacity-50"/g,
      `className="w-32 h-32 rounded-full bg-white dark:bg-orange-500 border-4 border-orange-500 dark:border-orange-400 flex items-center justify-center shadow-lg shadow-orange-500/30 hover:scale-105 active:scale-95 transition-all mb-12 disabled:opacity-50"`);

    content = content.replace(/className=\{`w-12 h-12 text-white \$\{isPlaying \? 'animate-pulse' : ''\}`\}/g,
      `className={\`w-12 h-12 text-orange-500 dark:text-white \${isPlaying ? 'animate-pulse' : ''}\`}`);

    // Restore the blurry screen!
    if (content.includes('Next Question') && !file.includes('StageQuiz')) {
        // remove the two buttons first
        content = content.replace(/\{\s*showNext && !onNext && \(\s*<div className="mt-8 flex justify-center w-full animate-in fade-in zoom-in duration-300">\s*<Button size="lg" className="px-8 text-lg font-bold bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg" onClick=\{handleNext\}>Next Question<\/Button>\s*<\/div>\s*\)\s*\}/g, '');

        // add the blurry screen back
        const blurryScreen = `
      {showNext && !onNext && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-xl animate-in fade-in duration-300">
          <Button size="lg" className="quiz-continue-btn text-xl px-8 py-6 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/20" onClick={handleNext}>CONTINUE</Button>
        </div>
      )}`;
      
      // place it just inside the return wrapper
      content = content.replace(/return \(\s*<div className="flex flex-col items-center relative w-full max-w-3xl mx-auto py-8">/, `return (\n    <div className="flex flex-col items-center relative w-full max-w-3xl mx-auto py-8">\n${blurryScreen}`);
    }

    fs.writeFileSync(path.join(dir, file), content);
}
console.log("Fixed UI colors and blurry screen.");
